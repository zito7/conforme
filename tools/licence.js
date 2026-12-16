#!/usr/bin/env node
// 🔑 Licence keys for Conforme.
//   node tools/licence.js keygen                       → creates keys/private.jwk (KEEP SECRET) and writes the public key into src/config.js
//   node tools/licence.js issue "Épicerie Tremblay" pme 2027-12-31 [email]
//   node tools/licence.js check <key>
const fs = require("fs"), path = require("path");
const L = require("../src/licence.js");
const root = path.join(__dirname, "..");
const PRIV = process.env.CONFORME_PRIVATE_KEY_FILE || path.join(root, "keys", "private.jwk");
const CONFIG = path.join(root, "src", "config.js");

(async () => {
  const [cmd, ...a] = process.argv.slice(2);
  if (cmd === "keygen") {
    if (fs.existsSync(PRIV)) { console.error("⚠️  " + PRIV + " exists already. Delete it first if you really want new keys (old licences will stop working)."); process.exit(1); }
    const { privateJwk, publicJwk } = await L.generateKeys();
    fs.mkdirSync(path.dirname(PRIV), { recursive: true });
    fs.writeFileSync(PRIV, JSON.stringify(privateJwk, null, 2), { mode: 0o600 });
    const cfg = fs.readFileSync(CONFIG, "utf8").replace(/publicKey:\s*\{[^}]*\}/, "publicKey: " + JSON.stringify({ kty: publicJwk.kty, crv: publicJwk.crv, x: publicJwk.x, y: publicJwk.y }));
    fs.writeFileSync(CONFIG, cfg);
    console.log("✅ Private key: " + PRIV + "\n✅ Public key written to src/config.js");
  } else if (cmd === "issue") {
    const [company, plan, expires, email] = a;
    if (!company || !L.PLANS[plan] || plan === "free" || !/^\d{4}-\d{2}-\d{2}$/.test(expires || "")) {
      console.error('Usage: node tools/licence.js issue "Company name" pme|pro YYYY-MM-DD [email]'); process.exit(1);
    }
    const priv = JSON.parse(fs.readFileSync(PRIV, "utf8"));
    const key = await L.issue(priv, { c: company, p: plan, e: expires, i: new Date().toLocaleDateString("en-CA"), ...(email ? { m: email } : {}) });
    console.log(key);
  } else if (cmd === "check") {
    const cfg = fs.readFileSync(CONFIG, "utf8"), pub = JSON.parse(cfg.match(/publicKey:\s*(\{[^}]*\})/)[1]);
    console.log(await L.verify(pub, a[0]));
  } else {
    console.log('keygen | issue "Company" pme|pro YYYY-MM-DD [email] | check <key>');
  }
})();
