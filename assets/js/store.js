/* BandUp — local storage (everything stays in this browser) */
(function () {
  const KEY = 'bandup.v1';
  const defaults = () => ({
    lessons: {},          // id -> { done, score, total, date }
    essays: [],           // { id, taskId, type, prompt, text, words, date, minutes, result, mode }
    drafts: {},           // taskId -> text
    settings: { apiKey: '', model: '', examDate: '2027-03-27', target: 6.5, name: '' },
    days: {}              // 'YYYY-MM-DD' -> true (study days for streak)
  });

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return defaults();
      const d = JSON.parse(raw);
      const base = defaults();
      return Object.assign(base, d, { settings: Object.assign(base.settings, d.settings || {}) });
    } catch (e) { return defaults(); }
  }

  let state = load();

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); }
    catch (e) { console.warn('Storage unavailable', e); }
  }

  const today = () => new Date().toISOString().slice(0, 10);

  window.Store = {
    get: () => state,
    save,
    settings: () => state.settings,
    setSettings(patch) { Object.assign(state.settings, patch); save(); },
    markDay() { state.days[today()] = true; save(); },
    streak() {
      let n = 0; const d = new Date();
      if (!state.days[today()]) d.setDate(d.getDate() - 1);
      while (state.days[d.toISOString().slice(0, 10)]) { n++; d.setDate(d.getDate() - 1); }
      return n;
    },
    lesson: (id) => state.lessons[id],
    completeLesson(id, score, total) {
      state.lessons[id] = { done: true, score, total, date: Date.now() };
      this.markDay(); save();
    },
    draft: (id) => state.drafts[id] || '',
    setDraft(id, text) { state.drafts[id] = text; save(); },
    clearDraft(id) { delete state.drafts[id]; save(); },
    addEssay(e) {
      e.id = e.id || ('e' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6));
      e.date = e.date || Date.now();
      state.essays.unshift(e); this.markDay(); save(); return e;
    },
    essay: (id) => state.essays.find(e => e.id === id),
    updateEssay(id, patch) { const e = this.essay(id); if (e) { Object.assign(e, patch); save(); } return e; },
    deleteEssay(id) { state.essays = state.essays.filter(e => e.id !== id); save(); },
    exportJSON: () => JSON.stringify(state, null, 2),
    importJSON(text) { const d = JSON.parse(text); state = Object.assign(defaults(), d); save(); },
    reset() { const keep = state.settings; state = defaults(); state.settings = keep; save(); }
  };
})();
