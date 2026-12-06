/* Computer-delivered test engine for Reading and Listening */
(function () {
  const { esc, $, $$, mmss, modal, fmtDate } = U;
  const icon = window.icon;

  const BANDS = {
    listening: [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [0, 0]],
    reading: [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [0, 0]]
  };
  const toBand = (kind, raw) => { for (const [min, b] of BANDS[kind]) if (raw >= min) return b; return 0; };
  const norm = (s) => String(s || '').toLowerCase().replace(/[’']/g, "'").replace(/^\s*(the|a|an)\s+/, '').replace(/[.,;:!?]+$/, '').replace(/\s+/g, ' ').trim();
  const allTests = () => (window.READING_TESTS || []).concat(window.LISTENING_TESTS || []);
  const findTest = (id) => allTests().find(t => t.id === id);

  function items(part) { return part.groups.flatMap(g => g.items.map(it => ({ it, g }))); }
  function isCorrect(it, g, val) {
    if (val == null || val === '') return false;
    if (g.type === 'gap') { const v = norm(val); return it.a.some(x => norm(x) === v); }
    return String(val).toLowerCase() === String(it.a).toLowerCase();
  }
  function answerText(it, g) {
    if (g.type === 'gap') return it.a[0];
    return it.a;
  }

  /* ---------------- Rendering of questions ---------------- */
  function radio(n, value, label) {
    return `<label class="cd-opt"><input type="radio" name="q${n}" value="${esc(value)}" data-n="${n}"><span>${label}</span></label>`;
  }
  function groupHTML(g) {
    let h = `<div class="cd-group"><h4>Questions ${g.from}${g.to !== g.from ? '–' + g.to : ''}</h4><p class="cd-instr">${esc(g.instruction)}</p>`;
    const L = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
    if (g.type === 'tfng' || g.type === 'ynng') {
      const opts = g.type === 'tfng' ? ['TRUE', 'FALSE', 'NOT GIVEN'] : ['YES', 'NO', 'NOT GIVEN'];
      h += g.items.map(it => `<div class="cd-q" id="q-${it.n}" data-q="${it.n}"><div class="cd-qn">${it.n}</div><div class="cd-qb"><p>${esc(it.q)}</p>
        <div class="cd-radios">${opts.map(o => radio(it.n, o, o)).join('')}</div></div></div>`).join('');
    }
    if (g.type === 'mcq') {
      h += g.items.map(it => `<div class="cd-q" id="q-${it.n}" data-q="${it.n}"><div class="cd-qn">${it.n}</div><div class="cd-qb"><p>${esc(it.q)}</p>
        <div class="cd-radios col">${it.options.map((o, i) => radio(it.n, L[i], `<b>${L[i]}</b> ${esc(o)}`)).join('')}</div></div></div>`).join('');
    }
    if (g.type === 'gap' || g.type === 'gapselect') {
      if (g.options) h += optionsBox(g);
      let t = g.template;
      g.items.forEach(it => {
        const field = g.type === 'gap'
          ? `<input class="cd-input" data-n="${it.n}" placeholder="${it.n}" autocomplete="off" autocapitalize="off" spellcheck="false">`
          : `<select class="cd-select" data-n="${it.n}"><option value="">${it.n}</option>${g.options.map(o => `<option value="${esc(o.k)}">${esc(o.k)}</option>`).join('')}</select>`;
        t = t.replace(`[[${it.n}]]`, `<span class="cd-gap" id="q-${it.n}" data-q="${it.n}">${field}</span>`);
      });
      h += `<div class="cd-template">${g.title ? `<h5>${esc(g.title)}</h5>` : ''}${t}</div>`;
    }
    if (g.type === 'match') {
      h += optionsBox(g);
      h += g.items.map(it => `<div class="cd-q row-q" id="q-${it.n}" data-q="${it.n}"><div class="cd-qn">${it.n}</div><div class="cd-qb grow">${esc(it.q)}</div>
        <select class="cd-select" data-n="${it.n}"><option value=""></option>${g.options.map(o => `<option value="${esc(o.k)}">${esc(o.k)}</option>`).join('')}</select></div>`).join('');
    }
    return h + '</div>';
  }
  function optionsBox(g) {
    return `<div class="cd-optbox">${g.optionsTitle ? `<h5>${esc(g.optionsTitle)}</h5>` : ''}${g.options.map(o => `<div><b>${esc(o.k)}</b><span>${esc(o.t)}</span></div>`).join('')}</div>`;
  }
  function passageHTML(p) {
    const P = p.passage; const L = 'ABCDEFGHIJ';
    return `<h3 class="cd-ptitle">${esc(P.title)}</h3>` + P.paragraphs.map((t, i) =>
      `<p>${P.labelled ? `<b class="cd-plabel">${L[i]}</b>` : ''}${esc(t)}</p>`).join('');
  }

  /* ---------------- Engine ---------------- */
  function start(testId, mode, partArg) {
    const test = findTest(testId);
    if (!test) { location.hash = '#/tests'; return; }
    const isL = test.kind === 'listening';
    const partIdx = mode === 'practice' && partArg != null && partArg !== '' ? [parseInt(partArg, 10)] : test.parts.map((_, i) => i);
    const mockId = (location.hash.match(/[?&]mock=([^&]+)/) || [])[1] || null;
    const S = { cur: partIdx[0], answers: {}, flags: {}, q: null, startAt: null, done: false, audioDone: false, checkLeft: 120 };
    const app = document.getElementById('app');
    let timerInt = null, fontStep = 0;

    const nums = (pi) => items(test.parts[pi]).map(x => x.it.n);
    const allNums = partIdx.flatMap(nums);
    S.q = allNums[0];

    app.innerHTML = `
    <div class="exam cd ${isL ? 'is-l' : 'is-r'}" id="cd" data-view="text">
      <div class="exam-head">
        <div class="cand"><b>Candidate</b> · ${isL ? 'Listening' : 'Reading'}${mode === 'practice' ? ' · practice' : ''}</div>
        <div class="exam-time" id="cdTime">${icon('clock', 'sm')} <span></span></div>
        <div class="cd-head-r">
          ${isL ? `<span class="cd-vol">${icon('headphones', 'sm')}<input type="range" min="0" max="1" step="0.1" value="1" id="cdVol" aria-label="Volume"></span>` : ''}
          <button class="cd-hbtn" id="cdFont" title="Text size">Aa</button>
          <button class="cd-hbtn" id="cdExit">Exit</button>
        </div>
      </div>
      <div class="exam-part" id="cdPart"></div>
      <div class="cd-player hide" id="cdPlayer"></div>
      <div class="exam-body ${isL ? 'single' : 'split'}" id="cdBody">
        ${partIdx.map(pi => {
          const p = test.parts[pi];
          return isL
            ? `<div class="exam-pane cd-qs" data-part="${pi}">${p.groups.map(groupHTML).join('')}</div>`
            : `<div class="cd-partwrap" data-part="${pi}"><div class="exam-pane cd-passage">${passageHTML(p)}</div><div class="cd-divider"></div><div class="exam-pane cd-qs">${p.groups.map(groupHTML).join('')}</div></div>`;
        }).join('')}
      </div>
      <div class="cd-foot">
        <div class="cd-parts" id="cdNav"></div>
        <div class="cd-tools">
          <label class="cd-review"><input type="checkbox" id="cdFlag"> Review</label>
          <button class="cd-arrow" id="cdPrev" aria-label="Previous">${icon('left')}</button>
          <button class="cd-arrow" id="cdNext" aria-label="Next">${icon('right')}</button>
          <button class="exam-submit" id="cdSubmit" aria-label="Submit">${icon('check', 'lg')}</button>
        </div>
      </div>
      <div class="cd-hlmenu hide" id="cdHl"><button data-a="hl">Highlight</button><button data-a="clear">Clear</button></div>
    </div>`;

    /* ----- part switching & nav ----- */
    function showPart(pi) {
      S.cur = pi;
      $$('#cdBody [data-part]').forEach(el => el.classList.toggle('hide', +el.dataset.part !== pi));
      const p = test.parts[pi];
      $('#cdPart').innerHTML = `<b>${esc(p.title)}</b>${esc(p.instruction)}` + (isL ? '' : `<div class="cd-mview"><button data-v="text">Text</button><button data-v="q">Questions</button></div>`);
      if (!isL) { $$('.cd-mview button').forEach(b => { b.classList.toggle('on', $('#cd').dataset.view === b.dataset.v); b.onclick = () => setView(b.dataset.v); }); }
      renderNav();
    }
    function renderNav() {
      $('#cdNav').innerHTML = partIdx.map(pi => {
        const ns = nums(pi), answered = ns.filter(n => S.answers[n] != null && S.answers[n] !== '').length;
        if (pi !== S.cur) return `<button class="cd-pt" data-pt="${pi}"><b>${esc(test.parts[pi].title)}</b><span>${answered} of ${ns.length}</span></button>`;
        return `<div class="cd-pt on"><b>${esc(test.parts[pi].title)}</b><div class="cd-nums">${ns.map(n =>
          `<button class="cd-num ${S.answers[n] != null && S.answers[n] !== '' ? 'ans' : ''} ${S.flags[n] ? 'flag' : ''} ${S.q === n ? 'cur' : ''}" data-num="${n}">${n}</button>`).join('')}</div></div>`;
      }).join('');
      $$('#cdNav [data-pt]').forEach(b => b.onclick = () => { showPart(+b.dataset.pt); goQ(nums(+b.dataset.pt)[0], true); });
      $$('#cdNav [data-num]').forEach(b => b.onclick = () => goQ(+b.dataset.num, true));
      $('#cdFlag').checked = !!S.flags[S.q];
    }
    function setView(v) { $('#cd').dataset.view = v; $$('.cd-mview button').forEach(b => b.classList.toggle('on', b.dataset.v === v)); $('#cdBody').scrollTop = 0; }
    function partOf(n) { return partIdx.find(pi => nums(pi).includes(n)); }
    function goQ(n, focus) {
      S.q = n; const pi = partOf(n);
      if (pi !== S.cur) showPart(pi); else renderNav();
      const el = document.getElementById('q-' + n);
      if (focus && !isL && window.innerWidth < 900) setView('q');
      if (el && focus) {
        el.scrollIntoView({ block: 'center', behavior: 'smooth' });
        const inp = el.querySelector('input:not([type=radio]), select') || el.querySelector('input');
        if (inp && inp.type !== 'radio') inp.focus({ preventScroll: true });
        el.classList.add('pulse'); setTimeout(() => el.classList.remove('pulse'), 700);
      }
    }

    /* ----- answers ----- */
    $('#cdBody').addEventListener('input', onAns);
    $('#cdBody').addEventListener('change', onAns);
    function onAns(e) {
      const t = e.target; const n = +t.dataset.n; if (!n) return;
      if (e.type === 'change' && t.tagName === 'INPUT' && t.type !== 'radio') return;
      S.answers[n] = t.type === 'radio' ? t.value : t.value.trim();
      S.q = n; renderNav();
    }
    $('#cdBody').addEventListener('focusin', (e) => { const n = +e.target.dataset.n; if (n && n !== S.q) { S.q = n; renderNav(); } });
    $('#cdFlag').onchange = (e) => { S.flags[S.q] = e.target.checked; renderNav(); };
    $('#cdPrev').onclick = () => { const i = allNums.indexOf(S.q); if (i > 0) goQ(allNums[i - 1], true); };
    $('#cdNext').onclick = () => { const i = allNums.indexOf(S.q); if (i < allNums.length - 1) goQ(allNums[i + 1], true); };

    /* ----- font size ----- */
    $('#cdFont').onclick = () => { fontStep = (fontStep + 1) % 3; $('#cd').style.setProperty('--cdfs', ['16px', '18px', '20px'][fontStep]); };

    /* ----- highlight ----- */
    const hl = $('#cdHl'); let hlRange = null, hlMark = null;
    function hideHl() { hl.classList.add('hide'); hlRange = null; hlMark = null; }
    $('#cdBody').addEventListener('mouseup', onSel);
    $('#cdBody').addEventListener('touchend', () => setTimeout(onSel, 50));
    function onSel(e) {
      if (e && e.target && e.target.closest && e.target.closest('input,select,label')) return;
      const sel = window.getSelection();
      if (e && e.target && e.target.classList && e.target.classList.contains('hl') && sel.isCollapsed) {
        hlMark = e.target; const r = hlMark.getBoundingClientRect();
        placeHl(r, false); return;
      }
      if (!sel || sel.isCollapsed || !sel.toString().trim()) { hideHl(); return; }
      hlRange = sel.getRangeAt(0);
      if (!$('#cdBody').contains(hlRange.commonAncestorContainer)) { hideHl(); return; }
      placeHl(hlRange.getBoundingClientRect(), true);
    }
    function placeHl(r, canHl) {
      hl.classList.remove('hide');
      hl.querySelector('[data-a="hl"]').classList.toggle('hide', !canHl);
      hl.querySelector('[data-a="clear"]').classList.toggle('hide', canHl);
      hl.style.top = Math.max(60, r.top - 46) + 'px';
      hl.style.left = Math.min(window.innerWidth - 140, Math.max(8, r.left + r.width / 2 - 60)) + 'px';
    }
    hl.addEventListener('mousedown', (e) => e.preventDefault());
    hl.querySelector('[data-a="hl"]').onclick = () => {
      if (!hlRange) return;
      try { const m = document.createElement('mark'); m.className = 'hl'; m.appendChild(hlRange.extractContents()); hlRange.insertNode(m); } catch (er) {}
      window.getSelection().removeAllRanges(); hideHl();
    };
    hl.querySelector('[data-a="clear"]').onclick = () => {
      if (hlMark) { const p = hlMark.parentNode; while (hlMark.firstChild) p.insertBefore(hlMark.firstChild, hlMark); p.removeChild(hlMark); p.normalize(); }
      hideHl();
    };

    /* ----- split divider ----- */
    $$('.cd-divider').forEach(d => {
      d.onpointerdown = (e) => {
        const wrap = d.parentElement; const rect = wrap.getBoundingClientRect(); d.setPointerCapture(e.pointerId);
        d.onpointermove = (ev) => { const x = Math.min(Math.max(ev.clientX - rect.left, rect.width * 0.25), rect.width * 0.75); wrap.style.gridTemplateColumns = `${x}px 8px 1fr`; };
        d.onpointerup = () => { d.onpointermove = null; };
      };
    });

    /* ----- timer ----- */
    const timeEl = () => $('#cdTime span');
    function tick() {
      if (S.done) return;
      const el = $('#cdTime');
      if (isL) {
        if (!S.audioDone) { el.classList.remove('warn'); return; }
        if (mode === 'exam') {
          S.checkLeft--; timeEl().textContent = `${mmss(S.checkLeft)} to check answers`; el.classList.add('warn');
          if (S.checkLeft <= 0) finish(true);
        }
        return;
      }
      const elapsed = Math.floor((Date.now() - S.startAt) / 1000);
      if (mode === 'exam') {
        const left = test.minutes * 60 - elapsed;
        el.classList.toggle('warn', left <= 600);
        timeEl().textContent = left <= 60 ? `${left} seconds left` : `${Math.ceil(left / 60)} minutes left`;
        if (left <= 0) finish(true);
      } else timeEl().textContent = mmss(elapsed);
    }

    /* ----- listening player ----- */
    let playing = false;
    async function playParts(list) {
      playing = true; TTS._stopped = false;
      const pl = $('#cdPlayer');
      for (const pi of list) {
        if (S.done || TTS._stopped) break;
        showPart(pi);
        for (const seg of test.parts[pi].script) {
          if (S.done || TTS._stopped) break;
          if (seg.pause) {
            for (let s = seg.pause; s > 0; s--) {
              if (S.done || TTS._stopped) break;
              timeEl().textContent = `Read the questions: ${s}s`; await wait(1000);
            }
            continue;
          }
          timeEl().textContent = 'Audio is playing';
          await TTS.speak(seg.t, seg.s);
          await wait(250);
        }
        if (mode === 'exam') await wait(1500);
      }
      playing = false;
      if (S.done || TTS._stopped) return;
      S.audioDone = true;
      if (mode === 'practice') { timeEl().textContent = 'Audio finished'; pl.classList.remove('hide'); renderPlayer(); }
    }
    const wait = (ms) => new Promise(r => setTimeout(r, ms));
    function renderPlayer() {
      const pl = $('#cdPlayer');
      pl.innerHTML = `<button class="cd-pbtn" id="cdPlay">${playing ? 'Stop' : 'Play again'}</button><span class="cd-pnote">В экзаменационном режиме запись звучит один раз.</span>
        <label class="cd-pnote">Скорость <select id="cdSpeed"><option value="0.85">0.85×</option><option value="1" selected>1×</option><option value="1.1">1.1×</option></select></label>`;
      $('#cdPlay').onclick = () => {
        if (playing) { TTS.stop(); playing = false; renderPlayer(); return; }
        S.audioDone = false; renderPlayer(); playParts(partIdx).then(renderPlayer);
        setTimeout(renderPlayer, 50);
      };
      $('#cdSpeed').onchange = (e) => TTS.setSpeed(parseFloat(e.target.value));
    }
    if (isL) { const v = $('#cdVol'); v.oninput = () => TTS.setVolume(parseFloat(v.value)); }

    /* ----- finish ----- */
    function finish(auto) {
      if (S.done) return; S.done = true;
      clearInterval(timerInt); TTS.stop();
      window.removeEventListener('beforeunload', guard);
      let score = 0, total = 0; const rows = {};
      partIdx.forEach(pi => items(test.parts[pi]).forEach(({ it, g }) => {
        total++; const ok = isCorrect(it, g, S.answers[it.n]); if (ok) score++; rows[it.n] = ok;
      }));
      const full = partIdx.length === test.parts.length;
      const rec = Store.addTest({
        testId: test.id, kind: test.kind, mode, parts: partIdx, answers: S.answers, correct: rows, score, total,
        band: full ? toBand(test.kind, score) : null, minutes: Math.round((Date.now() - S.startAt) / 60000), mockId
      });
      if (mockId) Store.setMockPart(mockId, test.kind === 'listening' ? 'L' : 'R', rec.id);
      const go = () => { location.hash = '#/test-result/' + rec.id; };
      if (auto) modal({ title: isL ? 'The test has ended' : 'Time is up', text: 'Ваши ответы сохранены.', ok: 'OK', cancel: null, onOk: go, exam: true });
      else go();
    }
    function guard(e) { if (mode === 'exam' && !S.done) { e.preventDefault(); e.returnValue = ''; } }
    window.addEventListener('beforeunload', guard);
    window.addEventListener('hashchange', () => { if (!S.done) { S.done = true; TTS.stop(); clearInterval(timerInt); window.removeEventListener('beforeunload', guard); } }, { once: true });

    $('#cdSubmit').onclick = () => {
      const empty = allNums.filter(n => S.answers[n] == null || S.answers[n] === '').length;
      modal({ title: 'Submit your answers?', text: `${allNums.length - empty} of ${allNums.length} questions answered.${empty ? '<br>Неотвеченные вопросы засчитаются как неверные.' : ''}`, ok: 'Submit', cancel: 'Cancel', onOk: () => finish(false), exam: true });
    };
    $('#cdExit').onclick = () => modal({ title: 'Exit the test?', text: 'Ответы не сохранятся.', ok: 'Exit', cancel: 'Cancel', exam: true, onOk: () => { S.done = true; TTS.stop(); clearInterval(timerInt); window.removeEventListener('beforeunload', guard); location.hash = mockId ? '#/mock' : '#/tests'; } });

    /* ----- intro screen ----- */
    showPart(partIdx[0]);
    const intro = document.createElement('div'); intro.className = 'exam-modal';
    const timeInfo = isL ? (mode === 'exam' ? 'Запись звучит <b>один раз</b>. Перед каждой частью есть время прочитать вопросы. В конце — 2 минуты на проверку.' : 'Практика: запись можно повторить после окончания.')
      : (mode === 'exam' ? `У вас <b>${test.minutes} минут</b> на ${partIdx.length} текста и ${allNums.length} вопросов.` : 'Практика: таймер только показывает время, ограничения нет.');
    intro.innerHTML = `<div><h3>${esc(test.title)}${mode === 'practice' ? ' — ' + esc(test.parts[partIdx[0]].title) : ''}</h3>
      <div style="font-size:15px;line-height:1.6">${timeInfo}<br><br>Подсказки: выделите текст мышью → <b>Highlight</b>. Отметка <b>Review</b> — вернуться к вопросу позже. Номера вопросов внизу.</div>
      ${isL && !TTS.supported ? '<p style="color:#C9302C">Этот браузер не умеет озвучивать текст. Откройте сайт в Chrome.</p>' : ''}
      <div class="acts"><button data-a="back">Back</button><button class="primary" data-a="go">${isL ? 'Play' : 'Start test'}</button></div></div>`;
    document.body.appendChild(intro);
    intro.querySelector('[data-a="back"]').onclick = () => { intro.remove(); S.done = true; location.hash = mockId ? '#/mock' : '#/tests'; };
    intro.querySelector('[data-a="go"]').onclick = () => {
      intro.remove(); S.startAt = Date.now(); tick(); timerInt = setInterval(tick, 1000);
      if (isL) playParts(partIdx);
    };
    return null;
  }

  /* ---------------- Result view ---------------- */
  function resultView(id) {
    const r = Store.test(id);
    if (!r) return { html: `<div class="container empty">Результат не найден.</div>` };
    const test = findTest(r.testId);
    const isL = r.kind === 'listening';
    const pct = Math.round(r.score / r.total * 100);
    const html = `
    <div class="container">
      <a class="row small muted" href="${r.mockId ? '#/mock' : '#/tests'}" style="gap:6px;margin-bottom:18px">${icon('left', 'sm')} ${r.mockId ? 'Полный тест' : 'Тесты'}</a>
      <div class="page-head" style="margin-bottom:22px">
        <div class="eyebrow">${isL ? 'Listening' : 'Reading'} · ${fmtDate(r.date)} · ${r.mode === 'exam' ? 'экзамен' : 'практика'}</div>
        <h1 style="font-size:1.8rem">${esc(test.title)}${r.parts.length < test.parts.length ? ' · ' + r.parts.map(pi => test.parts[pi].title).join(', ') : ''}</h1>
      </div>
      <div class="card dark">
        <div class="row between" style="align-items:flex-end">
          <div><div class="muted small" style="margin-bottom:6px">Правильных ответов</div><div class="band-big">${r.score}<span style="font-size:2rem;color:#777">/${r.total}</span></div></div>
          ${r.band !== null ? `<div style="text-align:right"><div class="muted small">Band (примерно)</div><div style="font-size:2.6rem;font-weight:800">${r.band}</div></div>` : `<div class="pill lime">${pct}%</div>`}
        </div>
      </div>
      ${r.parts.map(pi => {
        const p = test.parts[pi];
        return `<div class="section"><h2>${esc(p.title)}</h2>
          <div class="list">${items(p).map(({ it, g }) => {
            const ok = r.correct[it.n]; const your = r.answers[it.n];
            return `<div class="list-item" style="align-items:flex-start">
              <div class="li-num ${ok ? 'done' : ''}" style="${ok ? '' : 'background:var(--bad-bg);color:var(--bad)'}">${it.n}</div>
              <div class="grow">
                ${it.q ? `<div class="small muted" style="margin-bottom:4px">${esc(it.q)}</div>` : ''}
                <div>${your ? `<span class="${ok ? '' : 'mistake'}"><span class="${ok ? 'to' : 'from'}">${esc(your)}</span></span>` : '<span class="muted">нет ответа</span>'}
                ${ok ? '' : ` ${icon('right', 'sm')} <b style="color:var(--ok)">${esc(answerText(it, g))}</b>`}</div>
                ${it.loc && !ok ? `<div class="why">${esc(it.loc)}</div>` : ''}
              </div></div>`;
          }).join('')}</div>
          ${isL ? `<details class="fold" style="margin-top:12px"><summary>Текст записи ${icon('down', 'sm')}</summary><div class="transcript">${p.script.filter(s => s.t).map(s => `<p><b>${s.s === 'N' ? '' : ({ F1: 'Woman', F2: 'Woman 2', M1: 'Man', M2: 'Man 2' }[s.s] || '') + ':'}</b> ${esc(s.t)}</p>`).join('')}</div></details>` : ''}
        </div>`;
      }).join('')}
      <div class="row wrap" style="margin-top:24px">
        <a class="btn" href="#/test/${r.testId}/${r.mode}/${r.parts.length === 1 ? r.parts[0] : ''}">Пройти ещё раз</a>
        <a class="btn ghost" href="#/tests">Все тесты</a>
      </div>
    </div>`;
    return { html };
  }

  window.CD = { start, findTest, toBand, items };
  VIEWS['test'] = (arg, parts) => start(arg, parts[2] || 'practice', parts[3]);
  VIEWS['test-result'] = (arg) => resultView(arg);
})();
