// 🧪 licence keys: sign, verify, tamper, expire
const test = require("node:test");
const assert = require("node:assert/strict");
const L = require("../src/licence.js");

test("a signed key verifies, with plan, company and expiry", async () => {
  const { privateJwk, publicJwk } = await L.generateKeys();
  const k = await L.issue(privateJwk, { c: "Épicerie Tremblay", p: "pme", e: "2027-12-31", i: "2026-12-16" });
  const v = await L.verify(publicJwk, k, "2026-12-16");
  assert.deepEqual([v.valid, v.plan, v.company, v.expires], [true, "pme", "Épicerie Tremblay", "2027-12-31"]);
});

test("tampering with the plan breaks the signature", async () => {
  const { privateJwk, publicJwk } = await L.generateKeys();
  const k = await L.issue(privateJwk, { c: "A", p: "pme", e: "2027-12-31" });
  const [body, sig] = k.split(".");
  const forged = L.b64u.enc(new TextEncoder().encode(JSON.stringify({ c: "A", p: "pro", e: "2099-12-31" }))) + "." + sig;
  assert.equal((await L.verify(publicJwk, forged)).reason, "signature");
  assert.equal(body.length > 0, true);
});

test("a key from another key pair is rejected", async () => {
  const a = await L.generateKeys(), b = await L.generateKeys();
  const k = await L.issue(a.privateJwk, { c: "A", p: "pro", e: "2027-12-31" });
  assert.equal((await L.verify(b.publicJwk, k)).valid, false);
});

test("expired keys fall back to the free plan", async () => {
  const { privateJwk, publicJwk } = await L.generateKeys();
  const k = await L.issue(privateJwk, { c: "A", p: "pme", e: "2026-01-01" });
  const v = await L.verify(publicJwk, k, "2026-12-16");
  assert.deepEqual([v.valid, v.plan, v.reason], [false, "free", "expired"]);
});

test("garbage is rejected without throwing", async () => {
  const { publicJwk } = await L.generateKeys();
  for (const k of ["", "abc", "a.b", null]) assert.equal((await L.verify(publicJwk, k)).valid, false);
});

test("plan limits: trial is capped, paid plans are not", () => {
  assert.equal(L.limits("free").catalog, 50);
  assert.equal(L.limits("pme").catalog, Infinity);
  assert.equal(L.limits("pro").companies, 25);
  assert.equal(L.limits("nonsense").sitePages, 10);
});

test("the published public key is a real P-256 key", () => {
  const cfg = require("../src/config.js");
  assert.equal(cfg.publicKey.crv, "P-256"); assert.ok(cfg.publicKey.x && cfg.publicKey.y); assert.ok(!cfg.publicKey.d, "private part must never be published");
});
