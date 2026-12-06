/* Speaking simulator: examiner voice, recording, AI assessment */
(function () {
  const { esc, $, $$, mmss, modal, fmtDate, toast } = U;
  const icon = window.icon;
  const B = window.SPEAKING_BANK;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const shuffle = (a) => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);

  function buildFlow(mode) {
    const steps = [];
    const p1 = () => {
      const [t1, t2] = shuffle(B.part1).slice(0, 2);
      steps.push({ kind: 'say', part: 1, text: 'Good morning. In this first part, I’d like to ask you some questions about yourself. Let’s talk about ' + t1.topic.toLowerCase() + '.' });
      t1.q.forEach(q => steps.push({ kind: 'q', part: 1, text: q, max: 45 }));
      steps.push({ kind: 'say', part: 1, text: 'Now let’s talk about ' + t2.topic.toLowerCase() + '.' });
      t2.q.slice(0, 3).forEach(q => steps.push({ kind: 'q', part: 1, text: q, max: 45 }));
    };
    const card = pick(B.part2);
    const p2 = () => {
      steps.push({ kind: 'say', part: 2, text: 'Now I’m going to give you a topic, and I’d like you to talk about it for one to two minutes. Before you talk, you’ll have one minute to think about what you’re going to say. You can make some notes if you wish.' });
      steps.push({ kind: 'card', part: 2, card, text: card.card, max: 120 });
    };
    const p3 = () => {
      steps.push({ kind: 'say', part: 3, text: 'We’ve been talking about this topic, and I’d like to discuss with you some more general questions related to it.' });
      card.part3.forEach(q => steps.push({ kind: 'q', part: 3, text: q, max: 75 }));
    };
    if (mode === 'part1') p1();
    else if (mode === 'part2') p2();
    else { p1(); p2(); p3(); }
    steps.push({ kind: 'say', part: 0, text: 'Thank you. That is the end of the speaking test.' });
    return steps;
  }

  /* ---------- WAV conversion (Gemini-friendly) ---------- */
  async function toWav(blob, rate = 12000) {
    const buf = await blob.arrayBuffer();
    const AC = window.AudioContext || window.webkitAudioContext;
    const ctx = new AC();
    const audio = await ctx.decodeAudioData(buf.slice(0));
    ctx.close && ctx.close();
    const len = Math.ceil(audio.duration * rate);
    const off = new OfflineAudioContext(1, Math.max(1, len), rate);
    const src = off.createBufferSource(); src.buffer = audio; src.connect(off.destination); src.start();
    const out = await off.startRendering();
    const data = out.getChannelData(0);
    const wav = new ArrayBuffer(44 + data.length * 2); const v = new DataView(wav);
    const w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    w(0, 'RIFF'); v.setUint32(4, 36 + data.length * 2, true); w(8, 'WAVE'); w(12, 'fmt ');
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, rate, true);
    v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, data.length * 2, true);
    for (let i = 0; i < data.length; i++) { const s = Math.max(-1, Math.min(1, data[i])); v.setInt16(44 + i * 2, s < 0 ? s * 0x8000 : s * 0x7FFF, true); }
    const b64 = await new Promise(res => { const r = new FileReader(); r.onload = () => res(r.result.split(',')[1]); r.readAsDataURL(new Blob([wav], { type: 'audio/wav' })); });
    return { mime: 'audio/wav', data: b64, seconds: audio.duration };
  }

  /* ---------- Simulator ---------- */
  function run(mode) {
    const mockId = (location.hash.match(/[?&]mock=([^&]+)/) || [])[1] || null;
    const steps = buildFlow(mode);
    const app = document.getElementById('app');
    const answers = []; // { part, q, blob, url, seconds }
    let stream = null, rec = null, chunks = [], stopped = false, showText = true, meterRAF = null, actx = null, analyser = null;

    app.innerHTML = `
    <div class="exam sp" id="sp">
      <div class="exam-head">
        <div class="cand"><b>Candidate</b> · Speaking${mode !== 'full' ? ' · practice' : ''}</div>
        <div class="exam-time" id="spTime">${icon('mic', 'sm')} <span>Ready</span></div>
        <div class="cd-head-r"><button class="cd-hbtn" id="spText">Text: on</button><button class="cd-hbtn" id="spExit">Exit</button></div>
      </div>
      <div class="exam-part" id="spPart"><b>Speaking test</b>${mode === 'full' ? 'Part 1, Part 2 and Part 3 · about 11–14 minutes' : mode === 'part2' ? 'Part 2 · cue card' : 'Part 1 · questions about yourself'}</div>
      <div class="sp-body"><div class="sp-stage" id="spStage"></div></div>
    </div>`;

    const stage = () => $('#spStage');
    const setTime = (t) => { const s = $('#spTime span'); if (s) s.textContent = t; };
    $('#spText').onclick = () => { showText = !showText; $('#spText').textContent = 'Text: ' + (showText ? 'on' : 'off'); $$('.sp-qtext').forEach(e => e.classList.toggle('blur', !showText)); };
    $('#spExit').onclick = () => modal({ title: 'Exit the test?', text: 'Записи не сохранятся.', ok: 'Exit', cancel: 'Cancel', exam: true, onOk: () => { cleanup(); location.hash = '#/speaking'; } });
    window.addEventListener('hashchange', cleanup, { once: true });

    function cleanup() {
      stopped = true; TTS.stop();
      try { rec && rec.state !== 'inactive' && rec.stop(); } catch (e) {}
      stream && stream.getTracks().forEach(t => t.stop());
      cancelAnimationFrame(meterRAF); actx && actx.close && actx.close();
    }

    function meter() {
      const el = $('#spMeter'); if (!el || !analyser) return;
      const arr = new Uint8Array(analyser.fftSize); analyser.getByteTimeDomainData(arr);
      let peak = 0; for (const x of arr) peak = Math.max(peak, Math.abs(x - 128));
      el.style.width = Math.min(100, peak * 1.6) + '%';
      meterRAF = requestAnimationFrame(meter);
    }

    function record(max) {
      return new Promise(res => {
        chunks = [];
        const mime = MediaRecorder.isTypeSupported('audio/webm;codecs=opus') ? 'audio/webm;codecs=opus' : (MediaRecorder.isTypeSupported('audio/mp4') ? 'audio/mp4' : '');
        rec = new MediaRecorder(stream, mime ? { mimeType: mime, audioBitsPerSecond: 32000 } : undefined);
        const t0 = Date.now(); let iv;
        rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
        rec.onstop = () => { clearInterval(iv); const blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' }); res({ blob, seconds: (Date.now() - t0) / 1000 }); };
        rec.start();
        meter();
        iv = setInterval(() => {
          const s = Math.floor((Date.now() - t0) / 1000);
          setTime(`Recording ${mmss(s)} / ${mmss(max)}`);
          if (s >= max && rec.state === 'recording') rec.stop();
        }, 250);
        const nb = $('#spNext'); if (nb) nb.onclick = () => { if (rec.state === 'recording') rec.stop(); };
      });
    }

    async function go() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
        const AC = window.AudioContext || window.webkitAudioContext; actx = new AC();
        analyser = actx.createAnalyser(); analyser.fftSize = 512; actx.createMediaStreamSource(stream).connect(analyser);
      } catch (e) {
        stage().innerHTML = `<div class="sp-card"><h3>Нет доступа к микрофону</h3><p>Разрешите доступ к микрофону в настройках браузера и попробуйте снова.</p><a class="btn" href="#/speaking">Назад</a></div>`; return;
      }
      for (let i = 0; i < steps.length && !stopped; i++) {
        const st = steps[i];
        if (st.part) $('#spPart').innerHTML = `<b>Part ${st.part}</b>${st.part === 1 ? 'Questions about yourself' : st.part === 2 ? 'Long turn — cue card' : 'Discussion'}`;
        if (st.kind === 'say') {
          stage().innerHTML = `<div class="sp-card"><div class="sp-examiner">${icon('headphones')} Examiner</div><p class="sp-qtext ${showText ? '' : 'blur'}">${esc(st.text)}</p></div>`;
          setTime('Examiner is speaking'); await TTS.say(st.text, 'F1');
          continue;
        }
        if (st.kind === 'q') {
          stage().innerHTML = `<div class="sp-card"><div class="sp-examiner">${icon('headphones')} Examiner · Part ${st.part}</div><p class="sp-qtext big ${showText ? '' : 'blur'}">${esc(st.text)}</p>
            <div class="sp-rec hide" id="spRec"><span class="sp-dot"></span> Recording<div class="sp-meter"><i id="spMeter"></i></div></div>
            <button class="btn" id="spNext" disabled>Ответ готов ${icon('right', 'sm')}</button></div>`;
          setTime('Examiner is speaking'); await TTS.say(st.text, 'F1'); if (stopped) break;
          $('#spRec').classList.remove('hide'); $('#spNext').disabled = false;
          const r = await record(st.max);
          answers.push({ part: st.part, q: st.text, blob: r.blob, url: URL.createObjectURL(r.blob), seconds: r.seconds });
        }
        if (st.kind === 'card') {
          const c = st.card;
          stage().innerHTML = `<div class="sp-card cue"><div class="sp-examiner">Part 2 · Candidate task card</div>
            <h3>${esc(c.card)}</h3><p>You should say:</p><ul>${c.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul>
            <textarea class="sp-notes" placeholder="Notes (1 minute)…" spellcheck="false"></textarea>
            <div class="sp-rec hide" id="spRec"><span class="sp-dot"></span> Recording<div class="sp-meter"><i id="spMeter"></i></div></div>
            <div class="row" style="justify-content:center;gap:10px"><button class="btn ghost" id="spSkip">Начать говорить сейчас</button><button class="btn hide" id="spNext">Закончить ${icon('right', 'sm')}</button></div></div>`;
          await TTS.say('Here is your topic. ' + c.card, 'F1');
          let skip = false; $('#spSkip').onclick = () => { skip = true; };
          for (let s = 60; s > 0 && !skip && !stopped; s--) { setTime(`Preparation ${mmss(s)}`); await new Promise(r => setTimeout(r, 1000)); }
          if (stopped) break;
          $('#spSkip').classList.add('hide');
          await TTS.say('All right? Remember you have one to two minutes for this. I’ll tell you when the time is up. Can you start speaking now, please?', 'F1');
          $('#spRec').classList.remove('hide'); $('#spNext').classList.remove('hide');
          const r = await record(st.max);
          answers.push({ part: 2, q: c.card + ' (' + c.bullets.join('; ') + ')', blob: r.blob, url: URL.createObjectURL(r.blob), seconds: r.seconds });
          if (r.seconds >= st.max - 1) await TTS.say('Thank you.', 'F1');
        }
      }
      if (stopped) return;
      stream.getTracks().forEach(t => t.stop()); cancelAnimationFrame(meterRAF);
      summary();
    }

    function summary() {
      setTime('Finished');
      const total = answers.reduce((a, b) => a + b.seconds, 0);
      stage().innerHTML = `<div class="sp-card wide"><h3>Тест окончен</h3><p class="muted">Ответов: ${answers.length} · общее время речи ${mmss(Math.round(total))}. Послушайте себя, потом отправьте на проверку.</p>
        <div class="sp-list">${answers.map((a, i) => `<div class="sp-ans"><div class="small muted">Part ${a.part}</div><div class="li-title">${esc(a.q)}</div><audio controls src="${a.url}"></audio></div>`).join('')}</div>
        <div id="spMsg"></div>
        <div class="row wrap" style="justify-content:center;gap:10px;margin-top:18px">
          <button class="btn lime" id="spCheck">${icon('spark', 'sm')} Проверить с ИИ</button>
          <button class="btn ghost" id="spDone">Выйти без проверки</button></div></div>`;
      $('#spDone').onclick = () => { location.hash = '#/speaking'; };
      $('#spCheck').onclick = async () => {
        if (!Store.settings().apiKey) { $('#spMsg').innerHTML = `<div class="notice" style="margin-top:14px">${icon('key')}<div>Добавьте ключ Gemini в <a href="#/settings" style="text-decoration:underline">настройках</a>, чтобы ИИ проверял речь.</div></div>`; return; }
        if (!answers.length) return;
        const btn = $('#spCheck'); btn.disabled = true;
        $('#spMsg').innerHTML = `<div class="loader" style="padding:24px 0"><div class="spinner"></div><div>Готовлю аудио и отправляю экзаменатору… обычно 30–60 секунд</div></div>`;
        try {
          const items = [];
          for (const a of answers) { const wav = await toWav(a.blob); items.push({ part: a.part, q: a.q, audio: wav, seconds: a.seconds }); }
          const result = await AI.checkSpeaking(items);
          const saved = Store.addSpeaking({ mode, items: answers.map(a => ({ part: a.part, q: a.q, seconds: Math.round(a.seconds) })), result, mockId });
          if (mockId) Store.setMockPart(mockId, 'S', saved.id);
          location.hash = '#/speaking-result/' + saved.id;
        } catch (e) {
          btn.disabled = false;
          $('#spMsg').innerHTML = `<div class="notice bad" style="margin-top:14px">${icon('x')}<div><b>Не получилось проверить.</b><br>${esc(e.message)}</div></div>`;
        }
      };
    }

    stage().innerHTML = `<div class="sp-card"><h3>Перед началом</h3>
      <p>Экзаменатор будет задавать вопросы голосом. После вопроса включится запись — отвечайте и нажмите <b>«Ответ готов»</b>.</p>
      <p class="muted small">Нужен микрофон и наушники (или тихая комната). Лучше всего работает в Chrome.</p>
      <button class="btn" id="spGo">${icon('mic', 'sm')} Начать</button></div>`;
    $('#spGo').onclick = go;
    return null;
  }

  /* ---------- Hub ---------- */
  function hub() {
    const list = Store.get().speaking;
    const html = `
    <div class="container">
      <div class="page-head"><div class="eyebrow">Speaking</div><h1>Симулятор Speaking</h1>
        <p class="lead">Экзаменатор задаёт вопросы голосом, вы отвечаете в микрофон. ИИ слушает запись и ставит балл по четырём критериям.</p></div>
      <div class="list">
        <a class="list-item" href="#/speaking/full"><div class="li-num next">${icon('mic', 'sm')}</div><div class="grow"><div class="li-title">Полный тест: Part 1, 2, 3</div><div class="li-meta">11–14 минут</div></div>${icon('right', 'sm')}</a>
        <a class="list-item" href="#/speaking/part1"><div class="li-num">1</div><div class="grow"><div class="li-title">Только Part 1</div><div class="li-meta">7 вопросов о вас · 4–5 минут</div></div>${icon('right', 'sm')}</a>
        <a class="list-item" href="#/speaking/part2"><div class="li-num">2</div><div class="grow"><div class="li-title">Только Part 2</div><div class="li-meta">Карточка: 1 минута подготовки + 2 минуты речи</div></div>${icon('right', 'sm')}</a>
      </div>
      <div class="section"><h2>Темы для подготовки</h2>
        <details class="fold"><summary>Part 1 — темы и вопросы ${icon('down', 'sm')}</summary><div>${B.part1.map(t => `<p><b>${esc(t.topic)}</b><br><span class="muted">${t.q.map(esc).join('<br>')}</span></p>`).join('')}</div></details>
        <details class="fold" style="margin-top:10px"><summary>Part 2 — карточки ${icon('down', 'sm')}</summary><div>${B.part2.map(c => `<p><b>${esc(c.card)}</b><br><span class="muted">${c.bullets.map(esc).join(' · ')}</span></p>`).join('')}</div></details>
      </div>
      ${list.length ? `<div class="section"><h2>Мои попытки</h2><div class="list">${list.map(s => `<a class="list-item" href="#/speaking-result/${s.id}">
        <div class="li-num ${s.result ? 'done' : ''}">${s.result ? String(s.result.overall).replace('.0', '') : icon('mic', 'sm')}</div>
        <div class="grow"><div class="li-title">${s.mode === 'full' ? 'Полный тест' : s.mode === 'part2' ? 'Part 2' : 'Part 1'}</div><div class="li-meta">${fmtDate(s.date)} · ${s.items.length} ответов</div></div>${icon('right', 'sm')}</a>`).join('')}</div></div>` : ''}
    </div>`;
    return { html };
  }

  function resultView(id) {
    const s = Store.speakingRec(id);
    if (!s) return { html: '<div class="container empty">Не найдено.</div>' };
    const r = s.result || {};
    const html = `
    <div class="container">
      <a class="row small muted" href="${s.mockId ? '#/mock' : '#/speaking'}" style="gap:6px;margin-bottom:18px">${icon('left', 'sm')} ${s.mockId ? 'Полный тест' : 'Speaking'}</a>
      <div class="page-head" style="margin-bottom:22px"><div class="eyebrow">Speaking · ${fmtDate(s.date)}</div><h1 style="font-size:1.8rem">${s.mode === 'full' ? 'Полный тест' : s.mode === 'part2' ? 'Part 2' : 'Part 1'}</h1></div>
      <div class="card dark"><div class="muted small" style="margin-bottom:6px">Примерный балл</div><div class="band-big">${Number(r.overall || 0).toFixed(1)}</div>${r.summary ? `<p style="margin:16px 0 0">${esc(r.summary)}</p>` : ''}</div>
      <div class="section"><h2>Критерии</h2>${(r.criteria || []).map(c => `<div class="crit"><div class="row between"><div class="li-title">${esc(c.name)}</div><div class="crit-band">${esc(c.band)}</div></div>
        <div class="progress" style="margin:10px 0 12px"><i style="width:${(Number(c.band) / 9) * 100}%"></i></div><div class="muted">${esc(c.comment)}</div></div>`).join('')}</div>
      ${(r.answers || []).length ? `<div class="section"><h2>Ваши ответы</h2>${r.answers.map(a => `<div class="card white" style="margin-bottom:10px">
        <div class="small muted">${esc(a.q || '')}</div><p style="margin:8px 0"><i>«${esc(a.transcript || '')}»</i></p>
        ${a.comment ? `<p class="muted small">${esc(a.comment)}</p>` : ''}${a.better ? `<div class="box" style="margin:8px 0 0"><h4>Как сказать лучше</h4>${esc(a.better)}</div>` : ''}</div>`).join('')}</div>` : ''}
      ${(r.mistakes || []).length ? `<div class="section"><h2>Ошибки</h2>${r.mistakes.map(m => `<div class="mistake"><span class="from">${esc(m.original)}</span><div style="margin-top:4px">${icon('right', 'sm')} <span class="to">${esc(m.fixed)}</span></div><div class="why">${esc(m.why)}</div></div>`).join('')}</div>` : ''}
      ${(r.pronunciation || []).length ? `<div class="section"><h2>Произношение</h2><div class="phrases">${r.pronunciation.map(p => `<div class="phrase"><div class="p-en">${esc(p.word)} <button class="icon-btn" style="display:inline-grid;width:30px;height:30px" data-say="${esc(p.word)}">${icon('headphones', 'sm')}</button></div><div class="p-ru">${esc(p.tip)}</div></div>`).join('')}</div></div>` : ''}
      ${(r.nextSteps || []).length ? `<div class="section"><div class="box lime"><h4>Что тренировать дальше</h4><ol style="margin:6px 0 0;padding-left:1.2em">${r.nextSteps.map(x => `<li>${esc(x)}</li>`).join('')}</ol></div></div>` : ''}
      <p class="hint" style="margin-top:16px">Оценка ИИ примерная, особенно за произношение.</p>
      <div class="row wrap" style="margin-top:20px"><a class="btn" href="#/speaking/${s.mode}">Ещё раз</a><button class="btn line" id="spDel">${icon('trash', 'sm')} Удалить</button></div>
    </div>`;
    return { html, mount() {
      $$('[data-say]').forEach(b => b.onclick = () => TTS.say(b.dataset.say, 'N'));
      $('#spDel').onclick = () => { if (confirm('Удалить?')) { Store.deleteSpeaking(s.id); location.hash = '#/speaking'; } };
    } };
  }

  VIEWS['speaking'] = (arg) => arg ? run(arg) : hub();
  VIEWS['speaking-result'] = (arg) => resultView(arg);
})();
