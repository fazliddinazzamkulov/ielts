/* Vocabulary: browse, flashcards with spaced repetition, quiz */
(function () {
  const { esc, $, $$, toast } = U;
  const icon = window.icon;
  const G = () => window.VOCAB.groups;
  const ALL = () => G().flatMap(g => g.words.map(w => Object.assign({ group: g.id }, w)));
  const DAY = 86400000, INTERVALS = [0, 0, 1, 3, 7, 16];
  const state = (w) => Store.word(w.id) || null;
  const isDue = (w) => { const s = state(w); return !s || s.due <= Date.now(); };
  const known = (w) => { const s = state(w); return s && s.box >= 4; };
  const shuffle = (a) => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  const say = (t) => TTS.say(t, 'N');

  function hub() {
    const all = ALL(); const k = all.filter(known).length; const due = all.filter(w => state(w) && isDue(w)).length;
    const html = `
    <div class="container">
      <div class="page-head"><div class="eyebrow">Словарь</div><h1>Слова и синонимы</h1>
        <p class="lead">Частые слова IELTS и их академические замены. Учите карточками — программа сама напомнит, что повторить.</p></div>
      <div class="card dark">
        <div class="row between wrap" style="align-items:flex-end">
          <div><div class="hero-count">${k}<small>из ${all.length} выучено</small></div></div>
          <a class="btn lime" href="#/vocab/cards/all">${due ? `Повторить (${due})` : 'Учить карточки'}</a>
        </div>
        <div class="progress lime" style="margin-top:18px"><i style="width:${k / all.length * 100}%"></i></div>
      </div>
      <div class="field" style="margin:24px 0 8px"><input class="input" id="vSearch" placeholder="Поиск слова или перевода…"></div>
      <div id="vRes"></div>
      <div class="list" id="vGroups">${G().map(g => {
        const kn = g.words.filter(known).length;
        return `<a class="list-item" href="#/vocab/g/${g.id}"><div class="li-num ${kn === g.words.length ? 'done' : ''}">${kn === g.words.length ? icon('check', 'sm') : g.words.length}</div>
          <div class="grow"><div class="li-title">${esc(g.title)}</div><div class="li-meta">${esc(g.desc)} · ${kn}/${g.words.length}</div></div>${icon('right', 'sm')}</a>`;
      }).join('')}</div>
    </div>`;
    return { html, mount() {
      $('#vSearch').oninput = (e) => {
        const q = e.target.value.trim().toLowerCase();
        $('#vGroups').classList.toggle('hide', !!q);
        if (!q) { $('#vRes').innerHTML = ''; return; }
        const hits = ALL().filter(w => (w.w + ' ' + w.syn.join(' ') + ' ' + w.ru).toLowerCase().includes(q)).slice(0, 30);
        $('#vRes').innerHTML = hits.length ? `<div class="phrases">${hits.map(row).join('')}</div>` : '<p class="muted">Ничего не найдено.</p>';
        bindSay();
      };
    } };
  }
  function row(w) {
    return `<div class="phrase"><div><span class="p-en">${esc(w.w)}</span> <button class="say-btn" data-say="${esc(w.w)}" aria-label="Произнести">${icon('headphones', 'sm')}</button>
      ${w.syn.length ? `<div class="small" style="margin-top:2px">= ${w.syn.map(esc).join(', ')}</div>` : ''}</div>
      <div class="p-ru">${esc(w.ru)}${w.ex ? `<div class="small" style="color:var(--text);margin-top:4px"><i>${esc(w.ex)}</i></div>` : ''}${known(w) ? ' <span class="pill ok" style="height:22px">знаю</span>' : ''}</div></div>`;
  }
  function bindSay() { $$('[data-say]').forEach(b => b.onclick = (e) => { e.preventDefault(); say(b.dataset.say); }); }

  function groupView(id) {
    const g = G().find(x => x.id === id); if (!g) return { html: '<div class="container empty">Не найдено.</div>' };
    const html = `
    <div class="container">
      <a class="row small muted" href="#/vocab" style="gap:6px;margin-bottom:18px">${icon('left', 'sm')} Словарь</a>
      <div class="page-head" style="margin-bottom:20px"><h1 style="font-size:1.8rem">${esc(g.title)}</h1><p class="lead">${esc(g.desc)}</p>
        <div class="row wrap" style="margin-top:18px"><a class="btn" href="#/vocab/cards/${g.id}">${icon('layers', 'sm')} Карточки</a><a class="btn ghost" href="#/vocab/quiz/${g.id}">Тест</a></div></div>
      <div class="phrases">${g.words.map(row).join('')}</div>
    </div>`;
    return { html, mount: bindSay };
  }

  function cards(scope) {
    let pool = scope === 'all' ? ALL() : (G().find(g => g.id === scope) || { words: [] }).words.map(w => Object.assign({ group: scope }, w));
    const due = pool.filter(isDue);
    let deck = shuffle(due.filter(w => state(w))).concat(shuffle(due.filter(w => !state(w)))).slice(0, 20);
    let i = 0, shown = false, ok = 0;
    const back = scope === 'all' ? '#/vocab' : '#/vocab/g/' + scope;
    const html = `<div class="container"><a class="row small muted" href="${back}" style="gap:6px;margin-bottom:18px">${icon('left', 'sm')} Назад</a><div id="vc"></div></div>`;
    function render() {
      const box = $('#vc');
      if (!deck.length) { box.innerHTML = `<div class="empty"><h2>На сегодня всё</h2><p>Все слова в этой группе повторены. Возвращайтесь завтра.</p><a class="btn" href="#/vocab/quiz/${scope === 'all' ? 'verbs' : scope}">Пройти тест</a></div>`; return; }
      if (i >= deck.length) { box.innerHTML = `<div class="empty"><div style="width:72px;height:72px;border-radius:99px;background:var(--lime);display:grid;place-items:center;margin:0 auto 20px">${icon('check', 'lg')}</div><h2>Готово</h2><p>Помню: ${ok} из ${deck.length}</p><a class="btn" href="${back}">К словам</a></div>`; return; }
      const w = deck[i]; const spell = w.group === 'spelling';
      box.innerHTML = `
        <div class="row between small muted" style="margin-bottom:10px"><span>${i + 1} / ${deck.length}</span><span>${esc((G().find(g => g.id === w.group) || {}).title || '')}</span></div>
        <div class="progress" style="margin-bottom:22px"><i style="width:${i / deck.length * 100}%"></i></div>
        <div class="flash">
          ${spell ? `<div class="muted">Послушайте и напишите слово</div><div class="flash-word">${esc(w.ru)}</div>
            <button class="btn ghost" id="vSay">${icon('headphones', 'sm')} Послушать</button>
            <input class="input" id="vType" placeholder="Напишите по-английски" autocomplete="off" autocapitalize="off" spellcheck="false" style="margin-top:16px;text-align:center;font-size:1.2rem">`
          : `<div class="muted">Вспомните синонимы и перевод</div><div class="flash-word">${esc(w.w)}</div><button class="btn ghost" id="vSay">${icon('headphones', 'sm')} Произнести</button>`}
          <div id="vBack" class="${shown ? '' : 'hide'}" style="margin-top:22px">
            ${spell ? `<div class="flash-word" style="font-size:1.6rem">${esc(w.w)}</div><div id="vSpellRes"></div>` : `
            ${w.syn.length ? `<div class="flash-syn">${w.syn.map(esc).join(' · ')}</div>` : ''}
            <div class="lead" style="margin-top:8px">${esc(w.ru)}</div>
            ${w.ex ? `<p style="margin-top:12px"><i>${esc(w.ex)}</i></p>` : ''}`}
          </div>
        </div>
        <div class="step-nav">${shown
          ? `<button class="btn ghost" id="vNo">Не помню</button><button class="btn" id="vYes">Помню</button>`
          : `<button class="btn" id="vShow">${spell ? 'Проверить' : 'Показать ответ'}</button>`}</div>`;
      $('#vSay').onclick = () => say(w.w);
      if (spell && !shown) { setTimeout(() => say(w.w), 200); $('#vType').onkeydown = (e) => { if (e.key === 'Enter') $('#vShow').click(); }; }
      const sh = $('#vShow'); if (sh) sh.onclick = () => {
        shown = true; const typed = spell ? $('#vType').value.trim() : '';
        render();
        if (spell) {
          const right = typed.toLowerCase() === w.w.toLowerCase();
          $('#vSpellRes').innerHTML = right ? '<span class="pill ok">Верно</span>' : `<span class="pill" style="background:var(--bad-bg);color:var(--bad)">Вы написали: ${esc(typed || '—')}</span>`;
          if (!right) $('#vYes').classList.add('hide');
        }
      };
      const y = $('#vYes'); if (y) y.onclick = () => grade(w, true);
      const n = $('#vNo'); if (n) n.onclick = () => grade(w, false);
    }
    function grade(w, good) {
      const s = state(w) || { box: 0 };
      const box = good ? Math.min(5, s.box + 1) : 1;
      Store.setWord(w.id, { box, due: Date.now() + (good ? INTERVALS[box] * DAY : 10 * 60000) });
      if (good) ok++;
      i++; shown = false; render(); window.scrollTo(0, 0);
    }
    return { html, mount: render };
  }

  function quiz(scope) {
    const g = G().find(x => x.id === scope) || G()[0];
    const ws = g.words;
    const qs = shuffle(ws).slice(0, 10).map(w => {
      if (w.syn.length && g.id !== 'spelling') {
        const right = w.syn[Math.floor(Math.random() * w.syn.length)];
        const wrong = shuffle(ws.filter(x => x.id !== w.id && x.syn.length).map(x => x.syn[0])).filter(x => !w.syn.includes(x)).slice(0, 3);
        return { q: `Синоним к слову <b>${esc(w.w)}</b>:`, options: shuffle([right, ...wrong]), a: right };
      }
      const wrong = shuffle(ws.filter(x => x.id !== w.id)).slice(0, 3).map(x => x.ru);
      return { q: `Перевод слова <b>${esc(w.w)}</b>:`, options: shuffle([w.ru, ...wrong]), a: w.ru };
    });
    const ans = {};
    const html = `<div class="container"><a class="row small muted" href="#/vocab/g/${g.id}" style="gap:6px;margin-bottom:18px">${icon('left', 'sm')} ${esc(g.title)}</a>
      <div class="page-head" style="margin-bottom:20px"><h1 style="font-size:1.8rem">Тест: ${esc(g.title)}</h1></div><div id="vq"></div></div>`;
    function render() {
      const done = Object.keys(ans).length === qs.length;
      const score = qs.filter((q, i) => ans[i] === q.a).length;
      $('#vq').innerHTML = qs.map((q, i) => `<div class="q"><div class="q-text">${i + 1}. ${q.q}</div><div class="options">${q.options.map(o => {
        let c = ''; if (ans[i] !== undefined) { if (o === q.a) c = 'correct'; else if (o === ans[i]) c = 'wrong'; }
        return `<button class="opt ${c}" data-i="${i}" data-o="${esc(o)}" ${ans[i] !== undefined ? 'disabled' : ''}>${esc(o)}</button>`;
      }).join('')}</div></div>`).join('') +
        (done ? `<div class="card dark" style="text-align:center"><div class="band-big">${score}/${qs.length}</div><div class="row wrap" style="justify-content:center;margin-top:16px"><a class="btn lime" href="#/vocab/cards/${g.id}">Учить карточки</a><button class="btn ghost" id="vAgain">Ещё раз</button></div></div>` : '');
      $$('#vq .opt').forEach(b => b.onclick = () => { const y = window.scrollY; ans[+b.dataset.i] = b.dataset.o; render(); window.scrollTo(0, y); });
      const a = $('#vAgain'); if (a) a.onclick = () => { location.hash = '#/vocab/quiz/' + g.id + '/' + Date.now(); };
    }
    return { html, mount: render };
  }

  VIEWS['vocab'] = (arg, parts) => {
    if (arg === 'g') return groupView(parts[2]);
    if (arg === 'cards') return cards(parts[2] || 'all');
    if (arg === 'quiz') return quiz(parts[2]);
    return hub();
  };
})();
