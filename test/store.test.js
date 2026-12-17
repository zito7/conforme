// 🧪 workspace: history cap, backup round-trip, scores; extension copy stays in sync
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs"), path = require("path");
const S = require("../src/store.js");

test("history keeps the newest analyses up to the plan's cap", async () => {
  const st = await S.load();
  for (let i = 0; i < 25; i++) S.addAnalysis(st, { type: "text", level: "pass", name: "n" + i }, 20);
  assert.equal(st.analyses.length, 20);
  assert.equal(st.analyses[0].name, "n24");
});

test("backup export and import round-trip", async () => {
  const st = await S.load();
  st.companies[0].name = "Épicerie";
  S.addAnalysis(st, { type: "catalog", level: "warn", summary: { pass: 3, warn: 1, fail: 0 } });
  const back = S.importJSON(S.exportJSON(st));
  assert.equal(back.companies[0].name, "Épicerie");
  assert.equal(back.analyses.length, st.analyses.length);
  assert.throws(() => S.importJSON('{"hello":1}'));
});

test("progress scores", () => {
  assert.equal(S.score({ type: "catalog", summary: { pass: 3, warn: 2, fail: 5 } }), 40);
  assert.equal(S.score({ type: "site", summary: { coverage: 1, untranslatedCount: 0 } }), 100);
  assert.equal(S.score({ type: "photo", level: "warn" }), 50);
});

test("the extension carries the same engine as the site", () => {
  for (const f of ["lexicon.js", "conforme.js", "site.js"]) {
    assert.equal(fs.readFileSync(path.join(__dirname, "..", "src", f), "utf8"), fs.readFileSync(path.join(__dirname, "..", "extension", "lib", f), "utf8"), f);
  }
});

test("the extension manifest is valid MV3 with no blanket host access", () => {
  const m = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "extension", "manifest.json"), "utf8"));
  assert.equal(m.manifest_version, 3);
  assert.ok(!m.host_permissions, "sites are requested one at a time");
});

test("delete my data really empties the workspace", async () => {
  const st = await S.load();
  st.companies[0].name = "À effacer";
  S.addAnalysis(st, { type: "text", level: "pass" });
  await S.save(st);
  await S.wipe();
  const fresh = await S.load();
  assert.equal(fresh.analyses.length, 0);
  assert.equal(fresh.companies[0].name, "");
});
