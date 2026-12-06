/* Shared helpers + browser text-to-speech */
(function () {
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const fmtDate = (ts) => new Date(ts).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });
  const plural = (n, a, b, c) => { const m10 = n % 10, m100 = n % 100; return m10 === 1 && m100 !== 11 ? a : (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20) ? b : c); };
  const mmss = (sec) => `${Math.floor(sec / 60)}:${String(Math.max(0, sec) % 60).padStart(2, '0')}`;
  function toast(msg) {
    const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg;
    document.body.appendChild(t); setTimeout(() => t.remove(), 2200);
  }
  function modal({ title, text, ok = 'OK', cancel = 'Отмена', onOk, onCancel, exam = false }) {
    const m = document.createElement('div'); m.className = exam ? 'exam-modal' : 'exam-modal soft';
    m.innerHTML = `<div><h3>${title}</h3><div style="font-size:15px;line-height:1.55">${text}</div><div class="acts">${cancel ? `<button data-a="no">${cancel}</button>` : ''}<button class="primary" data-a="yes">${ok}</button></div></div>`;
    document.body.appendChild(m);
    m.querySelector('[data-a="yes"]').onclick = () => { m.remove(); onOk && onOk(); };
    const no = m.querySelector('[data-a="no"]'); if (no) no.onclick = () => { m.remove(); onCancel && onCancel(); };
    return m;
  }
  window.U = { esc, $, $$, fmtDate, plural, mmss, toast, modal };
  window.VIEWS = window.VIEWS || {};

  /* ---------- Text to speech ---------- */
  const synth = window.speechSynthesis;
  let voices = [], loaded = null;
  const F_NAMES = /(female|libby|sonia|hazel|susan|kate|serena|martha|samantha|karen|moira|tessa|fiona|victoria|zira|aria|jenny|natasha|emma|amy|olivia)/i;
  const M_NAMES = /(male|george|ryan|daniel|arthur|oliver|thomas|alex|fred|rishi|david|mark|guy|brian|james|william|liam)/i;

  function load() {
    if (loaded) return loaded;
    loaded = new Promise(res => {
      if (!synth) return res([]);
      const done = () => { voices = synth.getVoices().filter(v => /^en[-_]/i.test(v.lang)); res(voices); };
      if (synth.getVoices().length) return done();
      synth.onvoiceschanged = done; setTimeout(done, 1500);
    });
    return loaded;
  }
  function assign() {
    const gb = voices.filter(v => /en[-_]GB/i.test(v.lang));
    const pool = (gb.length ? gb : voices).concat(voices);
    const fem = pool.filter(v => F_NAMES.test(v.name) && !/\bmale\b/i.test(v.name.replace(/female/i, '')));
    const mal = pool.filter(v => M_NAMES.test(v.name) && !/female/i.test(v.name));
    const any = pool[0] || null;
    const uniq = (arr) => arr.filter((v, i) => arr.findIndex(x => x.name === v.name) === i);
    const F = uniq(fem), M = uniq(mal);
    return {
      N: { v: (gb[0] || any), pitch: 1, rate: 0.95 },
      F1: { v: F[0] || any, pitch: F[0] ? 1 : 1.2, rate: 0.95 },
      F2: { v: F[1] || F[0] || any, pitch: F[1] ? 1 : 1.32, rate: 0.98 },
      M1: { v: M[0] || any, pitch: M[0] ? 1 : 0.8, rate: 0.95 },
      M2: { v: M[1] || M[0] || any, pitch: M[1] ? 1 : 0.68, rate: 0.93 }
    };
  }
  let roles = null, speedMul = 1, volume = 1;
  function chunks(text) {
    const parts = String(text).match(/[^.!?]+[.!?]+["’']?|[^.!?]+$/g) || [text];
    const out = []; let cur = '';
    parts.forEach(p => { if ((cur + p).length > 180 && cur) { out.push(cur.trim()); cur = p; } else cur += p; });
    if (cur.trim()) out.push(cur.trim());
    return out;
  }
  function speakOne(text, role) {
    return new Promise(res => {
      if (!synth) return res();
      const r = roles[role] || roles.N;
      const u = new SpeechSynthesisUtterance(text);
      if (r.v) { u.voice = r.v; u.lang = r.v.lang; } else u.lang = 'en-GB';
      u.pitch = r.pitch; u.rate = r.rate * speedMul; u.volume = volume;
      let done = false; const fin = () => { if (!done) { done = true; res(); } };
      u.onend = fin; u.onerror = fin;
      // safety: never hang forever
      setTimeout(fin, Math.max(4000, text.length * 120));
      synth.speak(u);
    });
  }
  window.TTS = {
    supported: !!synth,
    async speak(text, role = 'N') {
      await load(); if (!roles) roles = assign();
      for (const c of chunks(text)) { if (window.TTS._stopped) return; await speakOne(c, role); }
    },
    async say(text, role) { this._stopped = false; synth && synth.cancel(); return this.speak(text, role); },
    stop() { this._stopped = true; synth && synth.cancel(); },
    setVolume(v) { volume = v; },
    setSpeed(v) { speedMul = v; },
    _stopped: false,
    load
  };
})();
