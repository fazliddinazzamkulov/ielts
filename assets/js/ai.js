/* AI examiner via Gemini API (key stays in this browser) */
(function () {
  const BASE = 'https://generativelanguage.googleapis.com/v1beta';
  const FALLBACK_MODEL = 'models/gemini-2.5-flash';

  async function listModels(key) {
    const r = await fetch(`${BASE}/models?pageSize=200`, { headers: { 'x-goog-api-key': key } });
    if (!r.ok) throw new Error(await errText(r));
    const j = await r.json();
    const bad = /(image|tts|audio|embedding|live|vision|aqa|imagen|veo|robotics|computer|native)/i;
    const models = (j.models || []).filter(m =>
      (m.supportedGenerationMethods || []).includes('generateContent') && /gemini/i.test(m.name) && !bad.test(m.name));
    const ver = (n) => parseFloat((n.match(/gemini-(\d+(?:\.\d+)?)/) || [0, 0])[1]);
    models.sort((a, b) => {
      const fa = /flash/.test(a.name) && !/lite/.test(a.name) ? 1 : 0, fb = /flash/.test(b.name) && !/lite/.test(b.name) ? 1 : 0;
      if (fa !== fb) return fb - fa;
      const pa = /preview|exp/.test(a.name) ? 1 : 0, pb = /preview|exp/.test(b.name) ? 1 : 0;
      if (pa !== pb) return pa - pb;
      return ver(b.name) - ver(a.name);
    });
    return models.map(m => ({ id: m.name, label: m.displayName || m.name.replace('models/', '') }));
  }

  async function errText(r) {
    try { const j = await r.json(); return (j.error && j.error.message) || r.statusText; }
    catch (e) { return r.status + ' ' + r.statusText; }
  }

  const RUBRIC = `You are an experienced IELTS Academic Writing examiner. Assess the candidate's response strictly and realistically, the way a trained examiner would. Do not inflate scores. The candidate is a Russian-speaking learner (around A2–B1 now) preparing for the exam.

Use the four official criteria (each scored as a whole band 0–9):
- Task Achievement (Task 1) / Task Response (Task 2): does it fully answer every part of the task; Task 1 needs a clear overview of main trends and accurate key data; Task 2 needs a clear position throughout with developed, relevant, supported ideas.
- Coherence and Cohesion: logical organisation, clear paragraphing with one central idea each, accurate and not mechanical use of linking devices and referencing.
- Lexical Resource: range, precision, collocation, less common vocabulary, spelling and word formation.
- Grammatical Range and Accuracy: mix of simple and complex structures, proportion of error-free sentences, punctuation.

Penalise: under the word limit (Task 1 <150, Task 2 <250), off-topic or memorised text, missing overview (Task 1), unclear position (Task 2), bullet points.
Overall band for this task = mean of the four criteria, rounded to the nearest 0.5.

Write ALL explanations and comments in Russian (simple, clear language). Keep the candidate's quoted text and corrections in English.
Return ONLY valid JSON matching this shape:
{
  "overall": number,
  "criteria": [
    {"code":"TA","name":"Task Achievement" or "Task Response","band":number,"comment":"2-3 предложения по-русски: что хорошо и что мешает получить +1 балл"},
    {"code":"CC","name":"Coherence and Cohesion","band":number,"comment":"..."},
    {"code":"LR","name":"Lexical Resource","band":number,"comment":"..."},
    {"code":"GRA","name":"Grammatical Range and Accuracy","band":number,"comment":"..."}
  ],
  "summary": "1-2 предложения: главный вывод",
  "strengths": ["..."],
  "mistakes": [{"original":"exact fragment from the essay","fixed":"corrected fragment","why":"короткое объяснение по-русски","type":"grammar|vocabulary|spelling|punctuation|coherence|task"}],
  "vocabulary": [{"basic":"simple word the candidate used","better":"more precise/academic alternative","example":"short example sentence"}],
  "improved": "the candidate's essay rewritten at about Band 7, keeping their ideas and structure",
  "nextSteps": ["3 конкретных шага, что тренировать дальше"]
}
List up to 12 of the most important mistakes, in the order they appear.`;

  async function checkEssay({ type, prompt, visualText, image, text, minutes }) {
    const s = Store.settings();
    if (!s.apiKey) throw new Error('NO_KEY');
    const model = s.model || FALLBACK_MODEL;
    const words = countWords(text);
    const taskName = type === 't1' ? 'Writing Task 1 (Academic report, min 150 words)' : 'Writing Task 2 (Essay, min 250 words)';
    let user = `${taskName}\n\nTASK:\n${prompt}\n`;
    if (visualText) user += `\nDATA SHOWN IN THE VISUAL:\n${visualText}\n`;
    if (image) user += `\n(The visual is attached as an image.)\n`;
    user += `\nCANDIDATE RESPONSE (${words} words${minutes ? ', written in ' + minutes + ' min' : ''}):\n"""\n${text}\n"""`;

    const parts = [{ text: user }];
    if (image) parts.push({ inline_data: { mime_type: image.mime, data: image.data } });

    const body = {
      system_instruction: { parts: [{ text: RUBRIC }] },
      contents: [{ role: 'user', parts }],
      generationConfig: { temperature: 0.2, responseMimeType: 'application/json' }
    };
    const r = await fetch(`${BASE}/${model}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': s.apiKey },
      body: JSON.stringify(body)
    });
    if (!r.ok) throw new Error(await errText(r));
    const j = await r.json();
    const raw = (((j.candidates || [])[0] || {}).content || {}).parts;
    const txt = (raw || []).map(p => p.text || '').join('').trim();
    if (!txt) throw new Error('Пустой ответ модели. Попробуйте ещё раз.');
    return parseJSON(txt);
  }


  const SPEAKING_RUBRIC = `You are an experienced IELTS Speaking examiner. You will receive the candidate's recorded answers (audio) to IELTS Speaking questions. Listen carefully and assess them realistically and strictly, as a trained examiner would. Do not inflate scores. The candidate is a Russian/Uzbek/Kazakh-speaking learner (around A2–B1 now).

Criteria (each a whole band 0–9): Fluency and Coherence (FC), Lexical Resource (LR), Grammatical Range and Accuracy (GRA), Pronunciation (P). Overall = mean rounded to the nearest 0.5. Very short answers, long silences or answers in another language must lower the scores. If an answer is silent or unintelligible, say so.

Write ALL comments in Russian (simple and clear). Keep transcripts, quotes and corrections in English.
Return ONLY valid JSON:
{
  "overall": number,
  "criteria": [
    {"code":"FC","name":"Fluency and Coherence","band":number,"comment":"2-3 предложения"},
    {"code":"LR","name":"Lexical Resource","band":number,"comment":"..."},
    {"code":"GRA","name":"Grammatical Range and Accuracy","band":number,"comment":"..."},
    {"code":"P","name":"Pronunciation","band":number,"comment":"..."}
  ],
  "summary": "1-2 предложения",
  "answers": [{"q":"question","transcript":"what the candidate actually said","comment":"коротко по-русски","better":"a natural Band 7 version of this answer, same ideas"}],
  "mistakes": [{"original":"...","fixed":"...","why":"..."}],
  "pronunciation": [{"word":"word or phrase pronounced unclearly","tip":"как произносить, по-русски"}],
  "nextSteps": ["3 конкретных шага"]
}
Include every answer in "answers" in order. Up to 10 mistakes, up to 8 pronunciation points.`;

  async function checkSpeaking(items) {
    const s = Store.settings();
    if (!s.apiKey) throw new Error('NO_KEY');
    const model = s.model || FALLBACK_MODEL;
    const parts = [{ text: 'IELTS Speaking test recording. Answers follow in order.' }];
    items.forEach((it, i) => {
      parts.push({ text: `\nAnswer ${i + 1} — Part ${it.part}. Question: ${it.q} (speaking time ${Math.round(it.seconds)} s)` });
      parts.push({ inline_data: { mime_type: it.audio.mime, data: it.audio.data } });
    });
    const body = {
      system_instruction: { parts: [{ text: SPEAKING_RUBRIC }] },
      contents: [{ role: 'user', parts }],
      generationConfig: { temperature: 0.2, responseMimeType: 'application/json' }
    };
    const r = await fetch(`${BASE}/${model}:generateContent`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': s.apiKey }, body: JSON.stringify(body)
    });
    if (!r.ok) throw new Error(await errText(r));
    const j = await r.json();
    const txt = ((((j.candidates || [])[0] || {}).content || {}).parts || []).map(p => p.text || '').join('').trim();
    if (!txt) throw new Error('Пустой ответ модели. Попробуйте ещё раз.');
    return parseJSON(txt);
  }

  function parseJSON(t) {
    t = t.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/i, '').trim();
    try { return JSON.parse(t); }
    catch (e) {
      const a = t.indexOf('{'), b = t.lastIndexOf('}');
      if (a >= 0 && b > a) return JSON.parse(t.slice(a, b + 1));
      throw new Error('Не удалось прочитать ответ ИИ. Попробуйте ещё раз.');
    }
  }

  function countWords(t) {
    const m = String(t || '').trim().match(/[A-Za-z0-9À-ɏ]+(?:['’-][A-Za-z0-9]+)*/g);
    return m ? m.length : 0;
  }

  /* IELTS-style Writing overall: Task 2 counts double */
  function writingOverall(b1, b2) {
    const raw = (b1 + 2 * b2) / 3;
    return Math.round(raw * 2) / 2;
  }

  window.AI = { listModels, checkEssay, checkSpeaking, countWords, writingOverall };
})();
