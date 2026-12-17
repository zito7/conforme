// 🧪 browser helpers: words, CSV, chunks sent to the server
const test = require("node:test");
const assert = require("node:assert/strict");
const U = require("../src/util.js");

test("apostrophes split French elisions", () => assert.deepEqual(U.tokenize("l’eau d'érable"), ["l", "eau", "d", "érable"]));

test("CSV parser handles quotes, commas, newlines and semicolons", () => {
  assert.deepEqual(U.parseCSV('Title,Body\n"Tea, green","Line 1\nLine ""2"""\n'), [["Title", "Body"], ["Tea, green", 'Line 1\nLine "2"']]);
  assert.deepEqual(U.parseCSV("nom;description\nThé;Vert"), [["nom", "description"], ["Thé", "Vert"]]);
});

test("Shopify export: title and body are read, handle, price and images are skipped", () => {
  assert.deepEqual(U.guessColumns(["Handle", "Title", "Body (HTML)", "Vendor", "Variant Price", "Image Src"]), [1, 2]);
  const r = U.catalogItems("Handle,Title,Body (HTML)\na,Tea,<p>Fresh <b>tea</b></p>\nb,,\n");
  assert.equal(r.items.length, 1); assert.equal(r.items[0].row, 2); assert.match(r.items[0].text, /Fresh\s+tea/);
});

test("chunks respect the server's limits (50 products, 30 000 characters)", () => {
  const items = Array.from({ length: 120 }, (_, i) => ({ row: i, name: "p", text: "x".repeat(i === 7 ? 29000 : 100) }));
  const c = U.chunks(items);
  assert.ok(c.every((ch) => ch.length <= 50 && ch.reduce((n, i) => n + i.text.length, 0) <= 30000));
  assert.equal(c.flat().length, 120);
});
