/* Typing trainer for computer-delivered Writing */
(function () {
  const { esc, $, $$ } = U;
  const icon = window.icon;
  const clean = (s) => String(s).replace(/<span class="tag-label">[^<]*<\/span>/g, '').replace(/<[^>]+>/g, ' ')
    .replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/°/g, ' degrees').replace(/\s+/g, ' ').trim();
  const shuffle = (a) => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);

  const PHRASES = ['In my opinion', 'On the other hand', 'For example', 'As a result', 'In conclusion', 'It is clear that', 'There was a sharp rise in',
    'Overall, it is clear that', 'This essay will discuss', 'One reason for this is that', 'Another important factor is', 'To sum up',
    'compared with', 'twice as many as', 'the proportion of', 'remained stable at', 'reached a peak of', 'whereas', 'However,', 'Moreover,',
    'Some people believe that', 'I completely agree that', 'the advantages outweigh the disadvantages', 'One effective solution would be to'];
  const SENTENCES = [
    'Many people believe that technology has made our lives easier.',
    'However, others argue that it has created new problems.',
    'The line graph compares the proportion of households with internet access in three countries.',
    'Overall, the figure rose steadily over the period.',
    'There was a dramatic increase in the number of students studying online.',
    'Governments should invest more money in public transport.',
    'This is particularly true in rural areas, where jobs are limited.',
    'As a result, many young people move to big cities.',
    'In conclusion, I firmly believe that the benefits outweigh the drawbacks.',
    'The glass is collected, washed and crushed before it is melted.',
    'Although online courses are flexible, they require self-discipline.',
    'For instance, a student in a small village can learn from top teachers.',
    'Salaries accounted for just over half of the total budget in 2000.',
    'The number of visitors reached a peak of nine thousand in July.'
  ];

  function levels() {
    const words = window.VOCAB.groups.flatMap(g => g.words.flatMap(w => [w.w].concat(w.syn))).filter(x => /^[a-z]+$/i.test(x));
    const models = [];
    window.WRITING_COURSE.modules.forEach(m => m.lessons.forEach(l => l.steps.forEach(st => {
      ((st.body || '') + (st.model || '')).replace(/<div class="model">([\s\S]*?)<\/div>/g, (_, inner) => {
        inner.split(/<\/p>/).map(clean).filter(t => t.split(' ').length > 25).forEach(t => models.push(t)); return '';
      });
      if (st.type === 'write' && st.model) { const t = clean(st.model); if (t.split(' ').length > 25 && t.split(' ').length < 120) models.push(t); }
    })));
    const essayStep = (window.WRITING_COURSE.modules.find(m => m.id === 'task2').lessons.find(l => l.id === 't2-opinion') || {}).steps;
    const essay = essayStep ? (essayStep[0].body.match(/<div class="model">([\s\S]*?)<\/div>/) || [])[1] : '';
    const essayText = essay ? essay.split(/<\/p>/).map(clean).filter(Boolean).join('\n') : SENTENCES.join(' ');
    return [
      { id: 'words', title: 'Частые слова', desc: '25 слов из словаря IELTS', make: () => shuffle(words).slice(0, 25).join(' ') },
      { id: 'phrases', title: 'Связки и фразы', desc: 'Устойчивые фразы для эссе', make: () => shuffle(PHRASES).slice(0, 8).join('. ') + '.' },
      { id: 'sentences', title: 'Предложения', desc: 'Готовые предложения из Writing', make: () => shuffle(SENTENCES).slice(0, 4).join(' ') },
      { id: 'paragraph', title: 'Абзац', desc: 'Абзац-образец из уроков', make: () => shuffle(models)[0] || SENTENCES.join(' ') },
      { id: 'essay', title: 'Эссе целиком', desc: 'Тренировка выносливости: ~265 слов', make: () => essayText }
    ];
  }

  function hub() {
    const hist = Store.get().typing;
    const best = (id) => { const r = hist.filter(h => h.level === id); return r.length ? Math.max(...r.map(h => h.wpm)) : null; };
    const last = hist.slice(0, 10);
    const avg = last.length ? Math.round(last.reduce((a, b) => a + b.wpm, 0) / last.length) : null;
    const accAvg = last.length ? Math.round(last.reduce((a, b) => a + b.acc, 0) / last.length) : null;
    const html = `
    <div class="container">
      <div class="page-head"><div class="eyebrow">Тренировка</div><h1>Клавиатура</h1>
        <p class="lead">На компьютерном экзамене Writing печатают. Если печатать медленно, время уходит на клавиши, а не на мысли.</p></div>
      <div class="grid-3">
        <div class="card stat"><div class="num">${avg ?? '—'}</div><div class="lbl">слов в минуту</div></div>
        <div class="card stat"><div class="num">${accAvg !== null ? accAvg + '%' : '—'}</div><div class="lbl">точность</div></div>
        <div class="card stat"><div class="num">${hist.length}</div><div class="lbl">упражнений</div></div>
      </div>
      <div class="box lime" style="margin-top:12px"><h4>Цель</h4>30+ слов в минуту с точностью 95%. Тогда 400 слов эссе займут меньше 15 минут чистой печати.</div>
      <div class="section"><h2>Уровни</h2><div class="list">${levels().map((l, i) => {
        const b = best(l.id);
        return `<a class="list-item" href="#/typing/${l.id}"><div class="li-num ${b ? 'done' : ''}">${b ?? i + 1}</div><div class="grow"><div class="li-title">${esc(l.title)}</div>
          <div class="li-meta">${esc(l.desc)}${b ? ` · рекорд ${b} сл/мин` : ''}</div></div>${icon('right', 'sm')}</a>`;
      }).join('')}</div></div>
      <div class="section"><div class="notice">${icon('sliders')}<div>Поставьте пальцы на <b>A S D F</b> и <b>J K L ;</b> (на F и J есть выступы). Смотрите на экран, а не на клавиатуру. Раскладка — <b>English</b>.</div></div></div>
    </div>`;
    return { html };
  }

  const ROWS = ["`1234567890-=", "qwertyuiop[]", "asdfghjkl;'", "zxcvbnm,./"];
  const SHIFTED = { '~': '`', '!': '1', '@': '2', '#': '3', '$': '4', '%': '5', '^': '6', '&': '7', '*': '8', '(': '9', ')': '0', '_': '-', '+': '=', '{': '[', '}': ']', ':': ';', '"': "'", '<': ',', '>': '.', '?': '/' };

  function trainer(id) {
    const L = levels().find(l => l.id === id); if (!L) return { html: '<div class="container empty">Не найдено.</div>' };
    let text = L.make(), typed = '', startT = null, errors = 0, strokes = 0, done = false, iv = null;
    const html = `
    <div class="container wide">
      <a class="row small muted" href="#/typing" style="gap:6px;margin-bottom:18px">${icon('left', 'sm')} Клавиатура</a>
      <div class="row between wrap" style="margin-bottom:16px"><h1 style="font-size:1.8rem">${esc(L.title)}</h1>
        <div class="row" style="gap:20px"><div class="stat"><div class="num" id="tWpm" style="font-size:1.6rem">0</div><div class="lbl">сл/мин</div></div>
        <div class="stat"><div class="num" id="tAcc" style="font-size:1.6rem">100%</div><div class="lbl">точность</div></div>
        <div class="stat"><div class="num" id="tTime" style="font-size:1.6rem">0:00</div><div class="lbl">время</div></div></div></div>
      <div class="progress" style="margin-bottom:16px"><i id="tProg"></i></div>
      <div class="type-box" id="tBox" tabindex="0"></div>
      <textarea id="tIn" class="type-input" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea>
      <div class="notice bad hide" id="tLang" style="margin-top:12px">${icon('x')}<div>Похоже, включена русская раскладка. Переключите на English.</div></div>
      <p class="hint" id="tHint" style="margin-top:12px">Нажмите на текст и начинайте печатать. Ошибку можно исправить клавишей Backspace.</p>
      <div class="kb" id="tKb">${ROWS.map(r => `<div class="kb-row">${[...r].map(k => `<span class="kb-k" data-k="${esc(k)}">${esc(k)}</span>`).join('')}</div>`).join('')}
        <div class="kb-row"><span class="kb-k wide2" data-k="shift">Shift</span><span class="kb-k space" data-k=" ">space</span><span class="kb-k wide2" data-k="enter">Enter</span></div></div>
      <div id="tRes"></div>
    </div>`;

    function render() {
      const box = $('#tBox'); let h = '';
      for (let i = 0; i < text.length; i++) {
        const ch = text[i]; let c = '';
        if (i < typed.length) c = typed[i] === ch ? 'ok' : 'bad';
        else if (i === typed.length) c = 'cur';
        const shown = ch === '\n' ? '↵\n' : ch;
        h += `<span class="${c}${ch === ' ' ? ' sp' : ''}">${esc(shown)}</span>`;
      }
      box.innerHTML = h;
      const cur = box.querySelector('.cur'); if (cur) { const r = cur.offsetTop - box.scrollTop; if (r > box.clientHeight - 60 || r < 0) box.scrollTop = cur.offsetTop - 60; }
      $('#tProg').style.width = (typed.length / text.length * 100) + '%';
      const next = text[typed.length];
      $$('.kb-k').forEach(k => k.classList.remove('next'));
      if (next !== undefined) {
        const base = next === '\n' ? 'enter' : (SHIFTED[next] || next.toLowerCase());
        const k = $(`.kb-k[data-k="${CSS.escape(base)}"]`); if (k) k.classList.add('next');
        if (/[A-Z]/.test(next) || SHIFTED[next]) $('.kb-k[data-k="shift"]').classList.add('next');
      }
    }
    function stats() {
      const mins = startT ? (Date.now() - startT) / 60000 : 0;
      let ok = 0; for (let i = 0; i < typed.length; i++) if (typed[i] === text[i]) ok++;
      const wpm = mins > 0.02 ? Math.round((ok / 5) / mins) : 0;
      const acc = strokes ? Math.max(0, Math.round((strokes - errors) / strokes * 100)) : 100;
      return { wpm, acc, secs: startT ? Math.floor((Date.now() - startT) / 1000) : 0 };
    }
    function upd() { const s = stats(); $('#tWpm').textContent = s.wpm; $('#tAcc').textContent = s.acc + '%'; $('#tTime').textContent = U.mmss(s.secs); }

    function mount() {
      const inp = $('#tIn'), box = $('#tBox');
      const focus = () => inp.focus({ preventScroll: true });
      box.onclick = focus; focus();
      window.addEventListener('hashchange', () => clearInterval(iv), { once: true });
      inp.addEventListener('keydown', (e) => { if (e.key === 'Tab') e.preventDefault(); });
      inp.addEventListener('input', () => {
        if (done) return;
        let v = inp.value.replace(/\r/g, '');
        if (v.length > text.length) v = v.slice(0, text.length);
        if (!startT && v.length) { startT = Date.now(); iv = setInterval(upd, 500); $('#tHint').classList.add('hide'); }
        if (v.length > typed.length) {
          for (let i = typed.length; i < v.length; i++) { strokes++; if (v[i] !== text[i]) errors++; }
          $('#tLang').classList.toggle('hide', !/[Ѐ-ӿ]/.test(v.slice(typed.length)));
        }
        typed = v; inp.value = v; render();
        if (typed.length === text.length) finish();
      });
      render();
    }
    function finish() {
      done = true; clearInterval(iv); upd();
      const s = stats();
      Store.addTyping({ level: L.id, wpm: s.wpm, acc: s.acc, chars: text.length });
      const prev = Store.get().typing.filter(h => h.level === L.id).slice(1);
      const best = prev.length ? Math.max(...prev.map(h => h.wpm)) : 0;
      $('#tRes').innerHTML = `<div class="card dark" style="margin-top:20px"><div class="row between wrap" style="align-items:flex-end">
        <div><div class="muted small">Скорость</div><div class="band-big">${s.wpm}<span style="font-size:1.4rem;color:#999"> сл/мин</span></div></div>
        <div style="text-align:right"><div class="muted small">Точность</div><div style="font-size:2.4rem;font-weight:800">${s.acc}%</div></div></div>
        ${s.wpm > best && prev.length ? '<p style="margin:14px 0 0"><span class="pill lime">Новый рекорд</span></p>' : ''}
        ${s.acc < 92 ? '<p class="muted" style="margin:14px 0 0">Сначала точность, потом скорость: печатайте медленнее, но без ошибок.</p>' : ''}
        <div class="row wrap" style="margin-top:18px"><button class="btn lime" id="tAgain">Новый текст</button><a class="btn ghost" href="#/typing" style="background:#222;color:#fff">Все уровни</a></div></div>`;
      $('#tAgain').onclick = () => { text = L.make(); typed = ''; startT = null; errors = 0; strokes = 0; done = false; $('#tIn').value = ''; $('#tRes').innerHTML = ''; $('#tHint').classList.remove('hide'); upd(); render(); $('#tIn').focus(); };
    }
    return { html, mount };
  }

  VIEWS['typing'] = (arg) => arg ? trainer(arg) : hub();
})();
