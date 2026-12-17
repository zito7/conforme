// 🛡️ the 14 attacks from "what a hacker tries on your vibe-coded app", where they apply to Conforme
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs"), path = require("path");
const S = require("../src/store.js"), L = require("../src/licence.js");
const read = (f) => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
const XSS = `<img src=x onerror=alert(1)>`;

test("#3 / #13: no secret key anywhere in the published files", () => {
  const files = ["index.html", "src/config.js", "src/app.js", "extension/background.js", "extension/popup.js", "monitor/billing.js"];
  for (const f of files) assert.doesNotMatch(read(f), /sk_(test|live)_[A-Za-z0-9]{10}|rk_(test|live)_|re_[A-Za-z0-9]{8}_|whsec_/, f);
  assert.ok(!require("../src/config.js").publicKey.d, "private licence key must never ship");
  for (const g of ["keys/", "*.jwk", "monitor/clients.json", "monitor/state/"]) assert.ok(read(".gitignore").includes(g), g);
});

test("#6 / #8: a forged or edited licence never unlocks a plan", async () => {
  const { privateJwk } = await L.generateKeys();
  const pub = require("../src/config.js").publicKey;
  const forged = await L.issue(privateJwk, { c: "Pirate", p: "pro", e: "2099-12-31" });
  assert.equal((await L.verify(pub, forged)).valid, false);
});

test("#11 / #12: a hostile backup file is cleaned before use", () => {
  const evil = JSON.stringify({ app: "conforme", companies: [{ id: 'a"><img>', name: XSS, logo: "javascript:alert(1)", marks: [XSS, 42, { x: 1 }] }],
    settings: { current: "nope", licence: { evil: 1 } },
    analyses: [{ id: "x", companyId: 'a"><img>', type: "photo", level: XSS, key: "alert(1)", date: "nope", name: XSS, details: { thumb: "javascript:1", missing: ["javascript:alert(1)", "https://ok.test/"] } },
      { companyId: "zzz", type: "<script>", level: "pass" }] });
  const s = S.importJSON(evil);
  const c = s.companies[0];
  assert.match(c.id, /^[a-z0-9]+$/i); assert.equal(c.logo, ""); assert.deepEqual(c.marks, [XSS]);
  assert.equal(s.settings.licence, ""); assert.equal(s.settings.current, c.id);
  assert.equal(s.analyses.length, 0, "analyses pointing at unknown companies are dropped");
});

test("#11: hostile analysis fields are reduced to known values", () => {
  const ok = JSON.stringify({ app: "conforme", companies: [{ id: "abcd1234", name: "A" }],
    analyses: [{ id: "a1b2c3d4", companyId: "abcd1234", type: "site", level: XSS, key: "alert(1)", date: "2026-12-17", name: XSS,
      summary: { pages: 3, "<x>": 1, coverage: "1" }, details: { thumb: "javascript:1", missing: ["javascript:alert(1)", "https://ok.test/"], untranslated: [{ url: "javascript:x", sentences: ["a"] }] } }] });
  const a = S.importJSON(ok).analyses[0];
  assert.equal(a.level, "unknown"); assert.equal(a.key, null); assert.ok(!a.details.thumb);
  assert.deepEqual(a.details.missing, ["https://ok.test/"]); assert.deepEqual(a.details.untranslated, []);
  assert.deepEqual(Object.keys(a.summary).sort(), ["coverage", "pages"]);
});

test("#11: the page forbids inline scripts and outside hosts (Content Security Policy)", () => {
  const i = read("index.html");
  const csp = (i.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/) || [])[1] || "";
  assert.match(csp, /default-src 'self'/); assert.match(csp, /object-src 'none'/);
  assert.doesNotMatch(csp, /'unsafe-eval'|script-src[^;]*'unsafe-inline'/);
  assert.equal((i.match(/<script>/g) || []).length, 0, "no inline <script>");
  assert.doesNotMatch(i, /\son(error|load|click)=/i, "no inline event handlers");
});

test("#11: links built from crawled or imported data only allow http(s)", () => {
  const a = read("src/app.js");
  assert.match(a, /const safeUrl=/);
  assert.doesNotMatch(a, /href="\$\{esc\(u\)\}"|href="\$\{esc\(p\.url\)\}"/, "every data-driven href goes through safeUrl");
});

test("#1 / #2 / #14: no admin route, no server, no database to query", () => {
  assert.ok(!fs.existsSync(path.join(__dirname, "..", "admin")));
  assert.doesNotMatch(read("src/app.js"), /fetch\(\s*["'`]https?:/, "the app calls no server");
});

test("extension: only its own pages can command it, and it only talks to the Conforme site", () => {
  const m = JSON.parse(read("extension/manifest.json"));
  assert.deepEqual(m.content_scripts[0].matches, ["https://zito7.github.io/conforme/*"]);
  assert.ok(!m.host_permissions && !m.externally_connectable);
  const bg = read("extension/background.js");
  assert.match(bg, /sender\.id !== chrome\.runtime\.id/); assert.match(bg, /getURL\(""\)/);
  assert.doesNotMatch(bg, /msg\.app/);
});

test("#4 / #5 / #6: prices and quantities live at Stripe, licences only come from Stripe's own records", () => {
  const b = read("monitor/billing.js");
  assert.match(b, /api\.stripe\.com\/v1\//);
  const merci = (read("src/app.js").match(/if\(h==="merci"\)\{[^}]*\}/) || [""])[0];
  assert.ok(merci, "merci route found");
  assert.doesNotMatch(merci, /applyLicence|settings\.licence/, "the thank-you page never grants a licence");
});
