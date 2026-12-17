// 💾 Conforme — "Mon espace": companies, analyses, settings. IndexedDB in the browser, memory elsewhere.
(function (root) {
  const DB = "conforme", OS = "kv", VERSION = 1;
  const mem = new Map();
  let dbp = null;
  function open() {
    if (typeof indexedDB === "undefined") return Promise.resolve(null);
    if (!dbp) dbp = new Promise((res) => {
      try {
        const r = indexedDB.open(DB, VERSION);
        r.onupgradeneeded = () => r.result.createObjectStore(OS);
        r.onsuccess = () => res(r.result);
        r.onerror = () => res(null);
      } catch (e) { res(null); }
    });
    return dbp;
  }
  async function get(k, d) {
    const db = await open();
    if (!db) return mem.has(k) ? structuredClone(mem.get(k)) : d;
    return new Promise((res) => { const t = db.transaction(OS).objectStore(OS).get(k); t.onsuccess = () => res(t.result === undefined ? d : t.result); t.onerror = () => res(d); });
  }
  async function set(k, v) {
    const db = await open();
    if (!db) { mem.set(k, structuredClone(v)); return; }
    return new Promise((res) => { const t = db.transaction(OS, "readwrite"); t.objectStore(OS).put(v, k); t.oncomplete = () => res(); t.onerror = () => res(); });
  }

  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  async function load() {
    let companies = await get("companies", null);
    if (!companies || !companies.length) companies = [{ id: uid(), name: "", logo: "", marks: [] }];
    const settings = await get("settings", { current: companies[0].id, licence: "", lang: "" });
    if (!companies.some((c) => c.id === settings.current)) settings.current = companies[0].id;
    const analyses = await get("analyses", []);
    return { companies, settings, analyses };
  }
  const save = (s) => Promise.all([set("companies", s.companies), set("settings", s.settings), set("analyses", s.analyses)]);

  // 🗃️ keep history lean: details are trimmed, the summary always stays
  function addAnalysis(state, a, max) {
    const item = { id: uid(), date: new Date().toISOString(), companyId: state.settings.current, ...a };
    state.analyses.unshift(item);
    const mine = state.analyses.filter((x) => x.companyId === item.companyId);
    if (isFinite(max) && mine.length > max) { const drop = new Set(mine.slice(max).map((x) => x.id)); state.analyses = state.analyses.filter((x) => !drop.has(x.id)); }
    return item;
  }

  function exportJSON(state) { return JSON.stringify({ app: "conforme", version: 1, exported: new Date().toISOString(), ...state }, null, 1); }
  // 🛡️ a backup file is untrusted input: keep only known fields, known values, plain strings
  const TYPES = ["photo", "text", "catalog", "site"], LEVELS = ["pass", "warn", "fail", "unknown"];
  const str = (v, max) => (typeof v === "string" ? v.slice(0, max) : "");
  const strs = (a, max, n) => (Array.isArray(a) ? a.filter((x) => typeof x === "string").slice(0, n).map((x) => x.slice(0, max)) : []);
  const httpUrl = (u) => (typeof u === "string" && /^https?:\/\//i.test(u) ? u.slice(0, 2000) : "");
  const num = (v) => (typeof v === "number" && isFinite(v) ? v : null);
  function cleanSummary(s) { const o = {}; if (s && typeof s === "object") for (const [k, v] of Object.entries(s)) if (/^[a-zA-Z]{1,30}$/.test(k)) { if (typeof v === "number" && isFinite(v)) o[k] = v; else if (typeof v === "string") o[k] = v.slice(0, 20); } return o; }
  function cleanDetails(t, d) {
    d = d && typeof d === "object" ? d : {};
    const o = { english: strs(d.english, 80, 500) };
    if (typeof d.thumb === "string" && /^data:image\/(jpeg|png|webp);base64,/.test(d.thumb) && d.thumb.length < 600000) o.thumb = d.thumb;
    if (d.excerpt) o.excerpt = str(d.excerpt, 1500);
    if (Array.isArray(d.items)) o.items = d.items.slice(0, 5000).map((i) => ({ row: num(i && i.row) || 0, name: str(i && i.name, 200), level: LEVELS.includes(i && i.level) ? i.level : "unknown", fr: num(i && i.fr), english: strs(i && i.english, 80, 20) }));
    if (Array.isArray(d.missing)) o.missing = d.missing.map(httpUrl).filter(Boolean).slice(0, 1000);
    if (Array.isArray(d.untranslated)) o.untranslated = d.untranslated.slice(0, 200).map((p) => ({ url: httpUrl(p && p.url), sentences: strs(p && p.sentences, 400, 20) })).filter((p) => p.url);
    return o;
  }
  function importJSON(text) {
    const d = JSON.parse(text);
    if (!d || d.app !== "conforme" || !Array.isArray(d.companies) || !Array.isArray(d.analyses)) throw new Error("not a Conforme backup");
    const companies = d.companies.slice(0, 100).map((c) => ({
      id: /^[a-z0-9]{4,40}$/i.test(c && c.id) ? c.id : uid(), name: str(c && c.name, 200),
      logo: typeof (c && c.logo) === "string" && /^data:image\/(png|jpeg|webp);base64,/.test(c.logo) && c.logo.length < 600000 ? c.logo : "",
      marks: strs(c && c.marks, 80, 500),
    }));
    if (!companies.length) throw new Error("no company");
    const ids = new Set(companies.map((c) => c.id));
    const analyses = d.analyses.slice(0, 5000).filter((a) => a && TYPES.includes(a.type) && ids.has(a.companyId)).map((a) => ({
      id: /^[a-z0-9]{4,40}$/i.test(a.id) ? a.id : uid(), companyId: a.companyId, type: a.type,
      date: isNaN(Date.parse(a.date)) ? new Date().toISOString() : new Date(a.date).toISOString(),
      level: LEVELS.includes(a.level) ? a.level : "unknown", key: /^[a-zA-Z]{1,30}$/.test(a.key || "") ? a.key : null,
      name: str(a.name, 200), summary: cleanSummary(a.summary), details: cleanDetails(a.type, a.details),
      ...(a.cert && /^[\w-]+\.[\w-]+$/.test(a.cert.token || "") && a.cert.token.length < 4000 ? { cert: { token: a.cert.token, id: str(a.cert.id, 40) } } : {}),
    }));
    const s = d.settings || {};
    return { companies, analyses, settings: { current: ids.has(s.current) ? s.current : companies[0].id, licence: str(s.licence, 2000), lang: s.lang === "en" ? "en" : s.lang === "fr" ? "fr" : "" } };
  }

  // 📈 one compliance score per analysis, for the progress chart (0–100)
  function score(a) {
    const s = a.summary || {};
    if (a.type === "catalog") { const t = (s.pass || 0) + (s.warn || 0) + (s.fail || 0); return t ? Math.round(((s.pass || 0) + 0.5 * (s.warn || 0)) / t * 100) : null; }
    if (a.type === "site") return s.coverage == null ? null : Math.round(s.coverage * 100 * (s.untranslatedCount ? 0.9 : 1));
    return { pass: 100, warn: 50, fail: 0 }[a.level] ?? null;
  }

  // 🧹 delete everything (Loi 25: right to erasure)
  async function wipe() {
    mem.clear();
    const db = await open();
    if (db) { await new Promise((res) => { const t = db.transaction(OS, "readwrite"); t.objectStore(OS).clear(); t.oncomplete = res; t.onerror = res; }); db.close(); dbp = null; }
    if (typeof indexedDB !== "undefined") await new Promise((res) => { try { const r = indexedDB.deleteDatabase(DB); r.onsuccess = r.onerror = r.onblocked = res; } catch (e) { res(); } });
  }

  const api = { wipe, load, save, addAnalysis, exportJSON, importJSON, score, uid, _get: get, _set: set };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.ConformeStore = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
