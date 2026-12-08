'use strict';
/* Lingora – Lernstand, Wiederholungsplan (Spaced Repetition), Antwortprüfung, Sprache */
/* Lernstand pro Profil: Jedes Profil ist eine eigene Datei im Daten-Repo, hier nur zwischengespeichert (offline, schneller Start) */
function dataKey() {
  try { const c = JSON.parse(localStorage.getItem('lg.sync') || '{}'); if (c.repo && c.profile && c.file) return 'lg.data@' + c.repo + '/' + c.file; } catch (e) { /* egal */ }
  return 'lg.data';
}
const DEF_PREFS = { newPerDay: 10, goal: 30, typing: true, rate: 0.95, voice: '', accent: 'en-GB', decks: ['alltag', 'bibel', 'namen', 'phrasal'], m: 0 };

function emptyState() { return { v: 1, srs: {}, own: {}, gram: {}, read: {}, days: {}, prefs: Object.assign({}, DEF_PREFS), tomb: {} }; }
function loadState() {
  try {
    const s = JSON.parse(localStorage.getItem(dataKey()) || 'null');
    if (s && s.srs) { const e = emptyState(); Object.keys(e).forEach(k => { if (s[k] === undefined) s[k] = e[k]; }); s.prefs = Object.assign({}, DEF_PREFS, s.prefs); migratePrefs(s.prefs); return s; }
  } catch (e) { /* kaputt → neu */ }
  return emptyState();
}
/* Neue Stapel einmalig einschalten (Stapel-Version in prefs.deckV) */
function migratePrefs(P) {
  if ((P.deckV || 1) >= 2) return;
  if (Array.isArray(P.decks) && P.decks.indexOf('namen') < 0) P.decks = P.decks.concat(['namen']);
  P.deckV = 2; P.m = Date.now();
}
let S = loadState();
function persist() { try { localStorage.setItem(dataKey(), JSON.stringify(S)); } catch (e) { /* voll/privat */ } }
function save() { persist(); if (typeof Sync !== 'undefined') Sync.onSave(); }

const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clone = x => JSON.parse(JSON.stringify(x));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- Tage ---------- */
const pad = n => String(n).padStart(2, '0');
const isoDay = (d = new Date()) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const dayNum = (iso = isoDay()) => { const [y, m, d] = iso.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / 864e5); };
const today = () => dayNum();
function addXp(n, kind) {
  const k = isoDay(), d = S.days[k] = S.days[k] || { xp: 0, cards: 0, ex: 0, m: 0 };
  d.xp += n; if (kind) d[kind] = (d[kind] || 0) + 1; d.m = Date.now();
}
function streak() {
  let n = 0, d = new Date();
  const has = k => S.days[k] && S.days[k].xp > 0;
  if (!has(isoDay(d))) d.setDate(d.getDate() - 1);   /* heute noch nichts? dann zählt bis gestern */
  while (has(isoDay(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
const xpToday = () => (S.days[isoDay()] || {}).xp || 0;
/* Tagesrunde heute abgeschlossen? (Vermerk am Tag, wird mitsynchronisiert) */
const dailyDoneToday = () => !!(S.days[isoDay()] || {}).daily;
function markDailyDone() { const k = isoDay(), d = S.days[k] = S.days[k] || { xp: 0, cards: 0, ex: 0, m: 0 }; d.daily = 1; d.m = Date.now(); }

/* ---------- Karten ---------- */
function allCards() {
  return CARDS.concat(Object.keys(S.own).map(k => S.own[k]).map(o => ({ id: o.id, deck: 'own', en: o.en, de: o.de, ex: o.ex || '' })));
}
function cardById(id) { return CARD[id] || (S.own[id] ? Object.assign({ deck: 'own' }, S.own[id]) : null); }
const stateOf = id => S.srs[id] || null;
function status(id) {
  const s = stateOf(id);
  if (!s) return 'new';
  if (s.sus) return 'hidden';
  if (s.ivl >= 21) return 'known';
  return 'learning';
}
function activeDecks() { return (S.prefs.decks || []).concat(['own']); }
function dueCards() {
  const t = today();
  return allCards().filter(c => { const s = stateOf(c.id); return s && !s.sus && s.due <= t; })
    .sort((a, b) => stateOf(a.id).due - stateOf(b.id).due);
}
function newToday() { const k = isoDay(); return Object.keys(S.srs).filter(id => S.srs[id].first === k).length; }
function newCards(limit) {
  const left = Math.max(0, (limit === undefined ? S.prefs.newPerDay : limit) - newToday());
  const act = activeDecks();
  /* Stapel abwechselnd mischen, damit nicht nur ein Thema kommt */
  const per = act.map(d => allCards().filter(c => c.deck === d && !stateOf(c.id)));
  const out = [];
  for (let i = 0; out.length < left && per.some(p => p.length); i++) { const p = per[i % per.length]; if (p.length) out.push(p.shift()); }
  return out;
}

/* Bewertung: 0 Nochmal, 1 Schwer, 2 Gut, 3 Leicht (vereinfachtes SM-2) */
function preview(id, g) {
  const s = stateOf(id) || { ivl: 0, ease: 2.5, reps: 0 };
  if (g === 0) return 0;
  if (!s.reps) return g === 1 ? 0 : g === 2 ? 1 : 4;   /* neu + „Schwer“: kommt in dieser Runde nochmal */
  if (!s.ivl) return g === 1 ? 1 : g === 2 ? 2 : 4;   /* zweiter Anlauf in derselben Runde */
  if (g === 1) return Math.max(1, Math.round(s.ivl * 1.2));
  if (g === 2) return Math.max(s.ivl + 1, Math.round(s.ivl * s.ease));
  return Math.max(preview(id, 2) + 1, Math.round(s.ivl * s.ease * 1.3));
}
function grade(id, g) {
  const t = today(), first = !stateOf(id);
  const s = stateOf(id) || { ivl: 0, ease: 2.5, reps: 0, lapses: 0, first: isoDay() };
  const ivl = preview(id, g);
  if (g === 0) { s.lapses = (s.lapses || 0) + (s.reps ? 1 : 0); s.reps = 0; s.ease = Math.max(1.3, s.ease - 0.2); }
  else { s.reps++; s.ease = Math.max(1.3, s.ease + (g === 1 ? -0.15 : g === 3 ? 0.15 : 0)); }
  s.ivl = ivl; s.due = t + ivl; s.last = t; s.m = Date.now();
  if (first) s.first = isoDay();
  S.srs[id] = s;
  addXp(1, 'cards');
  save();
}
const fmtIvl = d => d <= 0 ? 'gleich' : d === 1 ? '1 Tag' : d < 30 ? d + ' Tage' : d < 365 ? Math.round(d / 30) + ' Mon.' : (d / 365).toFixed(1).replace('.', ',') + ' J.';

/* ---------- Antworten prüfen (tolerant) ---------- */
const normalize = s => String(s || '').toLowerCase()
  .replace(/[’‘`´]/g, "'").replace(/[.,!?;:"“”()…–-]/g, ' ')
  .replace(/\b(i'm)\b/g, 'i am').replace(/\b(you|we|they)'re\b/g, '$1 are').replace(/\b(he|she|it|that|there)'s\b/g, '$1 is')
  .replace(/\b(\w+)'ve\b/g, '$1 have').replace(/\b(\w+)'ll\b/g, '$1 will').replace(/\b(\w+)'d\b/g, '$1 would')
  .replace(/\bcan't\b/g, 'cannot').replace(/\bwon't\b/g, 'will not').replace(/\b(\w+)n't\b/g, '$1 not')
  .replace(/\s+/g, ' ').trim();
function lev(a, b) {
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}
/* → 'ok' | 'typo' | 'wrong' */
function check(input, answers, strict) {
  const x = normalize(input);
  if (!x) return 'wrong';
  let best = Infinity;
  for (const a of answers) {
    const y = normalize(a);
    if (x === y) return 'ok';
    if (strict) continue;
    const strip = s => s.replace(/^to /, '').replace(/^(the|a|an) /, '');
    if (strip(x) === strip(y)) return 'ok';
    best = Math.min(best, lev(strip(x), strip(y)) / Math.max(4, strip(y).length));
  }
  return !strict && best <= 0.15 ? 'typo' : 'wrong';
}
/* Deutsche Bedeutung prüfen: jede durch Komma/Semikolon getrennte Bedeutung zählt */
function deAnswers(de) {
  return de.replace(/\(.*?\)/g, '').split(/[;,/]/).map(s => s.trim()).filter(Boolean);
}
/* Englische Antworten aus der Karte (ohne Klammern; „to“ optional) */
function enAnswers(en) { return en.replace(/\s*\([^)]*\)/g, '').split(/\s*[;/]\s*/).map(s => s.trim()).filter(Boolean); }

/* ---------- Wortsuche für Texte ---------- */
let LEX = null, PART = null;
function lexicon() {
  if (LEX) return LEX;
  LEX = {}; PART = {};
  allCards().forEach(c => {
    const key = c.en.toLowerCase().replace(/\s*\([^)]*\)/g, '').replace(/^to /, '').trim();
    if (!LEX[key]) LEX[key] = c;
  });
  /* Teilwörter aus kurzen Fachbegriffen (z. B. „undeserved“ aus „undeserved kindness“) – nur als Hinweis „kommt vor in“ */
  const STOP = /^(the|and|with|from|into|over|that|this|your|their|have|been|someone|something|one's|oneself|about|after|under|other|great|good|last|high|work|life|love|land|time|days|meeting|news|most|lord|man)$/;
  allCards().forEach(c => {
    if (c.deck === 'phrasal' || c.deck === 'idioms' || c.en.split(' ').length > 3) return;
    c.en.toLowerCase().replace(/^to /, '').split(/[\s\/,()]+/).forEach(p => {
      p = p.replace(/[^a-z'-]/g, '');
      if (p.length >= 4 && !STOP.test(p) && !LEX[p] && !PART[p]) PART[p] = c;
    });
  });
  return LEX;
}
function resetLexicon() { LEX = null; PART = null; PHRASES = null; }
function wordForms(word) {
  const w = word.toLowerCase().replace(/[’']s$/, '').replace(/[^a-z'-]/g, '');
  if (!w) return [];
  const cands = [w];
  if (w.endsWith('ies')) cands.push(w.slice(0, -3) + 'y');
  if (w.endsWith('es')) cands.push(w.slice(0, -2));
  if (w.endsWith('s')) cands.push(w.slice(0, -1));
  if (w.endsWith('ed')) { cands.push(w.slice(0, -2), w.slice(0, -1)); if (/(.)\1ed$/.test(w)) cands.push(w.slice(0, -3)); }
  if (w.endsWith('ing')) { cands.push(w.slice(0, -3), w.slice(0, -3) + 'e'); if (/(.)\1ing$/.test(w)) cands.push(w.slice(0, -4)); }
  if (w.endsWith('ly')) cands.push(w.slice(0, -2));
  return cands;
}
/* genaue Karte zu einem Wort im Text */
function lookup(word) { const L = lexicon(); for (const c of wordForms(word)) if (L[c]) return L[c]; return null; }
/* Wort ist Teil eines Begriffs (z. B. „loyal“ → „loyal love“) */
function lookupPart(word) { lexicon(); for (const c of wordForms(word)) if (PART[c]) return PART[c]; return null; }

/* ---------- Wörter aus einem Text (Lesehilfe: „auf einmal lernen“) ---------- */
/* Grundwortschatz bis etwa A2: gilt als bekannt und wird nicht als „fehlt“ gemeldet */
const COMMON = new Set(('a about above across after again against all almost alone along already also although always am among an and another any anyone anything are area around as ask asked at away back bad be became because become been before began behind being believe below best better between big both bring brought but buy by call called came can cannot car care carry case cause certain change child children city clear close come comes coming could country course cut day days did different do does doing done door down during each early earth easy eat end enough even evening ever every everyone everything eye eyes face fact family far father feel feet felt few find first five follow food for found four free friend friends from full gave get gets getting give given go goes going gone good got great group grow had half hand hands happen happened hard has have having he head hear heard heart help her here herself high him himself his home hope house how however hundred i if important in inside into is it its itself just keep kept kind knew know known land large last later learn least leave left less let life light like little live lived long look looked looking lot love made make makes making man many may me mean means men might mind money more morning most mother much must my myself name near need needed never new next night no not nothing now number of off often old on once one only open or other others our out over own part people perhaps person place play point put question quite ran rather read real really right room run said same saw say says school second see seemed seen set several shall she should show side since small so some someone something sometimes soon start started still stood stop such sure take taken tell than thank thanks that the their them themselves then there these they thing things think this those though thought three through time times to today together told too took toward towards tried true try trying turn two under understand until up upon us use used very want wanted was water way we week weeks well went were what when where whether which while who whole whom whose why will with within without woman women word words work world would write wrote year years yes yet you young your yourself yourselves also each ago ah oh okay ok mr mrs ms dear lord god jesus christ ' +
  'am pm let lets hello hi bye goodbye please sorry thank yes no shall unto thee thou thy ye hath doth said says saying ' +
  'slow fast hold save forever wait watch walk talk sit open close win lose miss pay sell send sleep wake wear fly drive ride swim sing laugh cry smile fight kill die born dead alive ' +
  'happy sad angry tired hungry sick ill fine nice beautiful pretty hot cold warm cool wet dry clean dirty rich poor cheap strong weak heavy short tall low deep wide quick quickly slowly ' +
  'easily late usually maybe probably tomorrow yesterday tonight month red blue green yellow black white brown body hair arm arms leg legs foot nose mouth ear ears ' +
  'brother sister son daughter wife husband baby boy girl boys girls friend king queen people street road town village river sea sky sun moon star stars tree trees flower animal animals ' +
  'dog cat horse bird fish bread meat milk wine table chair bed window wall book letter paper picture story song game job office shop market hospital church ' +
  'morning afternoon spring summer autumn winter hour hours minute minutes moment ten twenty first last next fine okay already almost able afraid alone ' +
  'answer begin believe build carry catch choose climb cook count cross dream drink draw enjoy explain fill finish forget happen hate hurry join jump kiss knock lie lift listen ' +
  'marry meet move order pass pick plan pray pull push rain reach remember rest return rise send share shout sing smell sound speak spend stay study swim teach throw travel ' +
  'visit wash wish wonder worry whole wrong young sure simple special strange quiet poor own main less kind hard glad great free full far fair dark close busy bright').split(' '));
let PHRASES = null;
function phraseList() {
  if (PHRASES) return PHRASES;
  const IRR = { be: ['is', 'are', 'was', 'were', 'been', 'being'], get: ['got', 'gotten'], take: ['took', 'taken'], come: ['came'], give: ['gave', 'given'], make: ['made'],
    break: ['broke', 'broken'], go: ['went', 'gone', 'goes'], run: ['ran'], bring: ['brought'], keep: ['kept'], hold: ['held'], fall: ['fell', 'fallen'], find: ['found'],
    think: ['thought'], stand: ['stood'], hang: ['hung'], see: ['saw', 'seen'], tell: ['told'], speak: ['spoke', 'spoken'], bear: ['bore', 'borne'], lead: ['led'], draw: ['drew', 'drawn'], put: [], set: [], cut: [], let: [] };
  const forms = w => [w, w + 's', w + 'es', w + 'd', w + 'ed', w + 'ing', w.replace(/e$/, '') + 'ing', w.replace(/y$/, 'ies'), w.replace(/y$/, 'ied')].concat(IRR[w] || []);
  PHRASES = [];
  allCards().forEach(c => {
    const p = c.en.toLowerCase().replace(/\s*\([^)]*\)/g, '').replace(/^to /, '').replace(/[’]/g, "'").replace(/[^a-z' -]/g, ' ').replace(/\s+/g, ' ').trim();
    const ws = p.split(' ');
    if (ws.length < 2 || /\b(someone|something|one's|oneself|someone's|your|yourself)\b/.test(p)) return;
    PHRASES.push({ c, variants: Array.from(new Set(forms(ws[0]))).map(f => ' ' + [f].concat(ws.slice(1)).join(' ') + ' ') });
  });
  return PHRASES;
}
/* → { cards: [Karte, …] in Textreihenfolge, unknown: ['wort', …] }
   Teile längerer Begriffe zählen nicht extra („love“ in „loyal love“), außer sie kommen auch allein vor. */
function textWords(text) {
  const norm = ' ' + text.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z' -]+/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
  const occ = [];   /* { c, a, b } = Karte und Bereich im normalisierten Text */
  phraseList().forEach(p => p.variants.forEach(v => { for (let i = norm.indexOf(v); i >= 0; i = norm.indexOf(v, i + 1)) occ.push({ c: p.c, a: i + 1, b: i + v.length - 1 }); }));
  norm.replace(/[a-z'-]+/g, (w, i) => {
    const c = lookup(w);
    if (c && !wordForms(w).some(f => COMMON.has(f))) occ.push({ c, a: i, b: i + w.length });
    return w;
  });
  const inside = o => occ.some(x => x !== o && x.c.id !== o.c.id && x.a <= o.a && x.b >= o.b && (x.b - x.a) > (o.b - o.a));
  const first = new Map(), covered = new Set();
  occ.filter(o => !inside(o)).forEach(o => {
    if (!first.has(o.c.id) || o.a < first.get(o.c.id).a) first.set(o.c.id, o);
    norm.slice(o.a, o.b).split(' ').forEach(w => covered.add(w));
  });
  const unknown = [];
  let sentenceStart = true;
  text.replace(/[’‘]/g, "'").split(/\s+/).forEach(tok => {
    const m = tok.match(/^[^A-Za-z']*([A-Za-z'-]+)/);
    if (m) {
      const w = m[1].replace(/^'+|'+$/g, ''), lw = w.toLowerCase();
      const isName = /^[A-Z]/.test(w) && !sentenceStart;
      if (lw.length >= 3 && !isName && !covered.has(lw) && !lookup(w) && !wordForms(lw).some(f => COMMON.has(f)) && unknown.indexOf(lw) < 0) unknown.push(lw);
    }
    if (tok) sentenceStart = /[.!?:"“]$/.test(tok);
  });
  return { cards: Array.from(first.values()).sort((a, b) => a.a - b.a).map(x => x.c), unknown };
}

/* ---------- Vorlesen (Text-to-Speech) ---------- */
const Speech = (() => {
  let voices = [];
  const load = () => { try { voices = speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang)); } catch (e) { voices = []; } };
  if ('speechSynthesis' in window) { load(); speechSynthesis.onvoiceschanged = load; }
  /* „Automatisch“ setzt bewusst keine Stimme, nur die Sprache: Dann nimmt iOS/macOS die Stimme, die in den
     Systemeinstellungen für diese Sprache gewählt ist. Safari gibt Web-Apps die geladenen Premium-Stimmen
     nicht direkt frei: Sie tauchen zwar in der Liste auf, klingen aber wie die Standardstimme. */
  function pick() {
    const p = S.prefs;
    if (!p.voice) return null;
    if (!voices.length) load();
    return voices.find(v => v.voiceURI === p.voice) || null;
  }
  /* Für die Auswahlliste: pro Name nur ein Eintrag (die beste Fassung), Spaß- und Roboterstimmen ausgeblendet */
  function list(accent) {
    if (!voices.length) load();
    const best = new Map();
    voices.filter(v => v.lang.replace('_', '-') === accent).forEach(v => {
      const k = v.name.replace(/\s*\(.*\)\s*$/, '');
      const o = best.get(k);
      if (!o || quality(v) > quality(o)) best.set(k, v);
    });
    const all = [...best.values()];
    const good = all.filter(v => quality(v) > 0);
    const out = good.length ? good : all;
    const cur = S.prefs.voice && voices.find(v => v.voiceURI === S.prefs.voice);
    if (cur && !out.includes(cur)) out.push(cur);   /* die gewählte Stimme immer anzeigen */
    return out.sort((x, y) => quality(y) - quality(x) || x.name.localeCompare(y.name));
  }
  /* Apple nennt die Qualität nur in der voiceURI (com.apple.voice.premium.en-US.Ava), der Name ist oft nur „Ava“ */
  /* Apples Roboter- und Spaßstimmen (Eloquence, Novelty), die in Chrome/Safari nur am Namen zu erkennen sind */
  const TOY = /^(Eddy|Flo|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley|Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Good News|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Junior|Ralph|Fred|Kathy|Flüstern|Glocken|Gute Neuigkeiten|Schlechte Neuigkeiten|Seifenblasen|Spaßvogel|Monster|Orgel|Katrin|Ralf|Wackeln|Celli)(?![\w-])/i;   /* englische und deutsche Systemnamen */
  function quality(v) {
    const s = (v.voiceURI || '') + ' ' + v.name;
    return /premium/i.test(s) ? 3 : /enhanced|natural|neural/i.test(s) ? 2 : /eloquence|novelty|com\.apple\.speech\.synthesis/i.test(s) || TOY.test(v.name) ? 0 : 1;
  }
  const qualityLabel = v => ['', '', ' (Erweitert)', ' (Premium)'][quality(v)];
  function say(text, opt) {
    if (!('speechSynthesis' in window)) { if (typeof toast === 'function') toast('Vorlesen wird hier nicht unterstützt'); return null; }
    const busy = speechSynthesis.speaking || speechSynthesis.pending;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(String(text).replace(/\s*\([^)]*\)/g, ''));
    const v = pick(); if (v) u.voice = v;
    u.lang = v ? v.lang : S.prefs.accent;
    u.rate = (opt && opt.rate) || S.prefs.rate || 0.95;
    if (opt && opt.onend) u.onend = opt.onend;
    if (opt && opt.onboundary) u.onboundary = opt.onboundary;
    if (busy) setTimeout(() => speechSynthesis.speak(u), 80); else speechSynthesis.speak(u);
    return u;
  }
  const stop = () => { try { speechSynthesis.cancel(); } catch (e) { /* egal */ } };
  return { say, stop, quality, qualityLabel, list, voices: () => { load(); return voices; } };
})();

/* ---------- Spracherkennung (wo verfügbar) ---------- */
const Listen = (() => {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let rec = null;
  function start(onResult, onEnd) {
    if (!SR) return false;
    try {
      rec = new SR();
      rec.lang = S.prefs.accent || 'en-GB';
      rec.interimResults = true; rec.maxAlternatives = 3; rec.continuous = false;
      rec.onresult = e => { const r = e.results[e.results.length - 1]; onResult([...r].map(a => a.transcript), r.isFinal); };
      rec.onerror = () => { onEnd && onEnd(true); };
      rec.onend = () => { onEnd && onEnd(false); };
      rec.start();
      return true;
    } catch (e) { return false; }
  }
  const stop = () => { try { rec && rec.stop(); } catch (e) { /* egal */ } };
  return { supported: !!SR, start, stop };
})();
/* Gesprochenes mit Zielsatz vergleichen: welche Wörter wurden getroffen? */
function compareSpeech(target, said) {
  const words = target.split(/\s+/);
  const heard = normalize(said).split(' ');
  const used = new Array(heard.length).fill(false);
  let hit = 0;
  const marks = words.map(w => {
    const n = normalize(w).split(' ');
    const ok = n.every(p => { const i = heard.findIndex((h, k) => !used[k] && (h === p || lev(h, p) <= (p.length > 5 ? 1 : 0))); if (i >= 0) { used[i] = true; return true; } return false; });
    if (ok) hit++;
    return { w, ok };
  });
  return { marks, score: Math.round(hit / words.length * 100) };
}

/* ---------- Text mit einfacher Formatierung ---------- */
function rich(src) {
  return String(src || '').split('\n').map(l => {
    const t = esc(l.trim()).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\*([^*]+)\*/g, '<i>$1</i>');
    if (!t) return '';
    if (/^- /.test(l.trim())) return '<li>' + t.slice(2) + '</li>';
    return '<p>' + t + '</p>';
  }).join('').replace(/(<li>.*?<\/li>)+/g, m => '<ul>' + m + '</ul>');
}
