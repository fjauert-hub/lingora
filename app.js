'use strict';
/* Lingora – Oberfläche */
const $ = s => document.querySelector(s);
const ic = n => Icons.svg(n);
const VERSION = 'Lingora v11';
const UI = { view: 'today', deckQ: '', readerSel: null };
try { const v = localStorage.getItem('lg.ui.view'); if (v) UI.view = v; } catch (e) { /* privat */ }
/* Unterwegs-Modus (nur auf diesem Gerät): keine Hör- und Sprechaufgaben, nichts wird von selbst vorgelesen */
const Quiet = {
  until() { try { return +localStorage.getItem('lg.quiet') || 0; } catch (e) { return 0; } },
  on() { return this.until() > Date.now(); },
  set(ms) { try { if (ms) localStorage.setItem('lg.quiet', String(ms)); else localStorage.removeItem('lg.quiet'); } catch (e) { /* privat */ } }
};
const QUIET_ALWAYS = 4102444800000;   /* bis man ihn ausschaltet */
const autoSay = (t, o) => { if (!Quiet.on()) Speech.say(t, o); };
/* Hören/Sprechen in der laufenden Übung durch Übersetzungen ersetzen */
function quietReplace() {
  const used = new Set(SES.tasks.filter(x => x.k === 'trans').map(x => x.i));
  const pool = shuffle(TRANSLATE.map((x, i) => i).filter(i => !used.has(i)));
  for (let k = SES.i; k < SES.tasks.length; k++) {
    const x = SES.tasks[k];
    if (x.k === 'dict' || x.k === 'speak') SES.tasks[k] = pool.length ? { k: 'trans', i: pool.pop() } : null;
  }
  SES.tasks = SES.tasks.filter(Boolean);
}
const quietBtn = kind => Quiet.on() ? '' : '<button class="quietbtn" data-act="quiet1h">' + ic(kind === 'speak' ? 'mic' : 'ear') + (kind === 'speak' ? 'Gerade nicht sprechen' : 'Gerade nicht hören') + '<small>1 Stunde</small></button>';
const wide = () => matchMedia('(min-width: 760px)').matches;

/* ---------- Hinweis & Sheet ---------- */
let toastTimer = null;
function toast(msg, label, fn) {
  const t = $('#toast'); t.textContent = msg; t.hidden = false;
  const hide = () => { clearTimeout(toastTimer); t.classList.remove('show'); toastTimer = setTimeout(() => { t.hidden = true; }, 350); };
  if (label && fn) { const b = document.createElement('button'); b.className = 'toast-act'; b.textContent = label; b.addEventListener('click', e => { e.stopPropagation(); hide(); fn(); }); t.appendChild(b); }
  requestAnimationFrame(() => t.classList.add('show'));
  clearTimeout(toastTimer); toastTimer = setTimeout(hide, label ? 5000 : 2600);
}
function openSheet(html, cls) {
  const sh = $('#sheet');
  $('#sheetBody').innerHTML = '<button class="close" data-act="close" aria-label="Schließen">' + ic('xmark') + '</button>' + html;
  sh.className = (cls || '') + (wide() ? ' modal' : ''); sh.hidden = false;
  $('#sheet .panel').scrollTop = 0;
  requestAnimationFrame(() => sh.classList.add('open'));
}
function closeSheet() {
  const sh = $('#sheet'); if (sh.hidden) return;
  sh.classList.remove('open'); Speech.stop(); UI.fromDeck = null;
  setTimeout(() => { if (!sh.classList.contains('open')) { sh.hidden = true; $('#sheetBody').innerHTML = ''; } }, 380);
}
const sheetOpen = () => !$('#sheet').hidden && $('#sheet').classList.contains('open');

/* ---------- Bausteine ---------- */
const deckOf = id => DECKS.find(d => d.id === id) || { id: 'own', name: 'Eigene Wörter', icon: 'pencil', color: 'green', cards: [] };
const ownCards = () => Object.keys(S.own).map(k => Object.assign({ deck: 'own' }, S.own[k]));
const cardsOf = id => id === 'own' ? ownCards() : deckOf(id).cards;
const speakBtn = (text, cls) => '<button class="spk ' + (cls || '') + '" data-act="say" data-t="' + esc(text) + '" aria-label="Vorlesen">' + ic('speaker') + '</button>';
function ring(p, label, cls) {
  const r = 26, c = 2 * Math.PI * r, v = Math.max(0, Math.min(1, p));
  return '<div class="ring ' + (cls || '') + '"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="' + r + '" class="bgc"/><circle cx="32" cy="32" r="' + r + '" class="fgc" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + (c * (1 - v)).toFixed(1) + '"/></svg><span>' + label + '</span></div>';
}
function bar(parts) {
  const total = parts.reduce((s, p) => s + p[0], 0) || 1;
  return '<div class="pbar">' + parts.map(p => '<i class="' + p[1] + '" style="width:' + (p[0] / total * 100).toFixed(1) + '%"></i>').join('') + '</div>';
}
function deckStats(id) {
  const cs = cardsOf(id); let n = 0, l = 0, k = 0, d = 0; const t = today();
  cs.forEach(c => { const st = status(c.id); if (st === 'new') n++; else if (st === 'known') k++; else if (st === 'learning') l++; const s = stateOf(c.id); if (s && !s.sus && s.due <= t) d++; });
  return { n, l, k, d, total: cs.length };
}
const greeting = () => { const h = new Date().getHours(); return h < 11 ? 'Guten Morgen' : h < 18 ? 'Hallo' : 'Guten Abend'; };
function seeded(arr, salt) { if (!arr.length) return null; let h = 0; const s = isoDay() + salt; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return arr[h % arr.length]; }
function weakestTopic() {
  return GRAMMAR.map(g => ({ g, s: S.gram[g.id] })).sort((a, b) => {
    const pa = a.s ? a.s.correct / Math.max(1, a.s.done) : -1, pb = b.s ? b.s.correct / Math.max(1, b.s.done) : -1;
    const da = a.s ? a.s.done : 0, db = b.s ? b.s.done : 0;
    return (da === 0) - (db === 0) ? (db === 0) - (da === 0) : pa - pb;
  })[0].g;
}
function nextTopic() { return GRAMMAR.find(g => !S.gram[g.id]) || weakestTopic(); }

/* ================= Profile & Einrichtung =================
   Lernstand liegt immer im privaten Repo: profile/<Name>.json. Auf dem Gerät nur ein Zwischenspeicher pro Profil. */
const PROFILE_COLORS = ['#007aff', '#ff2d55', '#34c759', '#ff9500', '#af52de', '#30b0c7', '#5856d6', '#a2845e'];
function avatar(name, size) {
  let h = 0; for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return '<span class="avatar" style="--c:' + PROFILE_COLORS[h % PROFILE_COLORS.length] + (size ? ';--s:' + size + 'px' : '') + '">' + esc((name.trim()[0] || '?').toUpperCase()) + '</span>';
}
const needsSetup = () => !Sync.enabled() && !UI.setupLater;
/* UI.setup: { step: 'connect' | 'pick', repo, token, list, legacy, busy, err, switching } */
function setupHtml() {
  const st = UI.setup || (UI.setup = { step: Sync.cfg().repo && Sync.cfg().token ? 'pick' : 'connect', repo: Sync.cfg().repo, token: Sync.cfg().token });
  if (st.step === 'pick' && !st.list && !st.busy && !st.err) setTimeout(loadProfiles, 0);
  let h = '<div class="setup">';
  if (st.step === 'connect') {
    h += '<div class="setup-head">' + ic('sync') + '<h2>Lernstand sichern</h2><p>Lingora speichert deinen Lernstand in deinem privaten GitHub-Repo. So geht nichts verloren, und mehrere Personen können eigene Profile haben.</p></div>' +
      '<div class="card form"><label class="field-label" for="syRepo">Privates Repo</label><input id="syRepo" type="text" placeholder="name/lingora-daten" autocapitalize="off" autocorrect="off" spellcheck="false" value="' + esc(st.repo || '') + '">' +
      '<label class="field-label" for="syTok">Token</label><input id="syTok" type="password" placeholder="github_pat_…" autocomplete="off" value="' + esc(st.token || '') + '">' +
      (st.err ? '<p class="setup-err">' + esc(st.err) + '</p>' : '') +
      '<button class="btn primary full" data-act="setupconnect"' + (st.busy ? ' disabled' : '') + '>' + ic('link') + (st.busy ? 'Verbinde …' : 'Verbinden') + '</button></div>' +
      '<p class="note">Fine-grained Token nur für dieses Repo mit „Contents: Read and write“. Der Token bleibt auf diesem Gerät.</p>' +
      (Sync.enabled() || st.switching ? '<button class="linkbtn" data-act="setupcancel">Abbrechen</button>' : '<button class="linkbtn" data-act="setuplater">Später einrichten</button>');
  } else {
    h += '<div class="setup-head">' + ic('person') + '<h2>Wer lernt?</h2><p>Wähle dein Profil. Jedes Profil hat seinen eigenen Lernstand.</p></div>';
    if (st.busy) h += '<div class="card"><p class="note center">Lade Profile …</p></div>';
    else if (st.err) h += '<div class="card"><p class="setup-err">' + esc(st.err) + '</p><button class="btn full" data-act="setupreload">' + ic('sync') + 'Nochmal versuchen</button></div>';
    else if (st.list) {
      const cur = Sync.cfg().profile;
      h += '<div class="list">' + st.list.map(p => '<button class="lrow act" data-act="setuppick" data-v="' + esc(p.path) + '" data-n="' + esc(p.name) + '">' + avatar(p.name) +
        '<span class="grow">' + esc(p.name) + (p.name === cur && Sync.enabled() ? '<small>aktuelles Profil</small>' : '') + '</span>' + ic('chevRight') + '</button>').join('') +
        (st.legacy && !st.list.length ? '<button class="lrow act" data-act="setuplegacy">' + ic('undo') + '<span class="grow">Bisherigen Lernstand übernehmen<small>' + esc(st.legacy) + ' wird als neues Profil gespeichert</small></span>' + ic('chevRight') + '</button>' : '') +
        '</div>' +
        '<div class="card form"><label class="field-label" for="newProf">Neues Profil</label><input id="newProf" type="text" placeholder="Vorname" maxlength="40" autocomplete="off">' +
        '<button class="btn full" data-act="setupnew">' + ic('plus') + 'Profil anlegen</button></div>' +
        (st.legacy && st.list.length ? '<p class="note">Die alte Datei ' + esc(st.legacy) + ' ist noch im Repo. <button class="inlinelink" data-act="setuplegacy">Als weiteres Profil übernehmen</button></p>' : '');
    }
    h += '<button class="linkbtn" data-act="' + (Sync.enabled() ? 'setupcancel' : 'setupback') + '">' + (Sync.enabled() ? 'Abbrechen' : 'Anderes Repo oder anderen Token verwenden') + '</button>';
  }
  return h + '</div>';
}
function setupRender() { if (UI.view === 'me' || needsSetup() || (UI.setup && UI.setup.switching)) render(); }
async function loadProfiles() {
  const st = UI.setup; if (!st) return;
  st.busy = true; st.err = ''; setupRender();
  try { const r = await Sync.listProfiles(st.repo, st.token); st.list = r.list; st.legacy = r.legacy; }
  catch (e) { st.err = e && e.message === 'Failed to fetch' ? 'Keine Verbindung zu GitHub' : (e && e.message) || 'Fehler'; }
  st.busy = false; setupRender();
}
/* Profil aktivieren: alten Stand noch hochladen, dann den Zwischenspeicher des neuen Profils laden und synchronisieren */
async function activateProfile(name, path) {
  const st = UI.setup, first = !Sync.cfg().profile;
  if (Sync.enabled()) { try { await Sync.now(false); } catch (e) { /* offline: bleibt im Zwischenspeicher */ } }
  Sync.choose(st.repo, st.token, name, path);
  /* Lernstand von vor den Profilen auf diesem Gerät nicht verlieren */
  if (first) {
    try {
      const old = JSON.parse(localStorage.getItem('lg.data') || 'null');
      if (old && old.srs && Object.keys(old.srs).length && !localStorage.getItem(dataKey()) &&
        confirm('Auf diesem Gerät gibt es schon einen Lernstand (' + Object.keys(old.srs).length + ' Karten). In das Profil „' + name + '“ übernehmen?')) localStorage.setItem(dataKey(), JSON.stringify(old));
    } catch (e) { /* egal */ }
  }
  S = loadState(); resetLexicon();
  UI.setup = null; UI.setupLater = false; UI.view = 'today';
  render();
  await Sync.now(false);
  render();
  toast('Hallo ' + name + '!');
}
function setupAct(a, el) {
  const st = UI.setup;
  switch (a) {
    case 'setupconnect': {
      const repo = $('#syRepo').value.trim().replace(/^https?:\/\/github\.com\//, '').replace(/\.git$/, '').replace(/\/$/, ''), tok = $('#syTok').value.trim();
      st.repo = repo; st.token = tok;
      if (!/^[\w.-]+\/[\w.-]+$/.test(repo) || !tok) { st.err = 'Bitte Repo (name/repo) und Token eingeben'; setupRender(); return; }
      st.busy = true; st.err = ''; setupRender();
      Sync.test(repo, tok).then(r => {
        if (!r.private) toast('Achtung: Das Repo ist öffentlich');
        st.busy = false; st.step = 'pick'; st.list = null; setupRender();
      }).catch(err => { st.busy = false; st.err = err.message === 'Failed to fetch' ? 'Keine Verbindung zu GitHub' : err.message; setupRender(); });
      return;
    }
    case 'setuplater': UI.setupLater = true; UI.setup = null; render(); toast('Ohne Sync wird nur auf diesem Gerät gespeichert'); return;
    case 'setupcancel': UI.setup = null; render(); return;
    case 'setupback': st.step = 'connect'; st.list = null; st.err = ''; setupRender(); return;
    case 'setupreload': st.err = ''; st.list = null; loadProfiles(); return;
    case 'setuppick': activateProfile(el.dataset.n, el.dataset.v); return;
    case 'setupnew': {
      const name = Sync.cleanName($('#newProf').value);
      if (!name) { toast('Bitte einen Namen eingeben'); return; }
      if (st.list.some(p => p.name.toLowerCase() === name.toLowerCase())) { toast('Das Profil „' + name + '“ gibt es schon'); return; }
      activateProfile(name, Sync.pathOf(name));
      return;
    }
    case 'setuplegacy': {
      const name = Sync.cleanName(prompt('Wie soll das Profil heißen?', '') || '');
      if (!name) return;
      st.busy = true; setupRender();
      Sync.copyTo(st.repo, st.token, st.legacy, name).then(path => { st.busy = false; activateProfile(name, path); })
        .catch(err => { st.busy = false; st.err = err.message; setupRender(); });
      return;
    }
  }
}

/* ---------- Rendern ---------- */
const TITLES = { today: 'Heute', vocab: 'Vokabeln', practice: 'Üben', read: 'Lesen', me: 'Ich' };
function render() {
  try { localStorage.setItem('lg.ui.view', UI.view); } catch (e) { /* privat */ }
  document.querySelectorAll('button[data-view]').forEach(b => b.classList.toggle('active', b.dataset.view === UI.view));
  const setup = needsSetup() || (UI.setup && UI.setup.switching);
  $('#title').textContent = setup ? (Sync.enabled() ? 'Profil wechseln' : 'Willkommen') : TITLES[UI.view];
  $('#sub').textContent = setup ? '' : UI.view === 'today' ? new Intl.DateTimeFormat('de-DE', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date()) : '';
  const m = $('#main');
  m.innerHTML = setup ? setupHtml() : ({ today: todayHtml, vocab: vocabHtml, practice: practiceHtml, read: readHtml, me: meHtml })[UI.view]();
  m.scrollTop = 0; $('#top').classList.remove('scrolled');
  updateBadge(); syncUi();
}
function rerenderKeep() { if (needsSetup() || (UI.setup && UI.setup.switching)) return; const m = $('#main'), y = m.scrollTop; m.innerHTML = ({ today: todayHtml, vocab: vocabHtml, practice: practiceHtml, read: readHtml, me: meHtml })[UI.view](); m.scrollTop = y; updateBadge(); syncUi(); }
function updateBadge() {
  const n = dueCards().length;
  document.querySelectorAll('.due-badge').forEach(b => { b.textContent = n > 99 ? '99+' : n; b.hidden = !n; });
}

/* ---------- Heute ---------- */
function todayHtml() {
  const due = dueCards().length, nw = newCards().length, st = streak(), xp = xpToday(), goal = S.prefs.goal;
  const topic = nextTopic();
  /* Erledigt: Tagesrunde heute abgeschlossen, oder (vor diesem Vermerk) Tagesziel erreicht und nichts mehr fällig */
  const done = dailyDoneToday() || (xp >= goal && !due);
  let h = syncWarn() +
    '<div class="hero card"><div class="hero-top"><div><div class="hello">' + greeting() + (Sync.enabled() ? ', ' + esc(Sync.cfg().profile) : '') + '!</div>' +
    '<div class="streak">' + ic('flame') + '<b>' + st + '</b> ' + (st === 1 ? 'Tag' : 'Tage') + ' in Folge</div></div>' +
    ring(xp / goal, xp >= goal ? ic('check') : xp + '<small>/' + goal + '</small>', xp >= goal ? 'done' : '') + '</div>' +
    (done
      ? '<button class="btn tinted big full" data-act="daily">' + ic('check') + 'Tagesrunde erledigt</button>' +
        '<div class="hero-sub">' + (due || nw ? 'Tippen für eine weitere Runde · ' + [due ? due + ' Wiederholungen' : '', nw ? nw + ' neue Wörter' : ''].filter(Boolean).join(' · ') : 'Tippen für eine weitere Runde') + '</div></div>'
      : '<button class="btn primary big full" data-act="daily">' + ic('play') + 'Tagesrunde starten</button>' +
        '<div class="hero-sub">' + [due ? due + ' Wiederholungen' : '', nw ? nw + ' neue Wörter' : '', 'Grammatik: ' + esc(topic.title)].filter(Boolean).join(' · ') + '</div></div>');

  if (Quiet.on()) h += '<div class="card quietbar">' + ic('ear') + '<span class="grow">Unterwegs-Modus' + (Quiet.until() < QUIET_ALWAYS ? ' bis ' + new Date(Quiet.until()).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) : '') + '<small>Hören und Sprechen pausiert</small></span><button class="btn small" data-act="quietoff">Beenden</button></div>';
  const pool = CARDS.filter(c => activeDecks().indexOf(c.deck) >= 0);
  const w = seeded(pool, 'w');
  if (w) h += '<h2>Wort des Tages</h2><div class="card wotd"><div class="wotd-top"><div><div class="en">' + esc(w.en) + '</div><div class="de">' + esc(w.de) + '</div></div>' + speakBtn(w.en) + '</div>' +
    (w.ex ? '<div class="ex">' + esc(w.ex) + speakBtn(w.ex, 'small') + '</div>' : '') + '<div class="tagline"><span class="tag c-' + deckOf(w.deck).color + '">' + esc(deckOf(w.deck).name) + '</span></div></div>';

  h += '<div class="tiles">' +
    '<button class="tile c-blue" data-act="cards">' + ic('cards') + '<b>Vokabeln</b><small>' + (due ? due + ' fällig' : 'alles erledigt') + '</small></button>' +
    '<button class="tile c-purple" data-act="gram" data-v="' + topic.id + '">' + ic('puzzle') + '<b>Grammatik</b><small>' + esc(topic.short) + '</small></button>' +
    '<button class="tile c-teal" data-act="dictation">' + ic('ear') + '<b>Hören</b><small>Diktat</small></button>' +
    '<button class="tile c-orange" data-act="speak">' + ic('mic') + '<b>Sprechen</b><small>Nachsprechen</small></button></div>';

  const unread = TEXTS.find(t => !S.read[t.id]);
  if (unread) h += '<h2>Zum Lesen</h2><button class="card textcard" data-act="text" data-v="' + unread.id + '"><span class="tag c-' + (unread.topic === 'Bibel' ? 'purple' : 'blue') + '">' + esc(unread.topic) + '</span><b>' + esc(unread.title) + '</b><small>' + esc(unread.text.slice(0, 110)) + ' …</small></button>';
  h += '<a class="card linkcard" href="' + BIBLE_URL + '" target="_blank" rel="noopener">' + ic('book') + '<span class="grow"><b>Bibel auf Englisch lesen</b><small>Neue-Welt-Übersetzung auf jw.org. Abschnitte kannst du in die Lesehilfe kopieren.</small></span>' + ic('external') + '</a>';
  return h;
}

/* ---------- Vokabeln ---------- */
function vocabHtml() {
  let n = 0, l = 0, k = 0; allCards().forEach(c => { const s = status(c.id); if (s === 'new') n++; else if (s === 'known') k++; else if (s === 'learning') l++; });
  const due = dueCards().length;
  let h = '<div class="card vstats"><div class="vnums"><div><b>' + k + '</b><small>gekonnt</small></div><div><b>' + l + '</b><small>am Lernen</small></div><div><b>' + n + '</b><small>neu</small></div></div>' +
    bar([[k, 'k'], [l, 'l'], [n, 'n']]) +
    '<button class="btn primary full" data-act="cards">' + ic('cards') + (due ? due + ' Wiederholungen starten' : 'Neue Wörter lernen') + '</button></div>';
  h += '<h2>Stapel<small>aktive Stapel liefern neue Wörter</small></h2><div class="list">';
  DECKS.concat([deckOf('own')]).forEach(d => {
    const s = deckStats(d.id), on = activeDecks().indexOf(d.id) >= 0;
    h += '<div class="lrow deckrow"><button class="grow decklink" data-act="deck" data-v="' + d.id + '"><span class="sw c-' + d.color + '">' + ic(d.icon) + '</span><span class="dtxt"><b>' + esc(d.name) + '</b><small>' + s.total + ' Karten · ' + s.k + ' gekonnt' + (s.d ? ' · ' + s.d + ' fällig' : '') + '</small>' + bar([[s.k, 'k'], [s.l, 'l'], [s.n, 'n']]) + '</span></button>' +
      (d.id === 'own' ? '' : '<label class="switch" title="Aktiv"><input type="checkbox" data-deckon="' + d.id + '"' + (on ? ' checked' : '') + '><i></i></label>') + '</div>';
  });
  h += '</div><button class="btn add-wide" data-act="addword">' + ic('plus') + 'Eigenes Wort hinzufügen</button>';
  return h;
}
function deckSheet(id) {
  const d = deckOf(id), q = (UI.deckQ || '').toLowerCase();
  const list = cardsOf(id).filter(c => !q || (c.en + ' ' + c.de).toLowerCase().indexOf(q) >= 0);
  let h = '<h2 class="stitle"><span class="sw c-' + d.color + '">' + ic(d.icon) + '</span>' + esc(d.name) + '</h2>' + (d.desc ? '<p class="note">' + esc(d.desc) + '</p>' : '') +
    '<div class="row gap"><button class="btn small primary" data-act="cards" data-v="' + id + '">' + ic('play') + 'Diesen Stapel üben</button>' + (id === 'own' ? '<button class="btn small" data-act="addword">' + ic('plus') + 'Wort</button>' : '') + '</div>' +
    '<label class="searchfield">' + ic('search') + '<input id="deckQ" type="search" placeholder="Suchen" value="' + esc(UI.deckQ) + '" autocomplete="off"></label><div id="deckList">' + deckListHtml(list) + '</div>';
  return h;
}
function deckListHtml(list) {
  if (!list.length) return '<p class="note center">Keine Karten</p>';
  return '<div class="list">' + list.map(c => '<button class="lrow act wordrow" data-act="word" data-v="' + esc(c.id) + '"><i class="dot s-' + status(c.id) + '"></i><span class="grow"><b>' + esc(c.en) + '</b><small>' + esc(c.de) + '</small></span>' + ic('chevRight') + '</button>').join('') + '</div>';
}
function wordSheet(id) {
  const c = cardById(id); if (!c) return '';
  const s = stateOf(id), st = status(id);
  const label = { new: 'Neu', learning: 'Am Lernen', known: 'Gekonnt', hidden: 'Ausgeblendet' }[st];
  let h = (UI.fromDeck ? '<button class="backlink" data-act="deckback">' + ic('chevLeft') + esc(deckOf(UI.fromDeck).name) + '</button>' : '') +
    '<div class="wordsheet"><div class="tag c-' + deckOf(c.deck).color + '">' + esc(deckOf(c.deck).name) + '</div>' +
    '<div class="big-en">' + esc(c.en) + speakBtn(c.en) + '</div><div class="big-de">' + esc(c.de) + '</div>' +
    (c.ex ? '<div class="card ex">' + esc(c.ex) + speakBtn(c.ex, 'small') + '</div>' : '') +
    '<div class="card facts"><div><small>Status</small><b><i class="dot s-' + st + '"></i>' + label + '</b></div>' +
    (s && !s.sus ? '<div><small>Nächste Abfrage</small><b>' + (s.due <= today() ? 'heute' : 'in ' + fmtIvl(s.due - today())) + '</b></div>' : '') +
    (s && s.lapses ? '<div><small>Vergessen</small><b>' + s.lapses + '×</b></div>' : '') + '</div>' +
    '<div class="row gap wrap">' +
    (st === 'new' ? '<button class="btn small primary" data-act="learnword" data-v="' + esc(id) + '">' + ic('plus') + 'Zum Lernen vormerken</button>' : '') +
    (st === 'hidden' ? '<button class="btn small" data-act="unhide" data-v="' + esc(id) + '">Wieder einblenden</button>' : '<button class="btn small" data-act="hide" data-v="' + esc(id) + '">' + ic('eyeOff') + 'Ausblenden</button>') +
    (s ? '<button class="btn small" data-act="resetcard" data-v="' + esc(id) + '">' + ic('undo') + 'Zurücksetzen</button>' : '') +
    (c.deck === 'own' ? '<button class="btn small danger" data-act="delword" data-v="' + esc(id) + '">' + ic('trash') + 'Löschen</button>' : '') +
    '<a class="btn small" href="https://www.dict.cc/?s=' + encodeURIComponent(c.en.replace(/^to /, '')) + '" target="_blank" rel="noopener">' + ic('external') + 'dict.cc</a></div></div>';
  return h;
}
function addWordSheet(pre) {
  pre = pre || {};
  return '<h2 class="stitle">Eigenes Wort</h2><div class="card form">' +
    '<input id="awEn" type="text" placeholder="Englisch (z. B. to endure)" value="' + esc(pre.en) + '" autocapitalize="off">' +
    '<input id="awDe" type="text" placeholder="Deutsch" value="' + esc(pre.de) + '">' +
    '<input id="awEx" type="text" placeholder="Beispielsatz (optional)" value="' + esc(pre.ex) + '"></div>' +
    '<p class="note">Bedeutung unsicher? <a id="awDict" href="https://www.dict.cc/?s=' + encodeURIComponent(pre.en || '') + '" target="_blank" rel="noopener">Bei dict.cc nachschlagen</a></p>' +
    '<button class="btn primary full" data-act="saveword">' + ic('check') + 'Speichern</button>';
}

/* ---------- Üben ---------- */
function practiceHtml() {
  let h = '<div class="tiles">' +
    '<button class="tile c-blue" data-act="cards">' + ic('cards') + '<b>Vokabeln</b><small>' + dueCards().length + ' fällig</small></button>' +
    '<button class="tile c-teal" data-act="dictation">' + ic('ear') + '<b>Hören</b><small>Diktat schreiben</small></button>' +
    '<button class="tile c-orange" data-act="speak">' + ic('mic') + '<b>Sprechen</b><small>Aussprache üben</small></button>' +
    '<button class="tile c-green" data-act="translate">' + ic('pencil') + '<b>Schreiben</b><small>Sätze übersetzen</small></button></div>';
  h += '<h2>Grammatik<small>B2</small></h2><div class="list">';
  GRAMMAR.forEach(g => {
    const s = S.gram[g.id], p = s ? s.correct / Math.max(1, s.done) : 0;
    h += '<button class="lrow act gramrow" data-act="gram" data-v="' + g.id + '">' + ring(s ? p : 0, s ? Math.round(p * 100) + '' : '', 'mini' + (s && p >= 0.8 ? ' done' : '')) +
      '<span class="grow"><b>' + esc(g.title) + '</b><small>' + esc(g.short) + (s ? ' · ' + s.done + ' Aufgaben gemacht' : '') + '</small></span>' + ic('chevRight') + '</button>';
  });
  return h + '</div>';
}

/* ---------- Lesen ---------- */
function readHtml() {
  let h = '<a class="card linkcard bible" href="' + BIBLE_URL + '" target="_blank" rel="noopener">' + ic('book') + '<span class="grow"><b>Bibel auf Englisch (NWT)</b><small>Öffnet jw.org. Kopiere einen Abschnitt und füge ihn unten in die Lesehilfe ein. Dort kannst du jedes Wort antippen.</small></span>' + ic('external') + '</a>';
  h += '<h2>Lesehilfe</h2><div class="card form"><textarea id="ownText" rows="5" placeholder="Englischen Text hier einfügen …">' + esc(localStorage.getItem('lg.owntext') || '') + '</textarea>' +
    '<div class="row gap"><button class="btn small primary" data-act="readown">' + ic('book') + 'Lesen</button><button class="btn small" data-act="pastetext">' + ic('clipboard') + 'Einfügen</button></div></div>';
  ['Alltag', 'Beruf', 'Reisen', 'Leben', 'Bibel'].forEach(topic => {
    const list = TEXTS.filter(t => t.topic === topic); if (!list.length) return;
    h += '<h2>' + topic + '</h2><div class="list">' + list.map(t => '<button class="lrow act" data-act="text" data-v="' + t.id + '"><span class="sw c-' + (topic === 'Bibel' ? 'purple' : 'blue') + '">' + ic(S.read[t.id] ? 'check' : 'doc') + '</span><span class="grow"><b>' + esc(t.title) + '</b><small>' + esc(t.level) + (t.ref ? ' · ' + esc(t.ref) : '') + (S.read[t.id] ? ' · gelesen' : '') + '</small></span>' + ic('chevRight') + '</button>').join('') + '</div>';
  });
  return h;
}
function readerHtml(t, own) {
  const paras = t.text.split(/\n\s*\n/);
  let h = '<div class="reader"><div class="tag c-' + (t.topic === 'Bibel' ? 'purple' : 'blue') + '">' + esc(own ? 'Lesehilfe' : t.topic + ' · ' + t.level) + '</div><h2 class="stitle">' + esc(t.title) + '</h2>' +
    (t.ref ? '<p class="note">Nacherzählt nach ' + esc(t.ref) + '</p>' : '') +
    '<div class="readbar"><button class="btn small primary" data-act="readall">' + ic('play') + 'Vorlesen</button><button class="btn small" data-act="readstop">' + ic('stop') + 'Stopp</button>' +
    '<div class="seg rates">' + [0.75, 0.9, 1].map(r => '<button data-act="rate" data-v="' + r + '" class="' + (Math.abs((S.prefs.rate || 0.95) - r) < 0.06 ? 'on' : '') + '">' + (r === 1 ? '1×' : String(r).replace('.', ',') + '×') + '</button>').join('') + '</div></div>' +
    '<p class="note">Tippe auf ein Wort für die Übersetzung.</p><div class="rtext" id="rtext">';
  let wi = 0;
  paras.forEach(p => {
    h += '<p>' + p.trim().split(/(\s+)/).map(tok => {
      if (/^\s+$/.test(tok)) return ' ';
      const m = tok.match(/^([^A-Za-z']*)([A-Za-z'’-]+)(.*)$/);
      if (!m) return esc(tok);
      const known = lookup(m[2]);
      return esc(m[1]) + '<span class="w' + (known ? ' k' : '') + '" data-w="' + esc(m[2]) + '" data-i="' + (wi++) + '">' + esc(m[2]) + '</span>' + esc(m[3]);
    }).join('') + '</p>';
  });
  h += '</div><div id="wordPop" class="wordpop" hidden></div>';
  h += textWordsHtml(t.text);
  if (t.q && t.q.length) {
    h += '<h3 class="sec-h">Verständnisfragen</h3>';
    t.q.forEach((q, i) => {
      h += '<div class="card quiz" data-qi="' + i + '"><b>' + esc(q.q) + '</b><div class="opts">' + q.o.map((o, j) => '<button class="opt" data-act="tq" data-t="' + t.id + '" data-q="' + i + '" data-v="' + j + '">' + esc(o) + '</button>').join('') + '</div></div>';
    });
  }
  return h + '</div>';
}
/* Wörter aus diesem Text: alles, was Lingora kennt, auf einmal lernen; Fehlendes als eigenes Wort speichern */
function textWordsHtml(text) {
  const tw = textWords(text), todo = tw.cards.filter(c => ['new', 'learning'].indexOf(status(c.id)) >= 0);
  const nNew = tw.cards.filter(c => status(c.id) === 'new').length, nKnown = tw.cards.filter(c => status(c.id) === 'known').length;
  UI.textTodo = todo.map(c => c.id);
  let h = '<h3 class="sec-h">Wörter aus diesem Text<small>' + tw.cards.length + ' in Lingora</small></h3><div class="card textwords">';
  if (!tw.cards.length && !tw.unknown.length) return h + '<p class="note">Keine Lernwörter gefunden.</p></div>';
  h += '<div class="tw-sum">' + [nNew ? '<b>' + nNew + '</b> neu' : '', todo.length - nNew ? '<b>' + (todo.length - nNew) + '</b> am Lernen' : '', nKnown ? '<b>' + nKnown + '</b> gekonnt' : '', tw.unknown.length ? '<b>' + tw.unknown.length + '</b> nicht im Wortschatz' : ''].filter(Boolean).join(' · ') + '</div>';
  if (todo.length) h += '<div class="row gap"><button class="btn small primary" data-act="txlearn">' + ic('play') + (todo.length > 25 ? '25 von ' + todo.length : todo.length) + ' jetzt lernen</button>' +
    (nNew ? '<button class="btn small" data-act="txmark">' + ic('plus') + 'Alle vormerken</button>' : '') + '</div>';
  else if (tw.cards.length) h += '<p class="note">Alle Lingora-Wörter aus diesem Text kannst du schon.</p>';
  if (tw.cards.length) h += '<div class="tw-list">' + tw.cards.map(c => '<div class="tw-row"><i class="dot s-' + status(c.id) + '"></i><b>' + esc(c.en) + '</b><span>' + esc(c.de) + '</span></div>').join('') + '</div>';
  if (tw.unknown.length) h += '<div class="field-label" style="margin-top:12px">Nicht im Wortschatz: antippen, um es mit eigener Übersetzung zu speichern</div><div class="chips">' +
    tw.unknown.slice(0, 60).map(w => '<button class="chip" data-act="txadd" data-v="' + esc(w) + '">' + esc(w) + '</button>').join('') + '</div>';
  return h + '</div>';
}

function openText(id) {
  const own = id === '__own';
  const t = own ? { id: '__own', title: 'Mein Text', text: localStorage.getItem('lg.owntext') || '', topic: 'Lesehilfe' } : TEXTS.find(x => x.id === id);
  if (!t || !t.text.trim()) { toast('Bitte zuerst einen Text einfügen'); return; }
  UI.reader = t;
  openSheet(readerHtml(t, own), 'tall');
}
function showWordPop(el) {
  const w = el.dataset.w, c = lookup(w), pop = $('#wordPop');
  document.querySelectorAll('.rtext .w.sel').forEach(x => x.classList.remove('sel'));
  el.classList.add('sel');
  let h = '<div class="wp-top"><b>' + esc(w) + '</b>' + speakBtn(w, 'small') + '<button class="ibtn neutral" data-act="popclose" aria-label="Schließen">' + ic('xmark') + '</button></div>';
  if (c) {
    const st = status(c.id);
    h += '<div class="wp-de">' + (c.en.toLowerCase().replace(/^to /, '') !== w.toLowerCase() ? '<small>' + esc(c.en) + '</small> ' : '') + esc(c.de) + '</div>' +
      (st === 'new' ? '<button class="btn small primary" data-act="learnword" data-v="' + esc(c.id) + '">' + ic('plus') + 'Zum Lernen vormerken</button>' : '<span class="tag">' + ({ learning: 'Am Lernen', known: 'Gekonnt', hidden: 'Ausgeblendet' })[st] + '</span>');
  } else if (lookupPart(w)) {
    const p = lookupPart(w), st = status(p.id);
    h += '<div class="wp-de"><small>kommt vor in</small> <b>' + esc(p.en) + '</b> – ' + esc(p.de) + '</div><div class="row gap">' +
      '<a class="btn small" href="https://www.dict.cc/?s=' + encodeURIComponent(w) + '" target="_blank" rel="noopener">' + ic('external') + 'dict.cc</a>' +
      (st === 'new' ? '<button class="btn small primary" data-act="learnword" data-v="' + esc(p.id) + '">' + ic('plus') + 'Begriff vormerken</button>' : '') + '</div>';
  } else {
    h += '<div class="wp-de muted">Nicht im Wörterbuch von Lingora</div><div class="row gap"><a class="btn small" href="https://www.dict.cc/?s=' + encodeURIComponent(w) + '" target="_blank" rel="noopener">' + ic('external') + 'dict.cc</a>' +
      '<button class="btn small primary" data-act="addword" data-v="' + esc(w.toLowerCase()) + '">' + ic('plus') + 'Als Wort speichern</button></div>';
  }
  pop.innerHTML = h; pop.hidden = false;
}

/* ---------- Ich ---------- */
function meHtml() {
  let k = 0, l = 0; allCards().forEach(c => { const s = status(c.id); if (s === 'known') k++; else if (s === 'learning') l++; });
  const days = []; for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); days.push({ d, k: isoDay(d), xp: (S.days[isoDay(d)] || {}).xp || 0 }); }
  const max = Math.max(S.prefs.goal * 1.15, ...days.map(x => x.xp));
  const total = Object.keys(S.days).filter(k2 => S.days[k2].xp > 0).length;
  let h = '<div class="stats"><div class="stat c-orange">' + ic('flame') + '<b>' + streak() + '</b><small>Tage in Folge</small></div><div class="stat c-green">' + ic('check') + '<b>' + k + '</b><small>Wörter gekonnt</small></div>' +
    '<div class="stat c-blue">' + ic('cards') + '<b>' + l + '</b><small>am Lernen</small></div><div class="stat c-purple">' + ic('calendar') + '<b>' + total + '</b><small>Lerntage</small></div></div>';
  h += '<h2>Letzte 7 Tage<small>Ziel ' + S.prefs.goal + ' Punkte</small></h2><div class="card week">' + days.map(x => '<div class="wcol"><div class="wbar"><i style="height:' + (x.xp / max * 100).toFixed(0) + '%" class="' + (x.xp >= S.prefs.goal ? 'ok' : '') + '"></i><s style="bottom:' + (S.prefs.goal / max * 100).toFixed(0) + '%"></s></div><small>' + x.d.toLocaleDateString('de-DE', { weekday: 'short' }).slice(0, 2) + '</small><b>' + (x.xp || '') + '</b></div>').join('') + '</div>';
  h += '<p class="note">1 Punkt pro Karte, 2 pro richtiger Übung, 5 pro gelesenem Text.</p>';
  const p = S.prefs, voices = Speech.list(p.accent);
  h += '<h2>Lernen</h2><div class="list">' +
    stepRow('Neue Wörter pro Tag', 'newPerDay', p.newPerDay, 0, 40, 5) +
    stepRow('Tagesziel (Punkte)', 'goal', p.goal, 10, 150, 10) +
    '<label class="lrow"><span class="grow">Abfrage mit Eintippen<small>Gelernte Wörter manchmal Deutsch → Englisch schreiben</small></span><span class="switch"><input type="checkbox" data-pref="typing"' + (p.typing ? ' checked' : '') + '><i></i></span></label></div>';
  h += '<h2>Aussprache</h2><div class="list"><div class="lrow"><span class="grow">Akzent</span><div class="seg narrow">' + [['en-GB', 'Britisch'], ['en-US', 'Amerikanisch']].map(a => '<button data-act="accent" data-v="' + a[0] + '" class="' + (p.accent === a[0] ? 'on' : '') + '">' + a[1] + '</button>').join('') + '</div></div>' +
    '<div class="lrow"><span class="grow">Stimme</span><select id="voiceSel"><option value="">Systemstimme (empfohlen)</option>' + voices.map(v => '<option value="' + esc(v.voiceURI) + '"' + (v.voiceURI === p.voice ? ' selected' : '') + '>' + esc(v.name + Speech.qualityLabel(v)) + '</option>').join('') + '</select></div>' +
    '<div class="lrow"><span class="grow">Tempo<small id="rateLbl">' + Math.round((p.rate || 0.95) * 100) + ' %</small></span><input id="rateIn" type="range" min="0.6" max="1.2" step="0.05" value="' + (p.rate || 0.95) + '"></div>' +
    '<label class="lrow"><span class="grow">Unterwegs-Modus<small>Keine Hör- und Sprechaufgaben, nichts wird von selbst vorgelesen</small></span><span class="switch"><input type="checkbox" id="quietSw"' + (Quiet.on() ? ' checked' : '') + '><i></i></span></label>' +
    '<button class="lrow act" data-act="say" data-t="The quick brown fox jumps over the lazy dog.">' + ic('speaker') + '<span class="grow">Stimme testen</span></button></div>' +
    '<p class="note">Am schönsten klingt es mit der <b>Systemstimme</b>: Lade auf dem iPhone unter Einstellungen › Bedienungshilfen › Gesprochene Inhalte › Stimmen › Englisch eine Premium-Stimme (z. B. Ava) und tippe sie an, damit sie das Häkchen bekommt. ' +
    'Lingora nutzt dann automatisch diese Stimme. Die Liste oben zeigt nur, was Safari Web-Apps direkt anbietet, Premium-Stimmen gehören leider nicht dazu.</p>';
  h += syncHtml();
  return h + '<p class="note center">' + VERSION + ' · ' + CARDS.length + ' Karten · ' + GRAMMAR.length + ' Grammatik-Themen · ' + TEXTS.length + ' Texte</p>';
}
const stepRow = (label, key, v, min, max, step) => '<div class="lrow"><span class="grow">' + label + '</span><div class="stepper"><button data-act="step" data-k="' + key + '" data-v="-' + step + '" data-min="' + min + '" data-max="' + max + '">' + ic('minus') + '</button><b>' + v + '</b><button data-act="step" data-k="' + key + '" data-v="' + step + '" data-min="' + min + '" data-max="' + max + '">' + ic('plus') + '</button></div></div>';
function syncHtml() {
  const c = Sync.cfg();
  if (Sync.enabled()) return '<h2>Profil & Sync</h2><div class="list">' +
    '<div class="lrow">' + avatar(c.profile) + '<span class="grow">' + esc(c.profile) + '<small>' + esc(c.repo) + ' · ' + esc(c.file) + '</small></span><button class="btn small" data-act="profswitch">Wechseln</button></div>' +
    '<div class="lrow"><span class="grow">Status<small id="syStatus"></small></span></div>' +
    '<button class="lrow act" data-act="syncnow">' + ic('sync') + '<span class="grow">Jetzt synchronisieren</span></button>' +
    '<button class="lrow act" data-act="backups">' + ic('clock') + '<span class="grow">Frühere Stände</span>' + ic('chevRight') + '</button>' +
    '<button class="lrow act danger" data-act="syncoff">' + ic('xmark') + '<span class="grow">Von diesem Gerät abmelden</span></button></div>' +
    '<p class="note">Dein Lernstand wird nach jeder Änderung automatisch im privaten Repo gespeichert. Ohne Netz wird zwischengespeichert und später nachgeholt.</p>';
  return '<h2>Profil & Sync</h2><div class="list"><button class="lrow act" data-act="setupstart">' + ic('warn') + '<span class="grow">Sync einrichten<small>Im Moment wird nur auf diesem Gerät gespeichert</small></span>' + ic('chevRight') + '</button></div>';
}

/* ================= Übungs-Sitzung ================= */
let SES = null;
function startSession(title, tasks, intro) {
  if (!tasks.length) { toast('Gerade gibt es hier nichts zu üben'); return; }
  SES = { title, tasks, i: 0, ok: 0, wrong: 0, xp0: xpToday(), done: false, intro, retry: {} };
  $('#session').hidden = false; document.body.classList.add('in-session');
  requestAnimationFrame(() => $('#session').classList.add('open'));
  drawTask();
}
function endSession() {
  Speech.stop(); Listen.stop();
  const s = $('#session'); s.classList.remove('open'); document.body.classList.remove('in-session');
  setTimeout(() => { if (!SES) { s.hidden = true; s.innerHTML = ''; } }, 300);
  SES = null; rerenderKeep();
}
function cardTask(c) {
  const s = stateOf(c.id);
  const type = S.prefs.typing && s && s.reps >= 2 && Math.random() < 0.5;
  return { k: 'card', id: c.id, mode: type ? 'type' : 'flip', isNew: !s };
}
function cardTasks(deck, maxDue) {
  const due = dueCards().filter(c => !deck || c.deck === deck).slice(0, maxDue || 50);
  const nw = deck ? cardsOf(deck).filter(c => !stateOf(c.id)).slice(0, Math.max(0, S.prefs.newPerDay - newToday())) : newCards();
  const out = due.map(cardTask);
  /* neue Karten verteilt einstreuen */
  nw.forEach((c, i) => out.splice(Math.min(out.length, Math.round((i + 1) * (out.length + 1) / (nw.length + 1)) + i), 0, cardTask(c)));
  return out;
}
const gramTasks = (g, n) => shuffle(g.ex.map((e, i) => ({ k: 'gram', g: g.id, i }))).slice(0, n || g.ex.length);
const dictTasks = n => shuffle(SPEAK.concat(allCards().filter(c => status(c.id) !== 'new' && c.ex).map(c => c.ex))).slice(0, n).map(t => ({ k: 'dict', t }));
const speakTasks = n => shuffle(SPEAK).slice(0, n).map(t => ({ k: 'speak', t }));
const transTasks = n => shuffle(TRANSLATE.map((x, i) => i)).slice(0, n).map(i => ({ k: 'trans', i }));
function startDaily() {
  const topic = nextTopic();
  const t = cardTasks(null, 30).concat(gramTasks(topic, 4), Quiet.on() ? [] : dictTasks(2), transTasks(Quiet.on() ? 3 : 1));
  startSession('Tagesrunde', t);
}

function sesHead() {
  const n = SES.tasks.length, p = SES.i / n;
  return '<div class="ses-top"><button class="close" data-act="sesclose" aria-label="Beenden">' + ic('xmark') + '</button><div class="ses-prog"><i style="width:' + (p * 100).toFixed(1) + '%"></i></div><span class="ses-count">' + Math.min(SES.i + 1, n) + '/' + n + '</span></div>';
}
function drawTask() {
  const el = $('#session');
  if (SES.intro && !SES.introShown) {
    const g = GRAMMAR.find(x => x.id === SES.intro);
    el.innerHTML = sesHead() + '<div class="ses-body"><div class="tag c-purple">Grammatik</div><h2 class="stitle">' + esc(g.title) + '</h2><div class="card prose">' + rich(g.explain) + '</div><button class="btn primary big full" data-act="sesnext">Los geht\'s</button></div>';
    return;
  }
  if (SES.i >= SES.tasks.length) return drawSummary();
  const t = SES.tasks[SES.i];
  t.answered = false;
  el.innerHTML = sesHead() + '<div class="ses-body">' + taskHtml(t) + '</div>';
  const inp = el.querySelector('input.answer');
  if (inp && !matchMedia('(pointer: coarse)').matches) setTimeout(() => inp.focus(), 50);
  if (t.k === 'dict') setTimeout(() => autoSay(t.t), 350);
}
function taskHtml(t) {
  if (t.k === 'card') {
    const c = cardById(t.id); if (!c) return '<p>Karte fehlt</p><button class="btn primary full" data-act="sesnext">Weiter</button>';
    const d = deckOf(c.deck);
    const head = '<div class="tag c-' + d.color + '">' + (t.isNew ? 'Neu · ' : '') + esc(d.name) + '</div>';
    if (t.mode === 'type') return head + '<div class="prompt-de">' + esc(c.de) + '</div><p class="note center">Wie heißt das auf Englisch?</p>' +
      '<input class="answer" type="text" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Englisch eingeben" data-enter="checkcard"><div id="fb"></div>' +
      '<div class="ses-acts" id="acts"><button class="btn" data-act="revealtype">Weiß nicht</button><button class="btn primary" data-act="checkcard">Prüfen</button></div>';
    return head + '<div class="prompt-en">' + esc(c.en) + speakBtn(c.en) + '</div><div id="back" class="back" hidden><div class="prompt-de2">' + esc(c.de) + '</div>' + (c.ex ? '<div class="ex">' + esc(c.ex) + speakBtn(c.ex, 'small') + '</div>' : '') + '</div>' +
      '<div class="ses-acts" id="acts"><button class="btn primary big full" data-act="reveal">Antwort zeigen <kbd>Leertaste</kbd></button></div>';
  }
  if (t.k === 'gram') {
    const g = GRAMMAR.find(x => x.id === t.g), e = g.ex[t.i];
    const q = esc(e.q).split('___').join('<span class="gap">___</span>');
    let h = '<div class="tag c-purple">' + esc(g.title) + '</div><div class="gq">' + q + '</div>' + (e.de ? '<p class="gde">' + esc(e.de) + '</p>' : '');
    if (e.o) h += '<div class="opts">' + e.o.map((o, j) => '<button class="opt" data-act="gopt" data-v="' + j + '"><kbd>' + (j + 1) + '</kbd>' + esc(o) + '</button>').join('') + '</div><div id="fb"></div><div class="ses-acts" id="acts"></div>';
    else h += (e.q.split('___').length === 3 ? '<p class="note center">Zwei Lücken: beide Teile nacheinander eintippen</p>' : e.hint ? '<p class="note center">' + esc(e.hint) + '</p>' : '') + '<input class="answer" type="text" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Lücke ausfüllen" data-enter="checkgram"><div id="fb"></div><div class="ses-acts" id="acts"><button class="btn" data-act="gskip">Lösung zeigen</button><button class="btn primary" data-act="checkgram">Prüfen</button></div>';
    return h;
  }
  if (t.k === 'dict') return '<div class="tag c-teal">Hören</div><div class="dict-play"><button class="bigplay" data-act="say" data-t="' + esc(t.t) + '">' + ic('speaker') + '</button><button class="btn small" data-act="sayslow" data-t="' + esc(t.t) + '">' + ic('turtle') + 'Langsam</button></div>' +
    '<p class="note center">Schreibe, was du hörst.</p><input class="answer" type="text" autocapitalize="sentences" autocorrect="off" spellcheck="false" placeholder="Satz eingeben" data-enter="checkdict"><div id="fb"></div>' +
    '<div class="ses-acts" id="acts"><button class="btn" data-act="dictshow">Lösung zeigen</button><button class="btn primary" data-act="checkdict">Prüfen</button></div>' + quietBtn('dict');
  if (t.k === 'speak') return '<div class="tag c-orange">Sprechen</div><div class="speak-t">' + esc(t.t) + '</div><div class="dict-play"><button class="btn small" data-act="say" data-t="' + esc(t.t) + '">' + ic('speaker') + 'Anhören</button><button class="btn small" data-act="sayslow" data-t="' + esc(t.t) + '">' + ic('turtle') + 'Langsam</button></div>' +
    (Listen.supported ? '<button class="micbtn" data-act="mic">' + ic('mic') + '<span>Tippen und sprechen</span></button>' : '') +
    '<input class="answer" type="text" placeholder="' + (Listen.supported ? 'oder mit dem Mikrofon der Tastatur diktieren' : 'Mit dem Mikrofon der Tastatur diktieren') + '" data-enter="checkspeak"><div id="fb"></div>' +
    '<div class="ses-acts" id="acts"><button class="btn" data-act="sesnext">Überspringen</button><button class="btn primary" data-act="checkspeak">Prüfen</button></div>' + quietBtn('speak');
  if (t.k === 'trans') {
    const x = TRANSLATE[t.i];
    return '<div class="tag c-green">Übersetzen</div><div class="prompt-de">' + esc(x.de) + '</div><textarea class="answer" rows="2" autocapitalize="sentences" autocorrect="off" spellcheck="false" placeholder="Auf Englisch …" data-enter="checktrans"></textarea><div id="fb"></div>' +
      '<div class="ses-acts" id="acts"><button class="btn" data-act="transshow">Lösung zeigen</button><button class="btn primary" data-act="checktrans">Prüfen</button></div>';
  }
  return '';
}
function gradeButtons(id, allow) {
  const lbl = ['Nochmal', 'Schwer', 'Gut', 'Leicht'], cls = ['again', 'hard', 'good', 'easy'];
  return [0, 1, 2, 3].filter(g => !allow || allow.indexOf(g) >= 0).map(g => '<button class="gbtn ' + cls[g] + '" data-act="grade" data-v="' + g + '"><b>' + lbl[g] + '</b><small>' + fmtIvl(preview(id, g)) + '</small><kbd>' + (g + 1) + '</kbd></button>').join('');
}
/* Nach der Lösung: warum diese Form, was sie aussagt, und die Regel zum Aufklappen */
function gramWhy(t) {
  const g = GRAMMAR.find(x => x.id === t.g), e = g.ex[t.i], fb = $('#fb');
  if (fb) fb.insertAdjacentHTML('beforeend', (e.why ? '<div class="why prose">' + rich(e.why) + '</div>' : '') +
    '<details class="rule"><summary>' + ic('book') + 'Regel: ' + esc(g.title) + '</summary><div class="prose">' + rich(g.explain) + '</div></details>');
}
function feedback(ok, html) { const fb = $('#fb'); if (fb) fb.innerHTML = '<div class="fb ' + (ok === true ? 'ok' : ok === 'typo' ? 'typo' : 'bad') + '">' + html + '</div>'; }
function setActs(html) { const a = $('#acts'); if (a) a.innerHTML = html; }
const nextBtn = '<button class="btn primary big full" data-act="sesnext">Weiter <kbd>↵</kbd></button>';
function lockInput() { const i = $('#session .answer'); if (i) i.readOnly = true; }
function exResult(ok) {
  const t = SES.tasks[SES.i];
  if (ok) { SES.ok++; addXp(2, 'ex'); } else SES.wrong++;
  if (t.k === 'gram') { const g = S.gram[t.g] || { done: 0, correct: 0 }; g.done++; if (ok) g.correct++; g.m = Date.now(); S.gram[t.g] = g; }
  save(); t.answered = true;
}
/* Lösung in den Satz einsetzen (auch bei zwei Lücken wie „When ___ you ___ (arrive)?“), Verb-Hinweise in Klammern entfernen */
function fillGaps(q, ans) {
  const parts = q.split('___'), w = ans.split(' ');
  const fills = parts.length === 3 ? [w[0], w.slice(1).join(' ')] : [ans];
  return parts.map((p, i) => i ? (fills[i - 1] || '') + p : p).join('').replace(/\s*\([^)]*\)/g, '').replace(/\s+([?.!,])/g, '$1');
}
/* Genaue Fehleranzeige: Wörter ausrichten, in ähnlichen Wörtern die falschen Buchstaben markieren */
function charDiff(a, b) {
  const A = [...a], B = [...b], la = A.map(c => c.toLowerCase()), lb = B.map(c => c.toLowerCase()), m = A.length, n = B.length;
  const L = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) L[i][j] = la[i] === lb[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const ka = new Array(m).fill(false), kb = new Array(n).fill(false);
  let i = 0, j = 0;
  while (i < m && j < n) { if (la[i] === lb[j]) { ka[i] = kb[j] = true; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
  /* Satzzeichen zählen beim Prüfen nicht, also auch nicht markieren */
  const wrap = (cs, keep, cls) => cs.map((c, k) => keep[k] || /[.,!?;:"“”()…–-]/.test(c) ? esc(c) : '<b class="' + cls + '">' + esc(c) + '</b>').join('');
  return [wrap(A, ka, 'x'), wrap(B, kb, 'fix')];
}
function answerDiff(target, input) {
  const T = target.split(/\s+/).filter(Boolean), I = String(input).trim().split(/\s+/).filter(Boolean), m = I.length, n = T.length;
  const key = w => normalize(w).replace(/\s+/g, '');
  const cost = (a, b) => { const x = key(a), y = key(b); return x === y ? 0 : lev(x, y) <= Math.max(1, Math.floor(y.length / 3)) ? 0.5 : 1.5; };
  const D = Array.from({ length: m + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => i === 0 ? j : j === 0 ? i : 0));
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) D[i][j] = Math.min(D[i - 1][j - 1] + cost(I[i - 1], T[j - 1]), D[i - 1][j] + 1, D[i][j - 1] + 1);
  const ops = [];
  let i = m, j = n;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && D[i][j] === D[i - 1][j - 1] + cost(I[i - 1], T[j - 1])) { const c = cost(I[i - 1], T[j - 1]); ops.push({ k: c === 0 ? 'eq' : c < 1 ? 'near' : 'sub', a: I[i - 1], b: T[j - 1] }); i--; j--; }
    else if (i > 0 && D[i][j] === D[i - 1][j] + 1) { ops.push({ k: 'extra', a: I[i - 1] }); i--; }
    else { ops.push({ k: 'miss', b: T[j - 1] }); j--; }
  }
  ops.reverse();
  const you = [], fix = [];
  let errors = 0;
  ops.forEach(o => {
    if (o.k === 'eq') { you.push(esc(o.a)); fix.push(esc(o.b)); return; }
    errors++;
    if (o.k === 'near') { const d = charDiff(o.a, o.b); you.push(d[0]); fix.push(d[1]); }
    else if (o.k === 'sub') { you.push('<b class="x">' + esc(o.a) + '</b>'); fix.push('<b class="fix">' + esc(o.b) + '</b>'); }
    else if (o.k === 'extra') you.push('<s class="x">' + esc(o.a) + '</s>');
    else { you.push('<b class="gapw">…</b>'); fix.push('<b class="fix">' + esc(o.b) + '</b>'); }
  });
  if (!errors) return '';
  return '<div class="adiff"><div><small>Du</small><span>' + you.join(' ') + '</span></div><div><small>Richtig</small><span>' + fix.join(' ') + '</span></div></div>';
}
function sesAct(a, el) {
  const t = SES && SES.tasks[SES.i];
  const val = () => { const i = $('#session .answer'); return i ? i.value : ''; };
  switch (a) {
    case 'sesclose': if (SES.i > 0 && SES.i < SES.tasks.length && !confirm('Übung beenden? Dein Fortschritt bis hier ist gespeichert.')) return; endSession(); return;
    case 'sesnext':
      if (SES.intro && !SES.introShown) { SES.introShown = true; drawTask(); return; }
      SES.i++; drawTask(); return;
    case 'reveal': $('#back').hidden = false; setActs('<div class="grades">' + gradeButtons(t.id) + '</div>'); return;
    case 'grade': {
      const g = +el.dataset.v; grade(t.id, g);
      if (g === 0) SES.wrong++; else SES.ok++;
      /* „Nochmal“ (und „Schwer“ bei neuen Wörtern) kommt später in derselben Runde wieder */
      if (stateOf(t.id).ivl === 0) { const r = SES.retry[t.id] || 0; if (r < 2) { SES.retry[t.id] = r + 1; SES.tasks.push({ k: 'card', id: t.id, mode: 'flip', isNew: false }); } }
      SES.i++; drawTask(); return;
    }
    case 'checkcard': {
      if (t.answered) return sesAct('sesnext');
      const c = cardById(t.id), r = check(val(), enAnswers(c.en));
      lockInput(); t.answered = true;
      if (r === 'wrong') { feedback(false, 'Richtig wäre: <b>' + esc(c.en) + '</b>' + speakBtn(c.en, 'small')); setActs('<div class="grades">' + gradeButtons(t.id, [0]) + '<button class="gbtn ghost" data-act="override">Ich hatte recht</button></div>'); }
      else { const best = enAnswers(c.en).sort((x, y) => lev(normalize(val()), normalize(x)) - lev(normalize(val()), normalize(y)))[0];
        feedback(r === 'typo' ? 'typo' : true, (r === 'typo' ? 'Fast! Achte auf die Schreibweise:' + answerDiff(best, val()) : 'Richtig: <b>' + esc(c.en) + '</b>') + speakBtn(c.en, 'small')); setActs('<div class="grades">' + gradeButtons(t.id, [1, 2, 3]) + '</div>'); autoSay(c.en); }
      return;
    }
    case 'quiet1h': Speech.stop(); Quiet.set(Date.now() + 3600000); quietReplace(); toast('Eine Stunde ohne Hören und Sprechen'); drawTask(); return;
    case 'override': setActs('<div class="grades">' + gradeButtons(t.id, [1, 2, 3]) + '</div>'); return;
    case 'revealtype': { const c = cardById(t.id); lockInput(); t.answered = true; feedback(false, 'Lösung: <b>' + esc(c.en) + '</b>' + speakBtn(c.en, 'small')); setActs('<div class="grades">' + gradeButtons(t.id, [0]) + '</div>'); autoSay(c.en); return; }
    case 'gopt': {
      if (t.answered) return;
      const e = GRAMMAR.find(x => x.id === t.g).ex[t.i], j = +el.dataset.v, ok = j === e.a;
      document.querySelectorAll('#session .opt').forEach((b, k) => { b.disabled = true; b.classList.toggle('right', k === e.a); b.classList.toggle('wrong', k === j && !ok); });
      exResult(ok); feedback(ok, ok ? 'Richtig!' : 'Leider falsch.'); gramWhy(t); setActs(nextBtn); return;
    }
    case 'checkgram': case 'gskip': {
      if (t.answered) return sesAct('sesnext');
      const e = GRAMMAR.find(x => x.id === t.g).ex[t.i];
      if (a === 'checkgram' && !val().trim()) return;
      /* Grammatik streng prüfen: „has“ statt „had“ oder „do“ statt „to do“ ist kein Tippfehler */
      const r = a === 'gskip' ? 'wrong' : check(val(), e.a, true);
      const near = a === 'checkgram' && r === 'wrong' && check(val(), e.a) !== 'wrong';
      lockInput(); exResult(r === 'ok');
      const gb = near ? e.a.slice().sort((p, q) => lev(normalize(val()), normalize(p)) - lev(normalize(val()), normalize(q)))[0] : null;
      feedback(r === 'ok' ? true : false, (r === 'ok' ? 'Richtig! <b>' + esc(e.a[0]) + '</b>' : near ? 'Knapp daneben:' + answerDiff(gb, val()) : 'Richtig wäre: <b>' + esc(e.a[0]) + '</b>') +
        (e.a.length > 1 ? '<span class="muted"> (auch: ' + e.a.slice(1, 3).map(esc).join(', ') + ')</span>' : '') +
        '<div class="full-s">' + esc(fillGaps(e.q, e.a[0])) + speakBtn(fillGaps(e.q, e.a[0]), 'small') + '</div>');
      gramWhy(t); setActs(nextBtn); return;
    }
    case 'checkdict': case 'dictshow': {
      if (t.answered) return sesAct('sesnext');
      if (a === 'checkdict' && !val().trim()) return;
      const r = a === 'dictshow' ? 'wrong' : check(val(), [t.t]);
      lockInput(); exResult(r !== 'wrong');
      const dd = a === 'checkdict' && r !== 'ok' ? answerDiff(t.t, val()) : '';
      feedback(r === 'wrong' ? false : r === 'typo' ? 'typo' : true, (r === 'ok' ? 'Perfekt!' : r === 'typo' ? 'Fast perfekt! Kleiner Fehler:' : 'So heißt der Satz:') + (dd || '<div class="full-s">' + esc(t.t) + '</div>'));
      setActs(nextBtn); return;
    }
    case 'mic': {
      const b = el.closest('.micbtn');
      if (b.classList.contains('rec')) { Listen.stop(); return; }
      b.classList.add('rec'); b.querySelector('span').textContent = 'Ich höre zu …';
      const ok = Listen.start((alts, fin) => {
        const inp = $('#session .answer'); if (inp) inp.value = alts[0];
        if (fin) { let best = alts[0], bs = -1; alts.forEach(x => { const s = compareSpeech(t.t, x).score; if (s > bs) { bs = s; best = x; } }); if (inp) inp.value = best; sesAct('checkspeak'); }
      }, err => {
        b.classList.remove('rec'); b.querySelector('span').textContent = 'Tippen und sprechen';
        if (err) toast('Mikrofon nicht erlaubt – nutze die Diktierfunktion der Tastatur');
      });
      if (!ok) { b.classList.remove('rec'); toast('Mikrofon nicht verfügbar – nutze die Diktierfunktion der Tastatur'); }
      return;
    }
    case 'checkspeak': {
      if (t.answered) return sesAct('sesnext');
      if (!val().trim()) { toast('Erst sprechen oder diktieren'); return; }
      const r = compareSpeech(t.t, val());
      lockInput(); exResult(r.score >= 80);
      feedback(r.score >= 90 ? true : r.score >= 70 ? 'typo' : false, '<b>' + r.score + ' %</b> erkannt' + '<div class="diff">' + r.marks.map(m => '<span class="' + (m.ok ? 'hit' : 'miss') + '">' + esc(m.w) + '</span>').join(' ') + '</div>' +
        (r.score < 90 ? '<p class="note">Rot markierte Wörter wurden nicht erkannt. Hör sie dir noch einmal an.</p>' : ''));
      setActs('<button class="btn" data-act="speakagain">Nochmal</button>' + nextBtn.replace('big full', ''));
      return;
    }
    case 'speakagain': t.answered = false; drawTask(); return;
    case 'checktrans': case 'transshow': {
      if (t.answered) return sesAct('sesnext');
      const x = TRANSLATE[t.i];
      if (a === 'checktrans' && !val().trim()) return;
      const r = a === 'transshow' ? 'wrong' : check(val(), x.en);
      lockInput(); exResult(r !== 'wrong');
      const best = x.en.slice().sort((p, q) => lev(normalize(val()), normalize(p)) - lev(normalize(val()), normalize(q)))[0];
      feedback(r === 'wrong' ? false : r === 'typo' ? 'typo' : true, (r === 'ok' ? 'Richtig!' : r === 'typo' ? 'Fast richtig! Kleiner Fehler:' + answerDiff(best, val()) : 'Mögliche Lösung:') + (r === 'typo' ? '' : '<div class="full-s">' + esc(x.en[0]) + speakBtn(x.en[0], 'small') + '</div>') +
        (x.en.length > 1 ? '<p class="note">Auch richtig: ' + x.en.slice(1, 3).map(esc).join(' · ') + '</p>' : ''));
      setActs(nextBtn); return;
    }
  }
}
function drawSummary() {
  if (!SES.done && SES.title === 'Tagesrunde') { markDailyDone(); save(); }
  SES.done = true;
  const xp = xpToday() - SES.xp0, goal = S.prefs.goal, tot = xpToday();
  $('#session').innerHTML = sesHead() + '<div class="ses-body summary"><div class="sum-icon">' + ic('sparkles') + '</div><h2 class="stitle center">Geschafft!</h2>' +
    '<div class="sum-stats"><div><b>' + SES.ok + '</b><small>richtig</small></div><div><b>' + SES.wrong + '</b><small>zum Wiederholen</small></div><div><b>+' + xp + '</b><small>Punkte</small></div></div>' +
    '<div class="sum-goal">' + ring(tot / goal, tot >= goal ? ic('check') : tot + '<small>/' + goal + '</small>', tot >= goal ? 'done' : '') + '<span>' + (tot >= goal ? 'Tagesziel erreicht! ' + streak() + ' ' + (streak() === 1 ? 'Tag' : 'Tage') + ' in Folge.' : 'Noch ' + (goal - tot) + ' Punkte bis zum Tagesziel.') + '</span></div>' +
    '<button class="btn primary big full" data-act="sesclose">Fertig</button></div>';
}

/* ---------- Sync & Sonstiges ---------- */
const ago = t => { if (!t) return 'noch nie'; const s = Math.round((Date.now() - t) / 1000); if (s < 60) return 'gerade eben'; if (s < 3600) return 'vor ' + Math.round(s / 60) + ' Min.'; if (s < 86400) return 'vor ' + Math.round(s / 3600) + ' Std.'; return new Date(t).toLocaleDateString('de-DE'); };
/* Warnhinweis, wenn der Lernstand nicht (mehr) im Repo gesichert wird */
function syncWarn() {
  if (!Sync.enabled()) return '<button class="card warnbar" data-act="setupstart">' + ic('warn') + '<span class="grow">Lernstand nicht gesichert<small>Nur auf diesem Gerät gespeichert. Tippen, um den Sync einzurichten.</small></span>' + ic('chevRight') + '</button>';
  if (Sync.state.error && Date.now() - Sync.state.last > 2 * 864e5) return '<button class="card warnbar" data-act="syncdetails">' + ic('warn') + '<span class="grow">' + (Sync.state.last ? 'Seit ' + Math.max(2, Math.floor((Date.now() - Sync.state.last) / 864e5)) + ' Tagen nicht gesichert' : 'Noch nie gesichert') + '<small>' + esc(Sync.state.error) + '. Tippen für Details.</small></span>' + ic('chevRight') + '</button>';
  return '';
}
function syncUi() {
  const b = $('#syncBtn');
  if (b) {
    const on = Sync.enabled();
    b.hidden = !on && needsSetup(); b.dataset.act = on ? 'syncnow' : 'setupstart';
    b.innerHTML = ic(!on || (Sync.state.error && !Sync.state.busy) ? 'warn' : 'sync');
    b.classList.toggle('err', !on || (!!Sync.state.error && !Sync.state.busy)); b.classList.toggle('spin', !!Sync.state.busy);
    b.title = !on ? 'Nicht gesichert – Sync einrichten' : Sync.state.error ? 'Sync-Fehler: ' + Sync.state.error : 'Synchronisieren (zuletzt ' + ago(Sync.state.last) + ')';
  }
  const st = $('#syStatus'); if (st) st.textContent = Sync.state.busy ? 'Synchronisiere …' : Sync.state.error ? 'Fehler: ' + Sync.state.error : 'Zuletzt: ' + ago(Sync.state.last);
}
/* Daten aus dem Hintergrund: still einarbeiten, nichts springt */
function afterSync() { resetLexicon(); if (!SES && !sheetOpen() && !(document.activeElement && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName))) rerenderKeep(); else updateBadge(); }
function openBackups() {
  openSheet('<h2 class="stitle">Frühere Stände</h2><p class="note">Lade …</p>');
  Sync.backups().then(list => {
    $('#sheetBody').innerHTML = '<button class="close" data-act="close" aria-label="Schließen">' + ic('xmark') + '</button><h2 class="stitle">Frühere Stände</h2><p class="note">Holt deinen Lernstand von diesem Zeitpunkt zurück.</p><div class="list">' +
      list.map((x, i) => '<button class="lrow act" data-act="restore" data-v="' + x.sha + '"><span class="grow">' + new Date(x.date).toLocaleString('de-DE', { dateStyle: 'full', timeStyle: 'short' }) + (i === 0 ? '<small>aktueller Stand</small>' : '') + '</span>' + ic('chevRight') + '</button>').join('') + '</div>';
  }).catch(e => { $('#sheetBody').innerHTML = '<h2 class="stitle">Frühere Stände</h2><p class="note">Fehler: ' + esc(e.message) + '</p>'; });
}
function setPref(k, v) { S.prefs[k] = v; S.prefs.m = Date.now(); save(); }

/* ---------- Ereignisse ---------- */
document.addEventListener('click', e => {
  const nav = e.target.closest('button[data-view]');
  if (nav) { UI.view = nav.dataset.view; if (UI.setup && UI.setup.switching) UI.setup = null; render(); return; }
  if (e.target.classList && e.target.classList.contains('backdrop')) { closeSheet(); return; }
  const wEl = e.target.closest('.rtext .w');
  if (wEl) { showWordPop(wEl); return; }
  const el = e.target.closest('[data-act]');
  /* iPhone/iPad: Karte irgendwo antippen deckt die Antwort auf */
  if (!el && SES && e.target.closest('#session .ses-body') && !e.target.closest('input, textarea') && $('#acts [data-act=reveal]')) { sesAct('reveal'); return; }
  if (!el) return;
  const a = el.dataset.act, v = el.dataset.v;
  if (SES && el.closest('#session') && !['say', 'sayslow'].includes(a)) { sesAct(a, el); return; }
  if (/^setup/.test(a) && UI.setup) { setupAct(a, el); return; }
  switch (a) {
    case 'setupstart': UI.setupLater = false; UI.setup = null; render(); break;
    case 'syncdetails': UI.view = 'me'; render(); setTimeout(() => { const x = $('#syStatus'); if (x) x.scrollIntoView({ block: 'center' }); }, 30); break;
    case 'profswitch': { const c = Sync.cfg(); UI.setup = { step: 'pick', repo: c.repo, token: c.token, switching: true }; render(); break; }
    case 'close': closeSheet(); break;
    case 'say': Speech.say(el.dataset.t); break;
    case 'quietoff': Quiet.set(0); rerenderKeep(); break;
    case 'sayslow': Speech.say(el.dataset.t, { rate: 0.7 }); break;
    case 'daily': startDaily(); break;
    case 'cards': closeSheet(); startSession(v ? deckOf(v).name : 'Vokabeln', cardTasks(v || null)); break;
    case 'gram': { closeSheet(); const g = GRAMMAR.find(x => x.id === v); startSession(g.title, gramTasks(g), g.id); break; }
    case 'dictation': startSession('Hören', dictTasks(6)); break;
    case 'speak': startSession('Sprechen', speakTasks(5)); break;
    case 'translate': startSession('Übersetzen', transTasks(6)); break;
    case 'deck': UI.deckQ = ''; UI.deckOpen = v; UI.fromDeck = null; openSheet(deckSheet(v), 'tall'); break;
    case 'word': UI.fromDeck = $('#deckList') ? UI.deckOpen : null; UI.deckY = $('#sheet .panel').scrollTop; openSheet(wordSheet(v)); break;
    case 'deckback': { const y = UI.deckY || 0; UI.fromDeck = null; openSheet(deckSheet(UI.deckOpen), 'tall'); $('#sheet .panel').scrollTop = y; break; }
    case 'hide': case 'unhide': case 'resetcard': {
      if (a === 'resetcard' && !confirm('Lernstand dieser Karte zurücksetzen?')) break;
      if (a === 'resetcard') { delete S.srs[v]; S.tomb['srs:' + v] = Date.now(); }
      else { const s = S.srs[v] || { ivl: 0, ease: 2.5, reps: 0, due: today(), first: '' }; s.sus = a === 'hide'; s.m = Date.now(); S.srs[v] = s; }
      save(); openSheet(wordSheet(v)); rerenderKeep(); break;
    }
    case 'delword': if (confirm('Wort löschen?')) { delete S.own[v]; delete S.srs[v]; S.tomb['own:' + v] = Date.now(); S.tomb['srs:' + v] = Date.now(); save(); resetLexicon(); closeSheet(); rerenderKeep(); } break;
    case 'addword': openSheet(addWordSheet({ en: v || '' })); setTimeout(() => { const i = $(v ? '#awDe' : '#awEn'); if (i) i.focus(); }, 380); break;
    case 'txlearn': { const ids = (UI.textTodo || []).slice(0, 25); if (!ids.length) break; closeSheet(); startSession('Aus dem Text', ids.map(id => cardTask(cardById(id)))); break; }
    case 'txmark': {
      let n = 0; (UI.textTodo || []).forEach(id => { if (!stateOf(id)) { S.srs[id] = { ivl: 0, ease: 2.5, reps: 0, lapses: 0, due: today(), first: isoDay(), m: Date.now() }; n++; } });
      save(); toast(n + ' Wörter vorgemerkt – kommen in der nächsten Runde dran'); const tw = document.querySelector('.textwords'); if (tw && UI.reader) { const box = document.createElement('div'); box.innerHTML = textWordsHtml(UI.reader.text); tw.previousElementSibling.remove(); tw.replaceWith(...box.children); } break;
    }
    case 'txadd': UI.readerBack = true; openSheet(addWordSheet({ en: v || '' })); setTimeout(() => { const i = $('#awDe'); if (i) i.focus(); }, 380); break;
    case 'saveword': {
      const en = $('#awEn').value.trim(), de = $('#awDe').value.trim(), ex = $('#awEx').value.trim();
      if (!en || !de) { toast('Bitte Englisch und Deutsch eingeben'); break; }
      const id = 'own:' + slug(en);
      if (CARD['alltag:' + slug(en)] || S.own[id]) { if (!confirm('Dieses Wort gibt es schon. Trotzdem speichern?')) break; }
      S.own[id] = { id, en, de, ex, m: Date.now() }; delete S.tomb['own:' + id];
      save(); resetLexicon(); closeSheet(); rerenderKeep(); toast('„' + en + '“ gespeichert – kommt in den nächsten Runden dran');
      if (UI.readerBack && UI.reader) { UI.readerBack = false; const r = UI.reader; setTimeout(() => openText(r.id), 450); }
      break;
    }
    case 'learnword': { const s = { ivl: 0, ease: 2.5, reps: 0, lapses: 0, due: today(), first: isoDay(), m: Date.now() }; S.srs[v] = s; save(); toast('Vorgemerkt – kommt heute dran'); const p = $('#wordPop'); if (p) p.hidden = true; if ($('.wordsheet')) openSheet(wordSheet(v)); rerenderKeep(); break; }
    case 'popclose': $('#wordPop').hidden = true; document.querySelectorAll('.rtext .w.sel').forEach(x => x.classList.remove('sel')); break;
    case 'text': openText(v); break;
    case 'readown': { const tx = $('#ownText').value; try { localStorage.setItem('lg.owntext', tx); } catch (err) { /* voll */ } openText('__own'); break; }
    case 'pastetext': navigator.clipboard && navigator.clipboard.readText ? navigator.clipboard.readText().then(tx => { $('#ownText').value = tx; try { localStorage.setItem('lg.owntext', tx); } catch (err) { /* voll */ } }).catch(() => toast('Einfügen nicht erlaubt – bitte gedrückt halten und „Einsetzen“')) : toast('Bitte gedrückt halten und „Einsetzen“'); break;
    case 'readall': {
      const words = [...document.querySelectorAll('#rtext .w')];
      const text = UI.reader.text.replace(/\s+/g, ' ');
      Speech.say(text, { onboundary: ev => {
        if (ev.name && ev.name !== 'word') return;
        let pos = 0, idx = 0; const before = text.slice(0, ev.charIndex); idx = (before.match(/[A-Za-z'’-]+/g) || []).length; void pos;
        words.forEach((w, i) => w.classList.toggle('reading', i === idx));
      }, onend: () => words.forEach(w => w.classList.remove('reading')) });
      break;
    }
    case 'readstop': Speech.stop(); document.querySelectorAll('#rtext .w.reading').forEach(w => w.classList.remove('reading')); break;
    case 'rate': setPref('rate', +v); document.querySelectorAll('.rates button').forEach(b => b.classList.toggle('on', b.dataset.v === v)); break;
    case 'tq': {
      const t = TEXTS.find(x => x.id === el.dataset.t), qi = +el.dataset.q, j = +v, ok = t.q[qi].a === j;
      const box = el.closest('.quiz'); if (box.classList.contains('answered')) break;
      box.classList.add('answered');
      box.querySelectorAll('.opt').forEach((b, k) => { b.disabled = true; b.classList.toggle('right', k === t.q[qi].a); b.classList.toggle('wrong', k === j && !ok); });
      if (ok) addXp(2, 'ex');
      if (document.querySelectorAll('.quiz.answered').length === t.q.length && !S.read[t.id]) { S.read[t.id] = { done: true, m: Date.now() }; addXp(5); toast('Text gelesen · +5 Punkte'); }
      save(); break;
    }
    case 'step': { const k = el.dataset.k, nv = Math.max(+el.dataset.min, Math.min(+el.dataset.max, S.prefs[k] + +v)); setPref(k, nv); rerenderKeep(); break; }
    case 'accent': setPref('accent', v); setPref('voice', ''); rerenderKeep(); Speech.say('Hello! This is how I sound.'); break;
    case 'syncnow': Sync.now(true); break;
    case 'syncoff': if (confirm('Von diesem Gerät abmelden? Dein Lernstand bleibt im Repo, danach wählst du ein Profil neu.')) {
      Sync.now(false).finally(() => { Sync.setCfg(Object.assign(Sync.cfg(), { token: '', profile: '' })); S = loadState(); UI.setup = null; UI.setupLater = false; render(); });
    } break;
    case 'backups': openBackups(); break;
    case 'restore': if (confirm('Diesen Stand zurückholen? Dein aktueller Lernstand wird ersetzt.')) Sync.restore(v).then(() => { closeSheet(); render(); toast('Früherer Stand wiederhergestellt'); }).catch(err => toast(err.message)); break;
  }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'deckQ') { UI.deckQ = t.value; const q = t.value.toLowerCase(); $('#deckList').innerHTML = deckListHtml(cardsOf(UI.deckOpen).filter(c => !q || (c.en + ' ' + c.de).toLowerCase().indexOf(q) >= 0)); }
  if (t.id === 'ownText') { try { localStorage.setItem('lg.owntext', t.value); } catch (err) { /* voll */ } }
  if (t.id === 'awEn') { const d = $('#awDict'); if (d) d.href = 'https://www.dict.cc/?s=' + encodeURIComponent(t.value.replace(/^to /, '')); }
  if (t.id === 'rateIn') { $('#rateLbl').textContent = Math.round(t.value * 100) + ' %'; }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.deckon) { const d = S.prefs.decks.filter(x => x !== t.dataset.deckon); if (t.checked) d.push(t.dataset.deckon); setPref('decks', d); rerenderKeep(); }
  if (t.dataset.pref) setPref(t.dataset.pref, t.checked);
  if (t.id === 'quietSw') { Quiet.set(t.checked ? QUIET_ALWAYS : 0); rerenderKeep(); }
  if (t.id === 'voiceSel') { setPref('voice', t.value); Speech.say('Hello! This is how I sound.'); }
  if (t.id === 'rateIn') { setPref('rate', +t.value); Speech.say('This is my speaking speed.'); }
});
/* Enter nach einer Antwort: weiter – bei Karten „Gut“ (bzw. „Nochmal“, wenn nur das geht) */
function enterAfter() {
  if ($('#acts [data-act=sesnext]')) return sesAct('sesnext');
  const g = $('#acts .gbtn[data-v="2"]') || $('#acts .gbtn[data-v="0"]');
  if (g) sesAct('grade', g);
}
document.addEventListener('keydown', e => {
  const ae = document.activeElement;
  const typing = ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName) && !ae.readOnly;
  if (SES) {
    if (e.key === 'Escape') { sesAct('sesclose'); return; }
    if (e.key === 'Enter' && typing) {
      if (document.activeElement.tagName === 'TEXTAREA' && e.shiftKey) return;
      e.preventDefault();
      const t = SES.tasks[SES.i];
      if (t && t.answered) { enterAfter(); return; }
      const act = document.activeElement.dataset.enter; if (act) sesAct(act);
      return;
    }
    if (typing) return;
    if (e.key === ' ' && $('#acts [data-act=reveal]')) { e.preventDefault(); sesAct('reveal'); return; }
    if (/^[1-4]$/.test(e.key)) {
      const g = $('#acts .gbtn[data-v="' + (+e.key - 1) + '"]'); if (g) { sesAct('grade', g); return; }
      const o = document.querySelectorAll('#session .opt')[+e.key - 1]; if (o && !o.disabled) { sesAct('gopt', o); return; }
    }
    if (e.key === 'Enter') { e.preventDefault(); if ($('.summary')) endSession(); else enterAfter(); }
    return;
  }
  if (e.key === 'Escape' && sheetOpen()) closeSheet();
});
$('#main').addEventListener('scroll', e => { $('#top').classList.toggle('scrolled', e.target.scrollTop > 4); }, { passive: true });

/* Sheet wie bei iOS mit dem Finger nach unten wegziehen */
(function sheetDrag() {
  const sh = $('#sheet'), panel = sh.querySelector('.panel');
  let y0 = 0, dy = 0, on = false, live = false, t0 = 0;
  panel.addEventListener('touchstart', e => {
    on = false;
    if (sh.classList.contains('modal') || e.touches.length > 1) return;
    if (!e.target.closest('.grab-zone') && (panel.scrollTop > 0 || e.target.closest('input, textarea, select'))) return;
    on = true; live = false; y0 = e.touches[0].clientY; dy = 0; t0 = Date.now();
  }, { passive: true });
  panel.addEventListener('touchmove', e => {
    if (!on) return;
    dy = e.touches[0].clientY - y0;
    if (!live) { if (dy < -4 || panel.scrollTop > 0) { on = false; return; } if (dy < 6) return; live = true; panel.style.transition = 'none'; }
    e.preventDefault();
    panel.style.transform = 'translateY(' + Math.max(0, dy - 6) + 'px)';
  }, { passive: false });
  const end = () => {
    if (!on) return; on = false;
    if (!live) return;
    panel.style.transition = '';
    const go = dy > Math.min(150, panel.offsetHeight * 0.28) || (dy > 50 && Date.now() - t0 < 260);
    panel.style.transform = '';
    if (go) closeSheet();
  };
  panel.addEventListener('touchend', end);
  panel.addEventListener('touchcancel', end);
})();

if ('speechSynthesis' in window) speechSynthesis.addEventListener('voiceschanged', () => { if (UI.view === 'me' && !SES && !sheetOpen() && !(document.activeElement && document.activeElement.id === 'voiceSel')) rerenderKeep(); });

/* ---------- Start ---------- */
Icons.hydrate();
render();
if (Sync.enabled()) Sync.now(false);
document.addEventListener('visibilitychange', () => { if (!document.hidden) { if (Sync.enabled()) Sync.now(false); if (!SES && !sheetOpen()) rerenderKeep(); } });
window.addEventListener('online', () => { if (Sync.enabled()) Sync.now(false); });
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => { /* egal */ });

/* Neue Version: Sobald der Service Worker eine neue Fassung übernommen hat, einen Hinweis zeigen.
   Beim Zurückkehren in die App und alle 30 Minuten wird nach Updates geschaut. */
(function () {
  if (!('serviceWorker' in navigator) || location.protocol.indexOf('http') !== 0) return;
  const had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!had || document.getElementById('updBar')) return;
    const b = document.createElement('button');
    b.id = 'updBar'; b.className = 'glass'; b.setAttribute('role', 'status');
    b.innerHTML = Icons.svg('sync') + '<span>Neue Version verfügbar</span><b>Neu laden</b>';
    b.addEventListener('click', () => location.reload());
    document.body.appendChild(b);
  });
  const check = () => navigator.serviceWorker.getRegistration().then(r => r && r.update()).catch(() => { /* offline */ });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
  setInterval(check, 30 * 60 * 1000);
})();

/* Kein Zoom per Doppeltipp (iOS): touch-action allein greift nicht überall. Beim zweiten schnellen Tippen
   wird das Standardverhalten (Zoom) unterdrückt und der Klick selbst ausgelöst, damit schnelles Tippen weiter funktioniert. */
(function noDoubleTapZoom() {
  let start = null, last = 0;
  document.addEventListener('touchstart', e => {
    start = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY, t: e.timeStamp } : null;
  }, { passive: true });
  document.addEventListener('touchend', e => {
    const t = e.changedTouches[0];
    if (!start || e.touches.length || !t || Math.abs(t.clientX - start.x) > 10 || Math.abs(t.clientY - start.y) > 10 || e.timeStamp - start.t > 400) { start = null; return; }
    start = null;
    const quick = e.timeStamp - last < 350;
    last = e.timeStamp;
    if (!quick || !e.cancelable || e.target.closest('input, textarea, select, [contenteditable], .leaflet-container')) return;
    e.preventDefault();
    e.target.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window, clientX: t.clientX, clientY: t.clientY, screenX: t.screenX, screenY: t.screenY }));
  }, { passive: false });
})();
