'use strict';
/* Synchronisation über eine JSON-Datei in einem privaten GitHub-Repo (wie Kochkompass/Chronika).
   Zusammenführen pro Eintrag nach Änderungszeit (m): Lernstand jeder Karte, eigene Wörter, Grammatik, Texte, Tage.
   So überschreibt kein Gerät die Arbeit eines anderen. Jeder Sync ist ein Commit → frühere Stände abrufbar. */
const Sync = (() => {
  const CFG_KEY = 'lg.sync';
  const DEF = { repo: '', token: '', file: 'lingora-daten.json' };
  const MAPS = ['srs', 'own', 'gram', 'read', 'days'];
  const state = { busy: false, last: 0, error: '', dirty: false };
  let timer = null;

  function cfg() { try { return Object.assign({}, DEF, JSON.parse(localStorage.getItem(CFG_KEY) || '{}')); } catch (e) { return Object.assign({}, DEF); } }
  function setCfg(c) { try { localStorage.setItem(CFG_KEY, JSON.stringify(c)); } catch (e) { /* privat */ } }
  /* Synchronisiert wird erst, wenn auch ein Profil gewählt ist */
  const enabled = () => { const c = cfg(); return !!(c.repo && c.token && c.profile); };
  const syncedKey = () => 'lg.synced@' + cfg().file;
  function loadLast() { try { state.last = +localStorage.getItem(syncedKey()) || 0; } catch (e) { state.last = 0; } }
  loadLast();

  const b64enc = s => { const b = new TextEncoder().encode(s); let bin = ''; for (let i = 0; i < b.length; i += 0x8000) bin += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000)); return btoa(bin); };
  const b64dec = s => { const bin = atob(s.replace(/\s/g, '')); const b = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) b[i] = bin.charCodeAt(i); return new TextDecoder().decode(b); };
  const headers = c => ({ Authorization: 'Bearer ' + c.token.trim(), Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' });
  async function gh(c, method, body, ref) {
    const url = 'https://api.github.com/repos/' + c.repo.trim() + '/contents/' + c.file.split('/').map(encodeURIComponent).join('/') + (ref ? '?ref=' + encodeURIComponent(ref) : '');
    return fetch(url, { method, cache: 'no-store', headers: Object.assign(headers(c), body ? { 'Content-Type': 'application/json' } : {}), body: body ? JSON.stringify(body) : undefined });
  }
  function explain(res) {
    if (res.status === 401) return 'Token ungültig oder abgelaufen';
    if (res.status === 403) return 'Keine Berechtigung (Token braucht „Contents: Read and write“)';
    if (res.status === 404) return 'Repo nicht gefunden (Name prüfen, Token muss Zugriff darauf haben)';
    return 'GitHub-Fehler ' + res.status;
  }
  async function readFile(res) {
    const j = await res.json();
    let text = j.content ? b64dec(j.content) : '';
    if (!text && j.download_url) text = await (await fetch(j.download_url, { cache: 'no-store', headers: headers(cfg()) })).text();
    let data;
    try { data = JSON.parse(text); } catch (e) { throw new Error('Datei im Repo ist kein gültiges JSON'); }
    if (!data || data.format !== 'lingora-sync') throw new Error('Datei im Repo ist keine Lingora-Datei');
    return { data, sha: j.sha };
  }

  function merge(L, R) {
    const out = { tomb: Object.assign({}, R.tomb || {}) };
    Object.keys(L.tomb || {}).forEach(k => { out.tomb[k] = Math.max(out.tomb[k] || 0, L.tomb[k]); });
    MAPS.forEach(f => {
      const a = L[f] || {}, b = R[f] || {}, o = {};
      new Set(Object.keys(a).concat(Object.keys(b))).forEach(k => {
        const x = a[k], y = b[k];
        let w = !x ? y : !y ? x : ((y.m || 0) > (x.m || 0) ? y : x);
        if (f === 'days' && x && y) w = { xp: Math.max(x.xp || 0, y.xp || 0), cards: Math.max(x.cards || 0, y.cards || 0), ex: Math.max(x.ex || 0, y.ex || 0), m: Math.max(x.m || 0, y.m || 0) };
        if (f === 'days' && x && y && (x.daily || y.daily)) w.daily = 1;
        if ((out.tomb[f + ':' + k] || 0) > (w.m || 0)) return;
        o[k] = w;
      });
      out[f] = o;
    });
    const lp = L.prefs || {}, rp = R.prefs || {};
    out.prefs = Object.assign({}, DEF_PREFS, (rp.m || 0) > (lp.m || 0) ? rp : lp);
    if (typeof migratePrefs === 'function') migratePrefs(out.prefs);
    return out;
  }
  const pick = X => { const o = { tomb: X.tomb, prefs: X.prefs }; MAPS.forEach(f => { o[f] = X[f]; }); return o; };
  const same = (a, b) => JSON.stringify(pick(a)) === JSON.stringify(pick(b));
  const payload = M => Object.assign({ format: 'lingora-sync', v: 1, saved: Date.now() }, pick(M));
  function apply(M) { Object.assign(S, pick(M)); persist(); if (typeof resetLexicon === 'function') resetLexicon(); }

  async function run(attempt) {
    const c = cfg();
    const res = await gh(c, 'GET');
    let remote = null, sha = null;
    if (res.status === 200) { const f = await readFile(res); remote = f.data; sha = f.sha; }
    else if (res.status !== 404) throw new Error(explain(res));
    const L = pick(S);
    const M = remote ? merge(L, remote) : clone(L);
    const changedLocal = !same(M, L);
    if (changedLocal) apply(M);
    const push = !remote || !same(M, remote);
    if (push) {
      const put = await gh(c, 'PUT', { message: 'Lingora Sync', content: b64enc(JSON.stringify(payload(M))), sha: sha || undefined });
      if (put.status === 409 || put.status === 422) { if (attempt < 2) return run(attempt + 1); throw new Error('Konflikt beim Speichern, bitte nochmal versuchen'); }
      if (!put.ok) throw new Error(explain(put));
    }
    return { changedLocal, pushed: push };
  }
  /* Mitteilung nur, wenn bewusst ausgelöst */
  async function now(manual) {
    if (!enabled()) return;
    if (state.busy) { state.dirty = true; return; }
    clearTimeout(timer);
    state.busy = true; state.error = ''; ui();
    try {
      const r = await run(0);
      state.last = Date.now();
      try { localStorage.setItem(syncedKey(), String(state.last)); } catch (e) { /* privat */ }
      if (r.changedLocal && typeof afterSync === 'function') afterSync();
      if (manual && typeof toast === 'function') toast(r.changedLocal ? 'Neue Daten geladen' : (r.pushed ? 'Gespeichert' : 'Alles aktuell'));
    } catch (e) {
      state.error = (e && e.message === 'Failed to fetch') ? 'Keine Verbindung' : (e && e.message) || 'Unbekannter Fehler';
      if (manual && typeof toast === 'function') toast('Sync fehlgeschlagen: ' + state.error);
    }
    state.busy = false; ui();
    if (state.dirty) { state.dirty = false; schedule(1500); }
  }
  function schedule(ms) { if (!enabled()) return; clearTimeout(timer); timer = setTimeout(() => now(false), ms || 4000); }
  function onSave() { if (enabled()) schedule(4000); }
  /* ---- Profile: Dateien im Ordner „profile/“ des Daten-Repos ---- */
  const DIR = 'profile';
  const cleanName = n => String(n || '').replace(/[\\/?%*:|"<>#\u0000-\u001f]/g, '').replace(/\s+/g, ' ').trim().slice(0, 40);
  const pathOf = name => DIR + '/' + cleanName(name) + '.json';
  async function api(c, path) {
    return fetch('https://api.github.com/repos/' + c.repo.trim() + '/contents/' + path.split('/').map(encodeURIComponent).join('/'), { cache: 'no-store', headers: headers(c) });
  }
  async function listProfiles(repo, token) {
    const c = Object.assign(cfg(), { repo, token });
    const r = await api(c, DIR);
    let list = [];
    if (r.status === 200) list = (await r.json()).filter(x => x.type === 'file' && /\.json$/i.test(x.name)).map(x => ({ name: x.name.replace(/\.json$/i, ''), path: x.path }));
    else if (r.status !== 404) throw new Error(explain(r));
    /* Lernstand aus der Zeit vor den Profilen (eine Datei im Hauptordner) */
    let legacy = null;
    const r2 = await api(c, DEF.file);
    if (r2.status === 200) legacy = DEF.file;
    return { list: list.sort((a, b) => a.name.localeCompare(b.name, 'de')), legacy };
  }
  /* Neues Profil aus einer vorhandenen Datei anlegen (die alte Datei bleibt unverändert liegen) */
  async function copyTo(repo, token, from, name) {
    const c = Object.assign(cfg(), { repo, token, file: from });
    const res = await gh(c, 'GET');
    if (res.status !== 200) throw new Error(explain(res));
    const { data } = await readFile(res);
    const to = Object.assign({}, c, { file: pathOf(name) });
    const ex = await gh(to, 'GET');
    if (ex.status === 200) throw new Error('Ein Profil „' + cleanName(name) + '“ gibt es schon');
    const put = await gh(to, 'PUT', { message: 'Lingora: Profil „' + cleanName(name) + '“ angelegt', content: b64enc(JSON.stringify(Object.assign(data, { saved: Date.now() }))) });
    if (!put.ok) throw new Error(explain(put));
    return to.file;
  }
  function choose(repo, token, name, path) {
    setCfg(Object.assign(cfg(), { repo, token, profile: cleanName(name), file: path || pathOf(name) }));
    state.error = ''; loadLast();
  }
  async function test(repo, token) {
    const c = Object.assign(cfg(), { repo, token });
    const res = await fetch('https://api.github.com/repos/' + repo.trim(), { headers: headers(c), cache: 'no-store' });
    if (!res.ok) throw new Error(explain(res));
    const j = await res.json();
    if (j.permissions && j.permissions.push === false) throw new Error('Token darf nicht schreiben (Contents: Read and write fehlt)');
    return { private: !!j.private };
  }
  async function backups() {
    const c = cfg();
    const res = await fetch('https://api.github.com/repos/' + c.repo.trim() + '/commits?per_page=100&path=' + encodeURIComponent(c.file), { cache: 'no-store', headers: headers(c) });
    if (!res.ok) throw new Error(explain(res));
    const list = (await res.json()).map(x => ({ sha: x.sha, date: x.commit.committer.date }));
    const td = new Date().toDateString(), out = [], days = {};
    list.forEach(x => { const d = new Date(x.date).toDateString(); if (d === td) { if (out.filter(y => new Date(y.date).toDateString() === td).length < 10) out.push(x); } else if (!days[d]) { days[d] = 1; out.push(x); } });
    return out;
  }
  async function loadAt(sha) { const res = await gh(cfg(), 'GET', null, sha); if (res.status !== 200) throw new Error(explain(res)); return (await readFile(res)).data; }
  /* Stand zurückholen: alles aus der Sicherung gilt als neuester Stand */
  async function restore(sha) {
    const b = await loadAt(sha), t = Date.now() + 1, M = { tomb: {} };
    MAPS.forEach(f => {
      M[f] = {};
      Object.keys(b[f] || {}).forEach(k => { M[f][k] = Object.assign({}, b[f][k], { m: t }); });
      Object.keys(S[f] || {}).forEach(k => { if (!M[f][k]) M.tomb[f + ':' + k] = t; });
    });
    M.prefs = Object.assign({}, DEF_PREFS, b.prefs || {}, { m: t });
    apply(M);
    await now(false);
  }
  function ui() { if (typeof syncUi === 'function') syncUi(); }
  return { cfg, setCfg, enabled, state, now, schedule, onSave, test, backups, loadAt, restore, merge, listProfiles, copyTo, choose, cleanName, pathOf };
})();
