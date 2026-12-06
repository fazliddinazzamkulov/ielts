/* BandUp — app shell, router and views */
(function () {
  const app = document.getElementById('app');
  window.WRITING_COURSE.skill = 'writing'; window.WRITING_COURSE.title = 'Writing';
  const COURSES = { listening: window.LISTENING_COURSE, reading: window.READING_COURSE, writing: window.WRITING_COURSE, speaking: window.SPEAKING_COURSE };
  const SKILLS = [
    { id: 'listening', title: 'Listening', icon: 'headphones', meta: '4 части · 40 вопросов · ~30 мин' },
    { id: 'reading', title: 'Reading', icon: 'read', meta: '3 текста · 40 вопросов · 60 мин' },
    { id: 'writing', title: 'Writing', icon: 'pen', meta: '2 задания · 60 мин' },
    { id: 'speaking', title: 'Speaking', icon: 'mic', meta: '3 части · 11–14 мин' }
  ];
  const LESSONS = Object.values(COURSES).flatMap(c => c.modules.flatMap(m => m.lessons.map(l => Object.assign({ module: m.id, moduleTitle: m.title, skill: c.skill }, l))));
  const courseHref = (skill) => skill === 'writing' ? '#/writing' : '#/course/' + skill;
  const TASKS = window.WRITING_TASKS;
  const MIN_WORDS = { t1: 150, t2: 250 };
  const MINUTES = { t1: 20, t2: 40 };

  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const fmtDate = (ts) => new Date(ts).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });
  const plural = (n, a, b, c) => { const m10 = n % 10, m100 = n % 100; return m10 === 1 && m100 !== 11 ? a : (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20) ? b : c); };
  const task = (id) => TASKS.find(t => t.id === id);
  let cleanup = [];

  function toast(msg) {
    const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg;
    document.body.appendChild(t); setTimeout(() => t.remove(), 2200);
  }

  /* ---------------- Shell ---------------- */
  function navItem(href, ic, label, active, extra = '') {
    return `<a class="nav-item ${active ? 'active' : ''} ${extra}" href="${href}">${icon(ic)}<span>${label}</span>${extra === 'soon' ? '<span class="tag">скоро</span>' : ''}</a>`;
  }
  function shell(route, content) {
    const r = route[0] || '';
    const is = (...names) => names.includes(r);
    const sk = (id) => (r === 'course' && route[1] === id) || (id === 'writing' && is('writing')) || (r === 'lesson' && (LESSONS.find(l => l.id === route[1]) || {}).skill === id);
    const logo = `<div class="logo"><span class="logo-mark"><svg viewBox="0 0 24 24"><path d="M5 19h3.5v-6H5zM10.25 19h3.5V9h-3.5zM15.5 19H19V5h-3.5z" fill="#D6FF3B"/></svg></span>BandUp</div>`;
    return `
    <div class="shell">
      <aside class="sidebar">
        ${logo}
        ${navItem('#/', 'home', 'Главная', is(''))}
        <div class="nav-label">Курсы</div>
        ${navItem('#/course/listening', 'headphones', 'Listening', sk('listening'))}
        ${navItem('#/course/reading', 'read', 'Reading', sk('reading'))}
        ${navItem('#/writing', 'pen', 'Writing', sk('writing'))}
        ${navItem('#/course/speaking', 'mic', 'Speaking', sk('speaking'))}
        <div class="nav-label">Тренировка</div>
        ${navItem('#/tests', 'clock', 'Тесты', is('tests', 'test-result', 'mock', 'exam', 'exam-result'))}
        ${navItem('#/practice', 'file', 'Практика Writing', is('practice', 'write'))}
        ${navItem('#/speaking', 'mic', 'Симулятор речи', is('speaking', 'speaking-result'))}
        ${navItem('#/vocab', 'layers', 'Словарь', is('vocab'))}
        ${navItem('#/typing', 'bars', 'Клавиатура', is('typing'))}
        ${navItem('#/history', 'history', 'Мои работы', is('history', 'essay'))}
        <div style="flex:1;min-height:12px"></div>
        ${navItem('#/settings', 'sliders', 'Настройки', is('settings'))}
      </aside>
      <header class="topbar">${logo}<a class="icon-btn" href="#/history" aria-label="Мои работы">${icon('history')}</a></header>
      <main class="main">${content}</main>
      <nav class="tabbar">
        <a class="tab ${is('') ? 'active' : ''}" href="#/">${icon('home')}Главная</a>
        <a class="tab ${is('skills', 'writing', 'course', 'lesson') ? 'active' : ''}" href="#/skills">${icon('book')}Курсы</a>
        <a class="tab ${is('vocab') ? 'active' : ''}" href="#/vocab">${icon('layers')}Слова</a>
        <a class="tab ${is('tests', 'test-result', 'mock', 'exam', 'exam-result', 'speaking', 'speaking-result', 'practice', 'write') ? 'active' : ''}" href="#/tests">${icon('clock')}Тесты</a>
        <a class="tab ${is('more', 'settings', 'typing', 'history', 'essay') ? 'active' : ''}" href="#/more">${icon('sliders')}Ещё</a>
      </nav>
    </div>`;
  }

  /* ---------------- Router ---------------- */
  function route() {
    cleanup.forEach(fn => fn()); cleanup = [];
    const parts = (location.hash.replace(/^#\/?/, '').split('?')[0] || '').split('/').filter(Boolean);
    const [name, arg] = parts;
    const views = {
      '': dashboard, writing: () => course('writing'), course: () => course(arg), lesson: () => lessonView(arg), practice, write: () => writeView(arg),
      skills, tests, mock: mockView, more,
      essay: () => essayView(arg), history: historyView, exam: examIntro, 'exam-run': examRun, 'exam-result': () => examResult(arg),
      settings, soon: () => soon(arg)
    };
    const v = views[name || ''] || (window.VIEWS[name] ? () => window.VIEWS[name](arg, parts) : dashboard);
    const out = v();
    if (out === null) return; // view rendered itself (exam overlay)
    app.innerHTML = shell(parts, out.html);
    window.scrollTo(0, 0);
    if (out.mount) out.mount();
  }
  window.addEventListener('hashchange', route);

  /* ---------------- Helpers ---------------- */
  const skillLessons = (skill) => skill ? LESSONS.filter(l => l.skill === skill) : LESSONS;
  function nextLesson(skill) { return skillLessons(skill).find(l => !(Store.lesson(l.id) || {}).done) || null; }
  function doneCount(skill) { return skillLessons(skill).filter(l => (Store.lesson(l.id) || {}).done).length; }
  function daysLeft() {
    const d = new Date(Store.settings().examDate + 'T09:00:00');
    return Math.max(0, Math.ceil((d - new Date()) / 86400000));
  }
  function essayTitle(e) {
    const t = task(e.taskId);
    return t ? t.title : (e.type === 't1' ? 'Своё задание · Task 1' : 'Своё задание · Task 2');
  }
  function bandOf(e) { return e.result && typeof e.result.overall === 'number' ? e.result.overall : null; }
  function essayRow(e) {
    const b = bandOf(e);
    return `<a class="list-item" href="#/essay/${e.id}">
      <div class="li-num ${b ? 'done' : ''}">${b ? b.toFixed(1).replace('.0', '') : icon('file', 'sm')}</div>
      <div class="grow"><div class="li-title">${esc(essayTitle(e))}</div>
      <div class="li-meta">${e.type === 't1' ? 'Task 1' : 'Task 2'} · ${e.words} слов · ${fmtDate(e.date)}${e.mode === 'exam' ? ' · экзамен' : ''}</div></div>
      ${icon('right', 'sm')}</a>`;
  }

  /* ---------------- Dashboard ---------------- */
  function lastBand(kind) {
    const st = Store.get();
    if (kind === 'listening' || kind === 'reading') { const t = st.tests.find(x => x.kind === kind && x.band !== null); return t ? t.band : null; }
    if (kind === 'writing') { const e = st.essays.filter(bandOf).slice(0, 3).map(bandOf); return e.length ? Math.round(e.reduce((a, b) => a + b, 0) / e.length * 2) / 2 : null; }
    if (kind === 'speaking') { const x = st.speaking.find(s => s.result); return x ? x.result.overall : null; }
    return null;
  }
  function dashboard() {
    const s = Store.settings();
    const nl = nextLesson(), done = doneCount(), total = LESSONS.length;
    const known = window.VOCAB.groups.reduce((a, g) => a + g.words.filter(w => (Store.word(w.id) || {}).box >= 4).length, 0);
    const today = new Date().toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' });
    const dl = daysLeft(), streak = Store.streak();
    const html = `
    <div class="container">
      <div class="page-head">
        <div class="eyebrow">${esc(today)}</div>
        <h1>${s.name ? 'Привет, ' + esc(s.name) : 'Подготовка к <span class="mark">IELTS</span>'}</h1>
      </div>
      <div class="card dark">
        <div class="row between wrap" style="align-items:flex-end">
          <div><div class="hero-count">${dl}<small>${plural(dl, 'день', 'дня', 'дней')} до экзамена</small></div></div>
          <div class="pill lime">Цель: ${s.target}</div>
        </div>
        <div style="margin-top:22px" class="row between small"><span class="muted">Все курсы</span><span>${done} / ${total} уроков</span></div>
        <div class="progress lime" style="margin-top:8px"><i style="width:${(done / total) * 100}%"></i></div>
      </div>
      ${nl ? `
      <a class="card link white" href="#/lesson/${nl.id}" style="margin-top:12px">
        <div class="row between">
          <div class="grow"><div class="eyebrow" style="margin-bottom:6px">Следующий урок · ${esc(COURSES[nl.skill].title)}</div>
          <h3>${esc(nl.title)}</h3><div class="muted small" style="margin-top:4px">${nl.minutes} мин</div></div>
          <span class="btn sm">${done ? 'Продолжить' : 'Начать'}</span>
        </div>
      </a>` : ''}
      <div class="grid-3" style="margin-top:12px">
        <div class="card stat"><div class="num">${streak}</div><div class="lbl">${plural(streak, 'день', 'дня', 'дней')} подряд</div></div>
        <div class="card stat"><div class="num">${known}</div><div class="lbl">слов выучено</div></div>
        <div class="card stat"><div class="num">${Store.get().essays.length + Store.get().tests.length}</div><div class="lbl">работ и тестов</div></div>
      </div>
      <div class="section">
        <h2>Курсы</h2>
        <div class="grid-2">${SKILLS.map(sk => {
          const d = doneCount(sk.id), t = skillLessons(sk.id).length, b = lastBand(sk.id);
          return `<a class="card link" href="${courseHref(sk.id)}">
            <div class="row between">${icon(sk.icon)}${b !== null ? `<span class="pill dark">Band ${b}</span>` : ''}</div>
            <h3 style="margin-top:14px">${sk.title}</h3><div class="muted small" style="margin:2px 0 12px">${sk.meta}</div>
            <div class="row" style="gap:10px"><div class="progress grow"><i style="width:${d / t * 100}%"></i></div><span class="small muted">${d}/${t}</span></div></a>`;
        }).join('')}</div>
      </div>
      <div class="section">
        <h2>Тренировка</h2>
        <div class="list">
          <a class="list-item" href="#/mock">${icon('flag')}<div class="grow"><div class="li-title">Полный пробный тест</div><div class="li-meta">Listening, Reading, Writing, Speaking — общий балл</div></div>${icon('right', 'sm')}</a>
          <a class="list-item" href="#/vocab">${icon('layers')}<div class="grow"><div class="li-title">Словарь и синонимы</div><div class="li-meta">Карточки на каждый день</div></div>${icon('right', 'sm')}</a>
          <a class="list-item" href="#/typing">${icon('bars')}<div class="grow"><div class="li-title">Клавиатура</div><div class="li-meta">Скорость печати для Writing</div></div>${icon('right', 'sm')}</a>
        </div>
      </div>
    </div>`;
    return { html };
  }

  /* ---------------- Skills / Tests / More / Mock ---------------- */
  function skills() {
    const html = `<div class="container"><div class="page-head"><h1>Курсы</h1><p class="lead">Уроки по шагам для каждой части экзамена.</p></div>
      <div class="list">${SKILLS.map(sk => { const d = doneCount(sk.id), t = skillLessons(sk.id).length;
        return `<a class="list-item" href="${courseHref(sk.id)}"><div class="li-num ${d === t ? 'done' : ''}">${icon(sk.icon, 'sm')}</div><div class="grow"><div class="li-title">${sk.title}</div><div class="li-meta">${d} из ${t} уроков · ${sk.meta}</div></div>${icon('right', 'sm')}</a>`; }).join('')}</div></div>`;
    return { html };
  }
  function more() {
    const html = `<div class="container"><div class="page-head"><h1>Ещё</h1></div><div class="list">
      <a class="list-item" href="#/typing">${icon('bars')}<div class="grow"><div class="li-title">Клавиатура</div></div>${icon('right', 'sm')}</a>
      <a class="list-item" href="#/practice">${icon('file')}<div class="grow"><div class="li-title">Практика Writing</div></div>${icon('right', 'sm')}</a>
      <a class="list-item" href="#/history">${icon('history')}<div class="grow"><div class="li-title">Мои работы Writing</div></div>${icon('right', 'sm')}</a>
      <a class="list-item" href="#/settings">${icon('sliders')}<div class="grow"><div class="li-title">Настройки</div></div>${icon('right', 'sm')}</a></div></div>`;
    return { html };
  }
  function tests() {
    const st = Store.get();
    const R = window.READING_TESTS[0], L = window.LISTENING_TESTS[0];
    const res = st.tests.slice(0, 8);
    const html = `
    <div class="container">
      <div class="page-head"><div class="eyebrow">Экзаменационный интерфейс</div><h1>Тесты</h1>
        <p class="lead">Полные тесты с таймером в формате компьютерного экзамена или практика по частям.</p></div>
      <a class="card link dark" href="#/mock"><div class="row between"><div class="grow"><h3>Полный пробный тест</h3><div class="muted small" style="margin-top:4px">Listening → Reading → Writing → Speaking, общий балл</div></div>${icon('right')}</div></a>
      <div class="section"><h2>Listening</h2><div class="list">
        <a class="list-item" href="#/test/${L.id}/exam"><div class="li-num next">${icon('clock', 'sm')}</div><div class="grow"><div class="li-title">${esc(L.title)} — полный</div><div class="li-meta">4 части · 40 вопросов · запись один раз</div></div>${icon('right', 'sm')}</a>
        ${L.parts.map((p, i) => `<a class="list-item" href="#/test/${L.id}/practice/${i}"><div class="li-num">${i + 1}</div><div class="grow"><div class="li-title">Практика: ${esc(p.title)}</div><div class="li-meta">можно повторять запись</div></div>${icon('right', 'sm')}</a>`).join('')}
      </div></div>
      <div class="section"><h2>Reading</h2><div class="list">
        <a class="list-item" href="#/test/${R.id}/exam"><div class="li-num next">${icon('clock', 'sm')}</div><div class="grow"><div class="li-title">${esc(R.title)} — полный</div><div class="li-meta">3 текста · 40 вопросов · 60 минут</div></div>${icon('right', 'sm')}</a>
        ${R.parts.map((p, i) => `<a class="list-item" href="#/test/${R.id}/practice/${i}"><div class="li-num">${i + 1}</div><div class="grow"><div class="li-title">Практика: ${esc(p.passage.title)}</div><div class="li-meta">${esc(p.title)} · без ограничения времени</div></div>${icon('right', 'sm')}</a>`).join('')}
      </div></div>
      <div class="section"><h2>Writing и Speaking</h2><div class="list">
        <a class="list-item" href="#/exam">${icon('pen')}<div class="grow"><div class="li-title">Пробный экзамен Writing</div><div class="li-meta">Task 1 + Task 2 · 60 минут</div></div>${icon('right', 'sm')}</a>
        <a class="list-item" href="#/speaking">${icon('mic')}<div class="grow"><div class="li-title">Симулятор Speaking</div><div class="li-meta">Экзаменатор голосом, проверка ИИ</div></div>${icon('right', 'sm')}</a>
      </div></div>
      ${res.length ? `<div class="section"><h2>Последние результаты</h2><div class="list">${res.map(t => {
        const T = window.CD.findTest(t.testId);
        return `<a class="list-item" href="#/test-result/${t.id}"><div class="li-num done">${t.band !== null ? t.band : t.score}</div><div class="grow"><div class="li-title">${esc(T ? T.title : t.testId)}${t.parts.length === 1 && T ? ' · ' + esc(T.parts[t.parts[0]].title) : ''}</div>
          <div class="li-meta">${t.score}/${t.total} · ${fmtDate(t.date)} · ${t.mode === 'exam' ? 'экзамен' : 'практика'}</div></div>${icon('right', 'sm')}</a>`;
      }).join('')}</div></div>` : ''}
    </div>`;
    return { html };
  }
  function mockView() {
    const st = Store.get();
    const html = `<div class="container"><div class="page-head"><div class="eyebrow">Около 3 часов</div><h1>Полный пробный тест</h1>
      <p class="lead">Проходите части по порядку, как на экзамене. Можно сделать перерыв между частями.</p></div><div id="mockBox"></div></div>`;
    function render() {
      m = Store.get().mocks[0];
      const box = $('#mockBox');
      if (!m) {
        box.innerHTML = `<button class="btn" id="mkNew">Начать новый тест ${icon('right', 'sm')}</button>`;
        $('#mkNew').onclick = () => { Store.newMock(); render(); }; return;
      }
      const tL = m.L && Store.test(m.L), tR = m.R && Store.test(m.R);
      const wEs = m.W ? Store.get().essays.filter(e => e.examId === m.W) : [];
      const w1 = wEs.find(e => e.type === 't1'), w2 = wEs.find(e => e.type === 't2');
      const bW = w1 && w2 && bandOf(w1) !== null && bandOf(w2) !== null ? AI.writingOverall(bandOf(w1), bandOf(w2)) : null;
      const sp = m.S && Store.speakingRec(m.S); const bS = sp && sp.result ? sp.result.overall : null;
      const bands = [tL && tL.band, tR && tR.band, bW, bS];
      const all = bands.every(b => typeof b === 'number');
      const overall = all ? Math.round(bands.reduce((a, b) => a + b, 0) / 4 * 2) / 2 : null;
      const step = (k, title, meta, href, doneHref, band, doneTxt) => `<div class="list-item">
        <div class="li-num ${band !== null && band !== undefined ? 'done' : ''}">${band !== null && band !== undefined ? band : k}</div>
        <div class="grow"><div class="li-title">${title}</div><div class="li-meta">${meta}</div></div>
        ${doneHref ? `<a class="btn sm ghost" href="${doneHref}">${doneTxt || 'Результат'}</a>` : `<a class="btn sm" href="${href}">Начать</a>`}</div>`;
      box.innerHTML = `
        ${overall !== null ? `<div class="card dark" style="margin-bottom:16px"><div class="muted small">Overall band (примерно)</div><div class="band-big">${overall.toFixed(1)}</div>
          <p class="muted small" style="margin:10px 0 0">L ${bands[0]} · R ${bands[1]} · W ${bands[2]} · S ${bands[3]}</p></div>` : ''}
        <div class="card white"><div class="list">
          ${step(1, 'Listening', '~30 минут · запись один раз', `#/test/listening-1/exam?mock=${m.id}`, tL ? '#/test-result/' + tL.id : null, tL ? tL.band : null)}
          ${step(2, 'Reading', '60 минут · 3 текста', `#/test/reading-1/exam?mock=${m.id}`, tR ? '#/test-result/' + tR.id : null, tR ? tR.band : null)}
          ${step(3, 'Writing', '60 минут · Task 1 + Task 2', `#/exam?mock=${m.id}`, m.W ? '#/exam-result/' + m.W : null, bW, bW === null && m.W ? 'Проверить' : 'Результат')}
          ${step(4, 'Speaking', '11–14 минут · микрофон', `#/speaking/full?mock=${m.id}`, sp ? '#/speaking-result/' + sp.id : null, bS)}
        </div></div>
        <p class="hint" style="margin-top:14px">Баллы Listening и Reading считаются по примерной шкале, Writing и Speaking оценивает ИИ.</p>
        ${all ? `<button class="btn ghost" id="mkAgain" style="margin-top:12px">Новый пробный тест</button>` : ''}`;
      const a = $('#mkAgain'); if (a) a.onclick = () => { Store.newMock(); render(); };
    }
    return { html, mount: render };
  }

  /* ---------------- Course ---------------- */
  function course(skill) {
    const COURSE = COURSES[skill] || COURSES.writing; skill = COURSE.skill;
    const SL = skillLessons(skill);
    const nl = nextLesson(skill); const done = doneCount(skill);
    const extra = {
      writing: `<a class="btn" href="#/practice">Практика Writing</a><a class="btn ghost" href="#/exam">Пробный экзамен</a>`,
      reading: `<a class="btn" href="#/test/reading-1/exam">Полный тест Reading</a><a class="btn ghost" href="#/tests">Практика по текстам</a>`,
      listening: `<a class="btn" href="#/test/listening-1/exam">Полный тест Listening</a><a class="btn ghost" href="#/tests">Практика по частям</a>`,
      speaking: `<a class="btn" href="#/speaking">Симулятор Speaking</a>`
    }[skill];
    let n = 0;
    const html = `
    <div class="container">
      <div class="page-head">
        <div class="eyebrow">Курс</div>
        <h1>${esc(COURSE.title)}</h1>
        <p class="lead">${esc(COURSE.intro)}</p>
        <div class="row" style="margin-top:20px; gap:16px">
          <div class="progress grow"><i style="width:${(done / SL.length) * 100}%"></i></div>
          <span class="small muted">${done} из ${SL.length}</span>
        </div>
        <div class="row wrap" style="margin-top:20px">${extra}</div>
      </div>
      ${COURSE.modules.map(m => `
        <div class="section">
          <div class="eyebrow" style="margin-bottom:4px">${esc(m.label)}</div>
          <h2 style="margin-bottom:6px">${esc(m.title)}</h2>
          <p class="muted">${esc(m.desc)}</p>
          <div class="list">
            ${m.lessons.map(l => {
              n++; const st = Store.lesson(l.id) || {}; const isNext = nl && nl.id === l.id;
              return `<a class="list-item" href="#/lesson/${l.id}">
                <div class="li-num ${st.done ? 'done' : isNext ? 'next' : ''}">${st.done ? icon('check', 'sm') : n}</div>
                <div class="grow"><div class="li-title">${esc(l.title)}</div>
                <div class="li-meta">${l.minutes} мин${st.done && st.total ? ` · ${st.score}/${st.total}` : ''}${isNext ? ' · следующий' : ''}</div></div>
                ${icon('right', 'sm')}</a>`;
            }).join('')}
          </div>
        </div>`).join('')}
    </div>`;
    return { html };
  }

  /* ---------------- Lesson (step by step) ---------------- */
  function lessonView(id) {
    const L = LESSONS.find(l => l.id === id);
    if (!L) return { html: `<div class="container empty">Урок не найден.</div>` };
    const SL = skillLessons(L.skill);
    const idx = SL.indexOf(L);
    const S = { step: 0, quiz: {}, order: {}, write: {}, dict: {} };
    const total = L.steps.length;

    const html = `
    <div class="container">
      <div class="lesson-top">
        <div class="row between" style="margin-bottom:12px">
          <a class="row small muted" href="${courseHref(L.skill)}" style="gap:6px">${icon('left', 'sm')} ${esc(COURSES[L.skill].title)}</a>
          <span class="small muted" id="stepCount"></span>
        </div>
        <div class="progress"><i id="stepBar"></i></div>
      </div>
      <div id="stepBox"></div>
    </div>`;

    function render() {
      $('#stepCount').textContent = S.step < total ? `Шаг ${S.step + 1} из ${total}` : 'Готово';
      $('#stepBar').style.width = (Math.min(S.step, total) / total * 100) + '%';
      const box = $('#stepBox');
      if (S.step >= total) { box.innerHTML = finish(); bindFinish(); window.scrollTo(0, 0); return; }
      const st = L.steps[S.step];
      box.innerHTML = `<div class="step-card">
        ${S.step === 0 ? `<div class="eyebrow">Урок ${idx + 1} · ${L.minutes} мин</div><h1 style="font-size:1.9rem;margin-bottom:28px">${esc(L.title)}</h1>` : ''}
        ${st.title ? `<div class="step-title">${esc(st.title)}</div>` : ''}
        ${renderStep(st, S.step)}
      </div>
      <div class="step-nav">
        ${S.step > 0 ? `<button class="btn ghost" id="prev">${icon('left', 'sm')} Назад</button>` : ''}
        <button class="btn" id="next">${S.step === total - 1 ? 'Завершить' : 'Далее'} ${icon('right', 'sm')}</button>
      </div>`;
      bindStep(st, S.step);
      $('#next').onclick = () => { S.step++; render(); window.scrollTo(0, 0); };
      const p = $('#prev'); if (p) p.onclick = () => { S.step--; render(); window.scrollTo(0, 0); };
    }

    function renderStep(st, si) {
      switch (st.type) {
        case 'text': return `<div class="prose">${st.body}</div>`;
        case 'phrases': return `${st.intro ? `<p class="prose">${st.intro}</p>` : ''}<div class="phrases">${st.items.map(it => it.group
          ? `<div class="phrase-group">${esc(it.group)}</div>`
          : `<div class="phrase"><div class="p-en">${esc(it.en)}</div><div class="p-ru">${esc(it.ru)}</div></div>`).join('')}</div>`;
        case 'quiz': return `${st.intro ? `<p class="prose">${st.intro}</p>` : ''}${st.questions.map((q, qi) => {
          const ans = S.quiz[si + ':' + qi];
          return `<div class="q" data-q="${qi}">
            <div class="q-text">${qi + 1}. ${q.q.replace(/___/g, '<span class="blank"></span>')}</div>
            <div class="options">${q.options.map((o, oi) => {
              let cls = ''; if (ans !== undefined) { if (oi === q.a) cls = 'correct'; else if (oi === ans) cls = 'wrong'; }
              return `<button class="opt ${cls}" data-o="${oi}" ${ans !== undefined ? 'disabled' : ''}>${esc(o)}</button>`;
            }).join('')}</div>
            ${ans !== undefined && q.why ? `<div class="why">${q.why}</div>` : ''}
          </div>`;
        }).join('')}`;
        case 'order': {
          const o = S.order[si] || (S.order[si] = { shuffled: shuffle(st.items.map((_, i) => i)), picked: [], checked: false });
          return `<p class="prose">${st.instruction}</p>
            <div class="order-list">${o.shuffled.map(i => {
              const pos = o.picked.indexOf(i);
              let cls = pos >= 0 ? 'picked' : '';
              if (o.checked) cls = (pos === i) ? 'correct' : 'wrong';
              return `<button class="order-item ${cls}" data-i="${i}" ${o.checked ? 'disabled' : ''}><span class="n">${pos >= 0 ? pos + 1 : ''}</span><span>${esc(st.items[i])}</span></button>`;
            }).join('')}</div>
            <div class="row" style="margin-top:14px">
              ${o.checked ? `<span class="pill ${o.picked.every((v, k) => v === k) ? 'ok' : ''}">${o.picked.every((v, k) => v === k) ? 'Верно' : 'Есть ошибки — правильный порядок ниже'}</span>
                <button class="btn sm ghost" id="orderReset">Ещё раз</button>`
              : `<button class="btn sm" id="orderCheck" ${o.picked.length < st.items.length ? 'disabled' : ''}>Проверить</button>
                 <button class="btn sm ghost" id="orderReset">Сбросить</button>`}
            </div>
            ${o.checked && !o.picked.every((v, k) => v === k) ? `<div class="box" style="margin-top:14px"><h4>Правильный порядок</h4><ol style="margin:0;padding-left:1.2em">${st.items.map(t => `<li>${esc(t)}</li>`).join('')}</ol></div>` : ''}`;
        }
        case 'write': {
          const w = S.write[si] || (S.write[si] = { text: '', shown: false });
          return `<div class="prose">${st.prompt}</div>
            <textarea class="textarea" id="miniWrite" spellcheck="false" placeholder="Напишите здесь по-английски…">${esc(w.text)}</textarea>
            <div class="row between" style="margin:10px 0 0"><span class="small muted" id="miniWc">${AI.countWords(w.text)} слов</span>
            <button class="btn sm ${w.shown ? 'ghost' : ''}" id="showModel">${w.shown ? 'Скрыть образец' : 'Показать образец'}</button></div>
            ${w.shown ? `<div style="margin-top:16px"><div class="eyebrow">Образец</div><div class="model">${st.model}</div>${st.note ? `<p class="muted small" style="margin-top:10px">${st.note}</p>` : ''}</div>` : ''}`;
        }
        case 'dictation': {
          const d = S.dict[si] || (S.dict[si] = { vals: {}, checked: false });
          return `${st.intro ? `<p class="prose">${st.intro}</p>` : ''}${st.items.map((it, k) => {
            const v = d.vals[k] || ''; const ok = d.checked && it.a.some(a => a.toLowerCase().replace(/\s+/g, ' ') === v.trim().toLowerCase().replace(/\s+/g, ' '));
            return `<div class="q"><div class="row" style="gap:10px;margin-bottom:8px"><button class="btn sm ghost" data-say="${k}">${icon('headphones', 'sm')} ${k + 1}</button><span class="small muted">${esc(it.hint || '')}</span></div>
              <input class="input" data-dict="${k}" value="${esc(v)}" autocomplete="off" autocapitalize="off" spellcheck="false" ${d.checked ? 'disabled' : ''} style="${d.checked ? (ok ? 'border-color:var(--ok);background:var(--ok-bg)' : 'border-color:var(--bad);background:var(--bad-bg)') : ''}">
              ${d.checked && !ok ? `<div class="why">Правильно: <b>${esc(it.a[0])}</b></div>` : ''}</div>`;
          }).join('')}<button class="btn sm" id="dictCheck" ${d.checked ? 'disabled' : ''}>Проверить</button>`;
        }
        case 'practice': {
          if (st.link) return `<div class="prose">${st.body || ''}</div><a class="card link white" href="${st.link}"><div class="row between"><div class="li-title grow">${esc(st.label)}</div>${icon('right')}</div></a>`;
          const t = task(st.taskId);
          return `<div class="prose">${st.body || ''}</div>
            <a class="card link white" href="#/write/${t.id}">
              <div class="row between"><div class="grow"><div class="eyebrow" style="margin-bottom:4px">${t.type === 't1' ? 'Task 1 · ' + esc(t.kindRu) : 'Task 2 · ' + esc(QTYPES[t.qtype])}</div>
              <div class="li-title">${esc(t.prompt)}</div></div>${icon('right')}</div>
            </a>
            <p class="muted small" style="margin-top:12px">Задание откроется отдельно. Урок можно завершить сейчас и вернуться к практике позже.</p>`;
        }
      }
      return '';
    }

    function bindStep(st, si) {
      if (st.type === 'quiz') {
        $$('.q').forEach(qel => {
          const qi = +qel.dataset.q;
          $$('.opt', qel).forEach(b => b.onclick = () => { S.quiz[si + ':' + qi] = +b.dataset.o; rerenderKeepScroll(); });
        });
      }
      if (st.type === 'order') {
        const o = S.order[si];
        $$('.order-item').forEach(b => b.onclick = () => {
          const i = +b.dataset.i; const p = o.picked.indexOf(i);
          if (p >= 0) o.picked.splice(p, 1); else o.picked.push(i);
          rerenderKeepScroll();
        });
        const c = $('#orderCheck'); if (c) c.onclick = () => { o.checked = true; rerenderKeepScroll(); };
        const r = $('#orderReset'); if (r) r.onclick = () => { o.picked = []; o.checked = false; rerenderKeepScroll(); };
      }
      if (st.type === 'dictation') {
        const d = S.dict[si];
        $$('[data-say]').forEach(b => b.onclick = () => TTS.say(st.items[+b.dataset.say].say, 'N'));
        $$('[data-dict]').forEach(inp => inp.oninput = () => { d.vals[+inp.dataset.dict] = inp.value; });
        const c = $('#dictCheck'); if (c) c.onclick = () => { d.checked = true; rerenderKeepScroll(); };
      }
      if (st.type === 'write') {
        const w = S.write[si]; const ta = $('#miniWrite');
        ta.oninput = () => { w.text = ta.value; $('#miniWc').textContent = AI.countWords(ta.value) + ' слов'; };
        $('#showModel').onclick = () => { w.shown = !w.shown; rerenderKeepScroll(); };
      }
    }

    function rerenderKeepScroll() { const y = window.scrollY; render(); window.scrollTo(0, y); }

    function score() {
      let ok = 0, all = 0;
      L.steps.forEach((st, si) => {
        if (st.type === 'quiz') st.questions.forEach((q, qi) => { all++; if (S.quiz[si + ':' + qi] === q.a) ok++; });
        if (st.type === 'order') { all++; const o = S.order[si]; if (o && o.checked && o.picked.every((v, k) => v === k)) ok++; }
        if (st.type === 'dictation') st.items.forEach((it, k) => { all++; const d = S.dict[si]; const v = d && d.checked ? (d.vals[k] || '').trim().toLowerCase().replace(/\s+/g, ' ') : null; if (v && it.a.some(a => a.toLowerCase() === v)) ok++; });
      });
      return { ok, all };
    }

    function finish() {
      const sc = score();
      Store.completeLesson(L.id, sc.ok, sc.all);
      const nx = SL[idx + 1];
      const pct = sc.all ? Math.round(sc.ok / sc.all * 100) : 100;
      return `<div class="step-card" style="text-align:center;padding-top:40px">
        <div style="width:72px;height:72px;border-radius:99px;background:var(--lime);display:grid;place-items:center;margin:0 auto 24px">${icon('check', 'lg')}</div>
        <h1 style="font-size:2rem">Урок пройден</h1>
        ${sc.all ? `<p class="lead">Упражнения: ${sc.ok} из ${sc.all} (${pct}%)</p>` : ''}
        ${sc.all && pct < 70 ? `<p class="muted">Советую пройти урок ещё раз завтра — повторение закрепит материал.</p>` : ''}
      </div>
      <div class="step-nav">
        <button class="btn ghost" id="again">Ещё раз</button>
        ${nx ? `<a class="btn" href="#/lesson/${nx.id}">Следующий урок ${icon('right', 'sm')}</a>` : `<a class="btn" href="${L.skill === 'writing' ? '#/practice' : L.skill === 'speaking' ? '#/speaking' : '#/tests'}">К практике ${icon('right', 'sm')}</a>`}
      </div>`;
    }
    function bindFinish() { $('#again').onclick = () => { S.step = 0; S.quiz = {}; S.order = {}; S.write = {}; S.dict = {}; render(); }; }

    return { html, mount: render };
  }

  function shuffle(a) {
    const r = a.slice();
    for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
    if (r.every((v, k) => v === k) && r.length > 1) [r[0], r[1]] = [r[1], r[0]];
    return r;
  }

  /* ---------------- Practice hub ---------------- */
  function practice() {
    const essays = Store.get().essays;
    const best = (id) => { const b = essays.filter(e => e.taskId === id).map(bandOf).filter(x => x !== null); return b.length ? Math.max(...b) : null; };
    const card = (t) => {
      const b = best(t.id), draft = Store.draft(t.id);
      return `<a class="list-item" href="#/write/${t.id}">
        <div class="li-num ${b !== null ? 'done' : ''}">${b !== null ? String(b).replace('.0', '') : icon(t.type === 't1' ? 'chart' : 'pen', 'sm')}</div>
        <div class="grow"><div class="li-title">${esc(t.title)}</div>
        <div class="li-meta">${t.type === 't1' ? esc(t.kindRu) : esc(QTYPES[t.qtype])}${draft ? ' · есть черновик' : ''}</div></div>
        ${icon('right', 'sm')}</a>`;
    };
    const html = `
    <div class="container">
      <div class="page-head">
        <div class="eyebrow">Writing</div>
        <h1>Практика</h1>
        <p class="lead">Пишите по заданию — ИИ проверит по четырём критериям экзамена и покажет ошибки.</p>
      </div>
      <a class="card link dark" href="#/write/custom">
        <div class="row between"><div class="grow"><h3>Своё задание</h3><div class="muted small" style="margin-top:4px">Вставьте вопрос из книги Cambridge или другого источника. Для Task 1 можно приложить фото графика.</div></div>${icon('right')}</div>
      </a>
      <div class="section"><h2>Task 1 · отчёт по графику</h2><div class="list">${TASKS.filter(t => t.type === 't1').map(card).join('')}</div></div>
      <div class="section"><h2>Task 2 · эссе</h2><div class="list">${TASKS.filter(t => t.type === 't2').map(card).join('')}</div></div>
    </div>`;
    return { html };
  }

  /* ---------------- Writing editor ---------------- */
  function promptBlock(t, examStyle) {
    const isT1 = t.type === 't1';
    return `<div class="prompt-box">
      <div class="instr">You should spend about ${MINUTES[t.type]} minutes on this task.</div>
      <div class="ptext">${esc(t.prompt)}</div>
      <div class="instr" style="margin:12px 0 0">${isT1 ? TASK1_INSTRUCTION : TASK2_INSTRUCTION}</div>
      ${isT1 && t.kind ? `<div class="chart-wrap">${Charts.render(t)}</div>${examStyle ? '' : '<div class="hint" style="margin-top:8px">Данные учебные — придуманы для практики.</div>'}` : ''}
    </div>`;
  }

  function writeView(id) {
    const custom = id === 'custom';
    const t = custom ? null : task(id);
    if (!custom && !t) return { html: `<div class="container empty">Задание не найдено.</div>` };
    const draftKey = custom ? 'custom' : t.id;
    const C = { type: 't2', prompt: '', image: null };
    if (custom) { try { Object.assign(C, JSON.parse(localStorage.getItem('bandup.custom') || '{}')); } catch (e) {} }
    const type = () => custom ? C.type : t.type;

    const html = `
    <div class="container">
      <a class="row small muted" href="#/practice" style="gap:6px;margin-bottom:18px">${icon('left', 'sm')} Практика</a>
      <div class="page-head" style="margin-bottom:22px">
        <div class="eyebrow">${custom ? 'Своё задание' : (t.type === 't1' ? 'Task 1 · ' + esc(t.kindRu) : 'Task 2 · ' + esc(QTYPES[t.qtype]))}</div>
        <h1 style="font-size:1.8rem">${custom ? 'Проверка своей работы' : esc(t.title)}</h1>
      </div>

      ${custom ? `
        <div class="field"><label>Тип задания</label>
          <div class="seg" id="typeSeg"><button data-t="t1">Task 1</button><button data-t="t2">Task 2</button></div></div>
        <div class="field"><label for="cPrompt">Текст задания (на английском)</label>
          <textarea class="textarea" id="cPrompt" style="min-height:110px" placeholder="Например: Some people think that…">${esc(C.prompt)}</textarea></div>
        <div class="field" id="imgField"><label>Фото графика (необязательно)</label>
          <label class="upload" for="cImg">${icon('image')}<span id="imgLabel">${C.image ? 'Фото добавлено — нажмите, чтобы заменить' : 'Выбрать изображение'}</span></label>
          <input type="file" id="cImg" accept="image/*" class="hide">
          <span class="hint">ИИ увидит график и проверит, правильно ли вы описали данные.</span></div>`
      : promptBlock(t)}

      <div class="row between wrap" style="margin:26px 0 10px">
        <div class="seg" id="timerSeg"><button data-m="0" class="on">Без таймера</button><button data-m="1">${icon('clock', 'sm')} <span id="tmLabel"></span></button></div>
        <span class="timer hide" id="timer"></span>
      </div>
      <textarea class="editor" id="editor" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="Start writing here…"></textarea>
      <div class="editor-bar">
        <span class="small"><span class="wc" id="wc">0</span> <span class="muted" id="wcMin"></span></span>
        <span class="hint">Проверка орфографии отключена — как на экзамене</span>
      </div>
      <div id="checkArea"></div>
      <div class="row wrap" style="margin-top:14px" id="actions">
        <button class="btn lime" id="checkBtn">${icon('spark', 'sm')} Проверить с ИИ</button>
        <button class="btn ghost" id="saveBtn">Сохранить без проверки</button>
      </div>
    </div>`;

    function mount() {
      const ed = $('#editor');
      ed.value = Store.draft(draftKey);
      let timerStart = null, timerInt = null, startedAt = Date.now();

      const syncType = () => {
        $('#tmLabel').textContent = MINUTES[type()] + ' мин';
        $('#wcMin').textContent = '/ ' + MIN_WORDS[type()] + ' слов минимум';
        if (custom) {
          $$('#typeSeg button').forEach(b => b.classList.toggle('on', b.dataset.t === C.type));
          $('#imgField').classList.toggle('hide', C.type !== 't1');
        }
        updWC();
      };
      const updWC = () => {
        const n = AI.countWords(ed.value); const el = $('#wc');
        el.textContent = n; el.className = 'wc ' + (n === 0 ? '' : n < MIN_WORDS[type()] ? 'low' : 'ok');
      };
      ed.oninput = () => { Store.setDraft(draftKey, ed.value); updWC(); };

      if (custom) {
        const saveC = () => localStorage.setItem('bandup.custom', JSON.stringify(C));
        $$('#typeSeg button').forEach(b => b.onclick = () => { C.type = b.dataset.t; saveC(); syncType(); });
        $('#cPrompt').oninput = (e) => { C.prompt = e.target.value; saveC(); };
        $('#cImg').onchange = (e) => {
          const f = e.target.files[0]; if (!f) return;
          if (f.size > 6 * 1024 * 1024) { toast('Файл больше 6 МБ'); return; }
          const rd = new FileReader();
          rd.onload = () => { const [meta, data] = rd.result.split(','); C.image = { mime: meta.match(/data:(.*);/)[1], data }; try { saveC(); } catch (er) {} $('#imgLabel').textContent = 'Фото добавлено — нажмите, чтобы заменить'; };
          rd.readAsDataURL(f);
        };
      }

      $$('#timerSeg button').forEach(b => b.onclick = () => {
        $$('#timerSeg button').forEach(x => x.classList.remove('on')); b.classList.add('on');
        clearInterval(timerInt); const tm = $('#timer');
        if (b.dataset.m === '1') {
          timerStart = Date.now(); tm.classList.remove('hide');
          const tick = () => {
            const left = MINUTES[type()] * 60 - Math.floor((Date.now() - timerStart) / 1000);
            if (left <= 0) { tm.textContent = 'Время вышло'; tm.style.color = 'var(--bad)'; clearInterval(timerInt); return; }
            tm.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`; tm.style.color = left < 180 ? 'var(--bad)' : '';
          };
          tick(); timerInt = setInterval(tick, 1000);
        } else { timerStart = null; tm.classList.add('hide'); }
      });
      cleanup.push(() => clearInterval(timerInt));

      const buildEssay = () => {
        const text = ed.value.trim();
        if (AI.countWords(text) < 20) { toast('Напишите хотя бы несколько предложений'); return null; }
        if (custom && !C.prompt.trim()) { toast('Вставьте текст задания'); return null; }
        return {
          taskId: custom ? null : t.id, type: type(), prompt: custom ? C.prompt.trim() : t.prompt, text,
          words: AI.countWords(text), minutes: Math.max(1, Math.round((Date.now() - (timerStart || startedAt)) / 60000)), mode: 'practice'
        };
      };

      $('#saveBtn').onclick = () => {
        const e = buildEssay(); if (!e) return;
        const saved = Store.addEssay(e); Store.clearDraft(draftKey); location.hash = '#/essay/' + saved.id;
      };
      $('#checkBtn').onclick = async () => {
        const e = buildEssay(); if (!e) return;
        if (!Store.settings().apiKey) { $('#checkArea').innerHTML = noKeyNotice(); return; }
        pendingImage = custom && C.type === 't1' ? C.image : null;
        const saved = Store.addEssay(e); Store.clearDraft(draftKey);
        location.hash = '#/essay/' + saved.id + '/check';
      };
      syncType();
    }
    return { html, mount };
  }
  let pendingImage = null;

  function noKeyNotice() {
    return `<div class="notice" style="margin-top:14px">${icon('key')}<div>Чтобы ИИ проверял работы, добавьте бесплатный ключ Gemini в <a href="#/settings" style="text-decoration:underline">настройках</a>. Текст уже сохранён как черновик.</div></div>`;
  }

  /* ---------------- Essay result ---------------- */
  function essayView(id) {
    const e = Store.essay(id);
    if (!e) return { html: `<div class="container empty">Работа не найдена.</div>` };
    const autoCheck = location.hash.endsWith('/check');
    const t = task(e.taskId);

    const html = `
    <div class="container">
      <a class="row small muted" href="${e.examId ? '#/exam-result/' + e.examId : '#/history'}" style="gap:6px;margin-bottom:18px">${icon('left', 'sm')} ${e.examId ? 'Результат экзамена' : 'Мои работы'}</a>
      <div class="page-head" style="margin-bottom:22px">
        <div class="eyebrow">${e.type === 't1' ? 'Task 1' : 'Task 2'} · ${fmtDate(e.date)} · ${e.words} слов${e.minutes ? ' · ' + e.minutes + ' мин' : ''}</div>
        <h1 style="font-size:1.8rem">${esc(essayTitle(e))}</h1>
      </div>
      <div id="resBox"></div>
      <div class="section">
        <details class="fold"><summary>Задание ${icon('down', 'sm')}</summary><div>${t ? promptBlock(t) : `<p>${esc(e.prompt)}</p>`}</div></details>
        <details class="fold" style="margin-top:10px"><summary>Мой текст ${icon('down', 'sm')}</summary><div class="model" style="border:0;padding:0;white-space:pre-wrap">${esc(e.text)}</div></details>
      </div>
      <div class="row wrap" style="margin-top:24px">
        ${t ? `<a class="btn ghost" href="#/write/${t.id}">Написать заново</a>` : ''}
        <button class="btn line" id="delBtn">${icon('trash', 'sm')} Удалить</button>
      </div>
    </div>`;

    function renderResult() {
      const box = $('#resBox'); const r = e.result;
      if (!r) {
        box.innerHTML = `<div class="card"><h3>Работа ещё не проверена</h3><p class="muted" style="margin:6px 0 16px">ИИ оценит текст по четырём критериям и покажет ошибки.</p>
          <button class="btn lime" id="doCheck">${icon('spark', 'sm')} Проверить с ИИ</button><div id="ckErr"></div></div>`;
        $('#doCheck').onclick = runCheck; return;
      }
      const crit = (r.criteria || []);
      box.innerHTML = `
        <div class="card dark">
          <div class="row between" style="align-items:flex-end">
            <div><div class="muted small" style="margin-bottom:6px">Примерный балл</div><div class="band-big">${Number(r.overall).toFixed(1)}</div></div>
            <div class="pill lime">Цель ${Store.settings().target}</div>
          </div>
          ${r.summary ? `<p style="margin:18px 0 0;font-size:1.05rem">${esc(r.summary)}</p>` : ''}
        </div>

        <div class="section"><h2>Критерии</h2>
          ${crit.map(c => `<div class="crit">
            <div class="row between"><div class="li-title">${esc(c.name)}</div><div class="crit-band">${esc(c.band)}</div></div>
            <div class="progress" style="margin:10px 0 12px"><i style="width:${(Number(c.band) / 9) * 100}%"></i></div>
            <div class="muted">${esc(c.comment)}</div></div>`).join('')}
        </div>

        ${(r.mistakes || []).length ? `<div class="section"><h2>Ошибки</h2>
          ${r.mistakes.map(m => `<div class="mistake">
            <div><span class="from">${esc(m.original)}</span></div>
            <div style="margin-top:4px">${icon('right', 'sm')} <span class="to">${esc(m.fixed)}</span></div>
            <div class="why">${esc(m.why)}</div></div>`).join('')}</div>` : ''}

        ${(r.vocabulary || []).length ? `<div class="section"><h2>Слова получше</h2><div class="phrases">
          ${r.vocabulary.map(v => `<div class="phrase"><div><span class="muted">${esc(v.basic)}</span> → <b>${esc(v.better)}</b></div><div class="p-ru">${esc(v.example || '')}</div></div>`).join('')}</div></div>` : ''}

        ${(r.strengths || []).length ? `<div class="section"><h2>Что получилось</h2><ul class="prose" style="padding-left:1.2em">${r.strengths.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>` : ''}

        ${(r.nextSteps || []).length ? `<div class="section"><div class="box lime"><h4>Что тренировать дальше</h4><ol style="margin:6px 0 0;padding-left:1.2em">${r.nextSteps.map(s => `<li>${esc(s)}</li>`).join('')}</ol></div></div>` : ''}

        ${r.improved ? `<div class="section"><details class="fold"><summary>Улучшенная версия (≈ Band 7) ${icon('down', 'sm')}</summary><div class="model" style="border:0;padding:0;white-space:pre-wrap">${esc(r.improved)}</div></details></div>` : ''}
        <p class="hint" style="margin-top:16px">Оценка ИИ примерная. Ориентируйтесь на ошибки и советы, а не только на цифру.</p>`;
    }

    async function runCheck() {
      const box = $('#resBox');
      if (!Store.settings().apiKey) { box.innerHTML = noKeyNotice(); return; }
      box.innerHTML = `<div class="loader"><div class="spinner"></div><div>ИИ-экзаменатор читает работу…</div><div class="small">Обычно 15–40 секунд</div></div>`;
      try {
        const res = await AI.checkEssay({
          type: e.type, prompt: e.prompt, text: e.text, minutes: e.minutes,
          visualText: t && t.kind ? Charts.toText(t) : null, image: pendingImage || null
        });
        pendingImage = null;
        Store.updateEssay(e.id, { result: res });
        renderResult();
        if (location.hash.endsWith('/check')) history.replaceState(null, '', '#/essay/' + e.id);
      } catch (err) {
        const msg = err.message === 'NO_KEY' ? 'Нет ключа API.' : err.message;
        box.innerHTML = `<div class="notice bad">${icon('x')}<div><b>Не получилось проверить.</b><br>${esc(msg)}<br><span class="small">Проверьте ключ и модель в настройках или попробуйте ещё раз.</span></div></div>
          <button class="btn" style="margin-top:12px" id="retry">Повторить</button>`;
        $('#retry').onclick = runCheck;
      }
    }

    function mount() {
      renderResult();
      $('#delBtn').onclick = () => { if (confirm('Удалить эту работу?')) { Store.deleteEssay(e.id); location.hash = '#/history'; } };
      if (autoCheck && !e.result) runCheck();
    }
    return { html, mount };
  }

  /* ---------------- History ---------------- */
  function historyView() {
    const es = Store.get().essays;
    const checked = es.filter(bandOf).slice(0, 12).reverse();
    const chart = checked.length >= 2 ? (() => {
      const W = 640, H = 160, L = 30, R = 10, T = 14, B = 24, pw = W - L - R, ph = H - T - B;
      const y = (b) => T + ph - ((b - 3) / 6) * ph;
      const pts = checked.map((e, i) => [L + (i / (checked.length - 1)) * pw, y(bandOf(e))]);
      let s = '';
      [4, 5, 6, 7, 8].forEach(v => { s += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="#ECECE9"/><text x="${L - 8}" y="${y(v) + 4}" font-size="11" text-anchor="end" fill="#888">${v}</text>`; });
      s += `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="#0B0B0B" stroke-width="2.5"/>`;
      pts.forEach(p => { s += `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#D6FF3B" stroke="#0B0B0B" stroke-width="2"/>`; });
      return `<div class="card white" style="margin-bottom:24px"><div class="eyebrow">Динамика балла</div><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto">${s}</svg></div>`;
    })() : '';
    const html = `
    <div class="container">
      <div class="page-head"><div class="eyebrow">Writing</div><h1>Мои работы</h1></div>
      ${chart}
      ${es.length ? `<div class="list">${es.map(essayRow).join('')}</div>`
        : `<div class="empty">${icon('file', 'lg')}<p style="margin-top:12px">Пока нет работ.</p><a class="btn" href="#/practice">Написать первую</a></div>`}
    </div>`;
    return { html };
  }

  /* ---------------- Exam ---------------- */
  const EXAM_KEY = 'bandup.exam';
  const getExam = () => { try { return JSON.parse(localStorage.getItem(EXAM_KEY)); } catch (e) { return null; } };
  const setExam = (x) => { if (x) localStorage.setItem(EXAM_KEY, JSON.stringify(x)); else localStorage.removeItem(EXAM_KEY); };

  function examIntro() {
    const running = getExam();
    const exams = {};
    Store.get().essays.filter(e => e.examId).forEach(e => { (exams[e.examId] = exams[e.examId] || []).push(e); });
    const list = Object.entries(exams).sort((a, b) => b[1][0].date - a[1][0].date);
    const html = `
    <div class="container">
      <div class="page-head">
        <div class="eyebrow">Writing · 60 минут</div>
        <h1>Пробный экзамен</h1>
        <p class="lead">Экран как на компьютерном экзамене: таймер, задание слева, ответ справа, без проверки орфографии.</p>
      </div>
      <div class="card">
        <div class="list">
          <div class="list-item">${icon('clock')}<div class="grow"><div class="li-title">60 минут на два задания</div><div class="li-meta">Советуют ~20 мин на Task 1 и ~40 мин на Task 2</div></div></div>
          <div class="list-item">${icon('chart')}<div class="grow"><div class="li-title">Task 1 — минимум 150 слов</div><div class="li-meta">Отчёт по графику, таблице, схеме или карте</div></div></div>
          <div class="list-item">${icon('pen')}<div class="grow"><div class="li-title">Task 2 — минимум 250 слов</div><div class="li-meta">Эссе. Весит в 2 раза больше Task 1</div></div></div>
          <div class="list-item">${icon('flag')}<div class="grow"><div class="li-title">Когда время выйдет, ответы сдадутся сами</div><div class="li-meta">Потом ИИ проверит обе работы и посчитает общий балл</div></div></div>
        </div>
      </div>
      <div class="row wrap" style="margin-top:20px">
        ${running ? `<a class="btn" href="#/exam-run">Продолжить экзамен</a><button class="btn line" id="dropExam">Отменить</button>`
          : `<button class="btn" id="startExam">Начать экзамен ${icon('right', 'sm')}</button>`}
      </div>
      ${list.length ? `<div class="section"><h2>Прошлые экзамены</h2><div class="list">${list.map(([id, es]) => {
        const t1 = es.find(x => x.type === 't1'), t2 = es.find(x => x.type === 't2');
        const ov = t1 && t2 && bandOf(t1) !== null && bandOf(t2) !== null ? AI.writingOverall(bandOf(t1), bandOf(t2)) : null;
        return `<a class="list-item" href="#/exam-result/${id}"><div class="li-num ${ov !== null ? 'done' : ''}">${ov !== null ? String(ov).replace('.0', '') : icon('clock', 'sm')}</div>
          <div class="grow"><div class="li-title">Экзамен ${fmtDate(es[0].date)}</div><div class="li-meta">${ov !== null ? 'Writing ' + ov : 'не проверен'}</div></div>${icon('right', 'sm')}</a>`;
      }).join('')}</div></div>` : ''}
    </div>`;
    return {
      html, mount() {
        const s = $('#startExam');
        if (s) s.onclick = () => {
          const t1s = TASKS.filter(t => t.type === 't1'), t2s = TASKS.filter(t => t.type === 't2');
          const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
          const mk = (location.hash.match(/[?&]mock=([^&]+)/) || [])[1] || null;
          setExam({ id: 'x' + Date.now().toString(36), t1: pick(t1s).id, t2: pick(t2s).id, start: Date.now(), text: { t1: '', t2: '' }, part: 't1', mockId: mk });
          location.hash = '#/exam-run';
        };
        const d = $('#dropExam'); if (d) d.onclick = () => { if (confirm('Отменить экзамен? Текст не сохранится.')) { setExam(null); route(); } };
      }
    };
  }

  function examRun() {
    const X = getExam();
    if (!X) { location.hash = '#/exam'; return null; }
    const T = { t1: task(X.t1), t2: task(X.t2) };
    const LIMIT = 60 * 60;
    app.innerHTML = `
    <div class="exam">
      <div class="exam-head">
        <div class="cand"><b>Candidate</b> · Writing test</div>
        <div class="exam-time" id="xTime">${icon('clock', 'sm')} <span></span></div>
        <button class="cand" id="xExit" style="text-decoration:underline">Exit</button>
      </div>
      <div class="exam-part" id="xPart"></div>
      <div class="exam-body">
        <div class="exam-pane"><div class="ptext" id="xTask"></div></div>
        <div class="exam-pane">
          <textarea class="exam-editor" id="xEd" spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off"></textarea>
          <div class="exam-wc">Words: <b id="xWc">0</b></div>
        </div>
      </div>
      <div class="exam-foot">
        <button class="exam-tab" data-p="t1"><b>Part 1</b><span id="xs1"></span></button>
        <button class="exam-tab" data-p="t2"><b>Part 2</b><span id="xs2"></span></button>
        <button class="exam-submit" id="xSubmit" aria-label="Submit">${icon('check', 'lg')}</button>
      </div>
    </div>`;

    const ed = $('#xEd');
    function showPart() {
      const p = X.part, t = T[p], isT1 = p === 't1';
      $('#xPart').innerHTML = `<b>Part ${isT1 ? 1 : 2}</b>You should spend about ${MINUTES[p]} minutes on this task. Write at least ${MIN_WORDS[p]} words.`;
      $('#xTask').innerHTML = `<p><b>${esc(t.prompt)}</b></p><p>${isT1 ? TASK1_INSTRUCTION : TASK2_INSTRUCTION}</p>${isT1 ? `<div class="chart-wrap">${Charts.render(t)}</div>` : ''}`;
      ed.value = X.text[p] || '';
      $$('.exam-tab').forEach(b => b.classList.toggle('on', b.dataset.p === p));
      upd(); ed.focus();
    }
    function upd() {
      X.text[X.part] = ed.value; setExam(X);
      $('#xWc').textContent = AI.countWords(ed.value);
      $('#xs1').textContent = AI.countWords(X.text.t1) + ' words';
      $('#xs2').textContent = AI.countWords(X.text.t2) + ' words';
    }
    ed.oninput = upd;
    $$('.exam-tab').forEach(b => b.onclick = () => { X.part = b.dataset.p; setExam(X); showPart(); });

    const tick = () => {
      const left = LIMIT - Math.floor((Date.now() - X.start) / 1000);
      if (left <= 0) { clearInterval(ti); submit(true); return; }
      const m = Math.ceil(left / 60);
      const el = $('#xTime'); el.classList.toggle('warn', left <= 600);
      $('span', el).textContent = left <= 60 ? `${left} seconds left` : `${m} minutes left`;
    };
    const ti = setInterval(tick, 1000); tick();
    window.addEventListener('hashchange', () => clearInterval(ti), { once: true });

    function modal(title, text, okLabel, onOk, cancelLabel = 'Cancel') {
      const m = document.createElement('div'); m.className = 'exam-modal';
      m.innerHTML = `<div><h3>${title}</h3><div style="font-size:15px;line-height:1.5">${text}</div><div class="acts">${cancelLabel ? `<button id="mNo">${cancelLabel}</button>` : ''}<button class="primary" id="mYes">${okLabel}</button></div></div>`;
      document.body.appendChild(m);
      const no = $('#mNo', m); if (no) no.onclick = () => m.remove();
      $('#mYes', m).onclick = () => { m.remove(); onOk(); };
    }
    function submit(auto) {
      clearInterval(ti);
      const mins = Math.min(60, Math.max(1, Math.round((Date.now() - X.start) / 60000)));
      ['t2', 't1'].forEach(p => {
        const text = (X.text[p] || '').trim();
        Store.addEssay({ taskId: T[p].id, type: p, prompt: T[p].prompt, text: text || '(no answer)', words: AI.countWords(text), minutes: mins, mode: 'exam', examId: X.id, mockId: X.mockId || null });
      });
      const id = X.id; if (X.mockId) Store.setMockPart(X.mockId, 'W', X.id); setExam(null);
      if (auto) modal('Time is up', 'Ваши ответы сохранены.', 'OK', () => { location.hash = '#/exam-result/' + id; }, null);
      else location.hash = '#/exam-result/' + id;
    }
    $('#xSubmit').onclick = () => modal('Submit your answers?', `Part 1: ${AI.countWords(X.text.t1)} words<br>Part 2: ${AI.countWords(X.text.t2)} words<br><br>После сдачи изменить ответы нельзя.`, 'Submit', () => submit(false));
    $('#xExit').onclick = () => modal('Exit the test?', 'Экзамен можно будет продолжить, таймер продолжит идти.', 'Exit', () => { location.hash = '#/exam'; });
    showPart();
    return null;
  }

  function examResult(id) {
    const es = Store.get().essays.filter(e => e.examId === id);
    if (!es.length) return { html: `<div class="container empty">Экзамен не найден.</div>` };
    const t1 = es.find(e => e.type === 't1'), t2 = es.find(e => e.type === 't2');
    const html = `
    <div class="container">
      <a class="row small muted" href="${es[0].mockId ? '#/mock' : '#/exam'}" style="gap:6px;margin-bottom:18px">${icon('left', 'sm')} ${es[0].mockId ? 'Полный тест' : 'Пробный экзамен'}</a>
      <div class="page-head"><div class="eyebrow">${fmtDate(es[0].date)}</div><h1>Результат экзамена</h1></div>
      <div id="xRes"></div>
    </div>`;
    function render() {
      const b1 = bandOf(t1), b2 = bandOf(t2);
      const ov = b1 !== null && b2 !== null ? AI.writingOverall(b1, b2) : null;
      $('#xRes').innerHTML = `
        ${ov !== null ? `<div class="card dark"><div class="muted small" style="margin-bottom:6px">Writing (примерно)</div><div class="band-big">${ov.toFixed(1)}</div>
          <p class="muted small" style="margin:12px 0 0">Task 2 считается вдвое важнее Task 1</p></div>` : `
          <div class="card"><h3>Проверить обе работы</h3><p class="muted" style="margin:6px 0 16px">ИИ оценит Task 1 и Task 2 и посчитает общий балл Writing.</p>
          <button class="btn lime" id="ckAll">${icon('spark', 'sm')} Проверить с ИИ</button><div id="ckMsg" style="margin-top:12px"></div></div>`}
        <div class="list" style="margin-top:16px">${[t1, t2].map(essayRow).join('')}</div>`;
      const b = $('#ckAll');
      if (b) b.onclick = async () => {
        if (!Store.settings().apiKey) { $('#ckMsg').innerHTML = noKeyNotice(); return; }
        b.disabled = true;
        for (const e of [t1, t2]) {
          if (e.result) continue;
          $('#ckMsg').innerHTML = `<div class="row muted"><div class="spinner" style="width:20px;height:20px;border-width:2px"></div> Проверяю ${e.type === 't1' ? 'Task 1' : 'Task 2'}…</div>`;
          if (e.words < 20) {
            Store.updateEssay(e.id, { result: { overall: 0, criteria: [], summary: 'Ответа нет или он слишком короткий — за такое задание ставят 0.', mistakes: [], nextSteps: ['Распределяйте время: ~20 минут на Task 1 и ~40 минут на Task 2.'] } });
            continue;
          }
          try {
            const tk = task(e.taskId);
            const res = await AI.checkEssay({ type: e.type, prompt: e.prompt, text: e.text, minutes: e.minutes, visualText: tk && tk.kind ? Charts.toText(tk) : null });
            Store.updateEssay(e.id, { result: res });
          } catch (err) {
            $('#ckMsg').innerHTML = `<div class="notice bad">${esc(err.message)}</div>`; b.disabled = false; return;
          }
        }
        render();
      };
    }
    return { html, mount: render };
  }

  /* ---------------- Settings ---------------- */
  function settings() {
    const s = Store.settings();
    const html = `
    <div class="container">
      <div class="page-head"><h1>Настройки</h1></div>

      <h2 style="margin-bottom:16px">Цель</h2>
      <div class="grid-2">
        <div class="field"><label for="sName">Имя</label><input class="input" id="sName" value="${esc(s.name)}" placeholder="Как к вам обращаться"></div>
        <div class="field"><label for="sDate">Дата экзамена</label><input class="input" type="date" id="sDate" value="${esc(s.examDate)}"></div>
      </div>
      <div class="field"><label for="sTarget">Целевой балл</label>
        <select class="select" id="sTarget">${[5.5, 6, 6.5, 7, 7.5, 8].map(v => `<option ${v == s.target ? 'selected' : ''}>${v}</option>`).join('')}</select></div>

      <div class="section">
        <h2 style="margin-bottom:8px">Проверка ИИ</h2>
        <p class="muted">Работы проверяет Gemini. Ключ хранится только в этом браузере. Бесплатный ключ: <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener" style="text-decoration:underline">aistudio.google.com/apikey</a> → Create API key.</p>
        <div class="field"><label for="sKey">Ключ Gemini API</label>
          <div class="row"><input class="input grow" id="sKey" type="password" value="${esc(s.apiKey)}" placeholder="AIza…" autocomplete="off">
          <button class="btn ghost sm" id="sKeyShow" style="height:50px">Показать</button></div></div>
        <div class="field"><label for="sModel">Модель</label>
          <div class="row"><select class="select grow" id="sModel">${s.model ? `<option value="${esc(s.model)}">${esc(s.model.replace('models/', ''))}</option>` : '<option value="">По умолчанию (gemini-2.5-flash)</option>'}</select>
          <button class="btn sm" id="sLoad" style="height:50px">Проверить ключ</button></div>
          <span class="hint" id="sKeyMsg">Нажмите «Проверить ключ» — загрузится список доступных моделей. Лучше выбрать Flash: быстро и бесплатно.</span></div>
      </div>

      <div class="section">
        <h2 style="margin-bottom:8px">Голос для Listening и Speaking</h2>
        <p class="muted">Записи озвучивает голос браузера. Лучше всего звучит в Chrome. Если голос не работает, проверьте, что на телефоне установлен английский синтез речи.</p>
        <button class="btn ghost" id="sVoice">${icon('headphones', 'sm')} Проверить голос</button>
      </div>

      <div class="section">
        <h2 style="margin-bottom:8px">Данные</h2>
        <p class="muted">Прогресс хранится в этом браузере. Сделайте копию, чтобы перенести на другое устройство.</p>
        <div class="row wrap">
          <button class="btn ghost" id="sExport">Скачать копию</button>
          <label class="btn ghost" for="sImport">Загрузить копию</label><input type="file" id="sImport" accept="application/json" class="hide">
          <button class="btn line" id="sReset">Сбросить прогресс</button>
        </div>
      </div>
    </div>`;
    function mount() {
      $('#sVoice').onclick = async () => { await TTS.say('Hello. This is the voice for your listening test.', 'F1'); await TTS.speak('And this is a second speaker.', 'M1'); };
      $('#sName').oninput = (e) => Store.setSettings({ name: e.target.value.trim() });
      $('#sDate').onchange = (e) => Store.setSettings({ examDate: e.target.value });
      $('#sTarget').onchange = (e) => Store.setSettings({ target: parseFloat(e.target.value) });
      $('#sKey').onchange = (e) => Store.setSettings({ apiKey: e.target.value.trim() });
      $('#sKeyShow').onclick = () => { const k = $('#sKey'); k.type = k.type === 'password' ? 'text' : 'password'; $('#sKeyShow').textContent = k.type === 'password' ? 'Показать' : 'Скрыть'; };
      $('#sModel').onchange = (e) => Store.setSettings({ model: e.target.value });
      $('#sLoad').onclick = async () => {
        const key = $('#sKey').value.trim(); Store.setSettings({ apiKey: key });
        const msg = $('#sKeyMsg');
        if (!key) { msg.textContent = 'Сначала вставьте ключ.'; return; }
        msg.textContent = 'Проверяю…';
        try {
          const models = await AI.listModels(key);
          if (!models.length) throw new Error('Нет доступных моделей');
          const cur = Store.settings().model;
          const sel = cur && models.some(m => m.id === cur) ? cur : models[0].id;
          $('#sModel').innerHTML = models.map(m => `<option value="${esc(m.id)}" ${m.id === sel ? 'selected' : ''}>${esc(m.label)}</option>`).join('');
          Store.setSettings({ model: sel });
          msg.innerHTML = `<span style="color:var(--ok);font-weight:600">Ключ работает.</span> Выбрана модель: ${esc(sel.replace('models/', ''))}`;
        } catch (err) { msg.innerHTML = `<span style="color:var(--bad)">Ошибка: ${esc(err.message)}</span>`; }
      };
      $('#sExport').onclick = () => {
        const blob = new Blob([Store.exportJSON()], { type: 'application/json' });
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
        a.download = 'bandup-backup-' + new Date().toISOString().slice(0, 10) + '.json'; a.click();
      };
      $('#sImport').onchange = (e) => {
        const f = e.target.files[0]; if (!f) return;
        const rd = new FileReader();
        rd.onload = () => { try { Store.importJSON(rd.result); toast('Копия загружена'); route(); } catch (er) { toast('Файл не подходит'); } };
        rd.readAsText(f);
      };
      $('#sReset').onclick = () => { if (confirm('Удалить все уроки и работы? Настройки и ключ останутся.')) { Store.reset(); toast('Прогресс сброшен'); } };
    }
    return { html, mount };
  }

  /* ---------------- Coming soon ---------------- */
  function soon(name) {
    const info = {
      reading: ['Reading', 'read', 'Типы вопросов (True/False/Not Given, Matching headings, Gap fill), стратегии skimming и scanning, тексты академического уровня и пробные тесты на 60 минут.'],
      listening: ['Listening', 'headphones', 'Четыре части экзамена, тренировка на распознавание чисел, имён и адресов, задания с озвучкой и пробные тесты на 30 минут.'],
      speaking: ['Speaking', 'mic', 'Part 1, 2, 3: темы, полезные фразы, запись своего ответа и оценка ИИ по беглости, словарю, грамматике и произношению.']
    }[name] || ['Раздел', 'layers', ''];
    return {
      html: `<div class="container"><div class="page-head"><div class="eyebrow">Следующий этап</div><h1>${info[0]}</h1><p class="lead">${info[2]}</p></div>
      <div class="card row">${icon(info[1], 'lg')}<div class="grow"><b>Скоро</b><div class="muted small">Сначала закончим Writing — самое слабое место.</div></div></div>
      <a class="btn" href="#/writing" style="margin-top:20px">К курсу Writing</a></div>`
    };
  }

  route();
})();
