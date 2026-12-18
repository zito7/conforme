// 🧪 the legal pages say what the law asks for
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs"), path = require("path");
const read = (f) => fs.readFileSync(path.join(__dirname, "..", f), "utf8");

test("privacy policy covers Loi 25 essentials", () => {
  const p = read("confidentialite.html");
  for (const must of ["Responsable de la protection", "Aucune vente", "Vos droits", "suppression", "Incidents de confidentialité", "Commission d’accès à l’information", "hors du Québec", "Robot conversationnel"]) assert.ok(p.includes(must), must);
});

test("terms state renewal, easy cancellation and the refund policy", () => {
  const c = read("conditions.html");
  for (const must of ["Renouvellement", "Annulation", "en tout temps", "Remboursement", "14 jours", "avant taxes", "pas un avis juridique"]) assert.ok(c.includes(must), must);
});

test("no third-party trackers or fonts, and no testimonials on the site", () => {
  const i = read("index.html");
  assert.ok(!/googleapis|gstatic|google-analytics|gtag|facebook\.net|hotjar/i.test(i));
  assert.ok(!/témoignage|testimonial|★★★★★/i.test(i));
});

test("the site links to both legal pages and offers data deletion", () => {
  const i = read("index.html");
  assert.ok(i.includes('href="confidentialite.html"') && i.includes('href="conditions.html"'));
  assert.ok(i.includes('id="wipe"'));
});

test("kids: the service is for businesses and adults, and the policy says so", () => {
  assert.match(read("conditions.html"), /18 ans et plus/);
  assert.match(read("confidentialite.html"), /moins de 14 ans/);
});

test("third-party code and data are credited with their licences", () => {
  const n = read("THIRD-PARTY-NOTICES.md");
  for (const must of ["Tesseract.js", "Apache-2.0", "Archivo", "Open Font License", "wordfreq", "CC BY-SA 4.0"]) assert.ok(n.includes(must), must);
  for (const f of ["vendor/LICENSE-tesseract.js.md", "vendor/LICENSE-tesseract.js-core", "fonts/LICENSE-Archivo-OFL.txt"]) assert.ok(fs.existsSync(path.join(__dirname, "..", f)), f);
  assert.match(read("conditions.html"), /wordfreq/);
});

test("every text field has a length limit", () => {
  const i = read("index.html");
  for (const id of ["coName", "markIn", "licIn", "surl", "ta"]) assert.match(i, new RegExp(`id="${id}"[^>]*maxlength="\\d+"`), id);
});
