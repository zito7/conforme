// 🧾 checks a certified report's signature with Conforme's public key, entirely in the browser
{
  const $ = (id) => document.getElementById(id);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const TYPE = { catalog: "Catalogue", site: "Site web", photo: "Photo d’étiquette ou d’affiche", text: "Texte" };
  const LEVEL = { pass: "Conforme en apparence", warn: "À corriger", fail: "Non conforme", unknown: "Indéterminé" };
  const L = ConformeLicence;
  async function check(token) {
    const res = $("res");
    token = String(token || "").trim();
    if (!token) { res.className = "v none"; res.innerHTML = "<b>Aucun rapport à vérifier</b>Ouvrez le lien imprimé sur le rapport, ou collez son code ci-dessous."; return; }
    let p = null;
    try {
      const [body, sig] = token.split(".");
      const key = await crypto.subtle.importKey("jwk", ConformeConfig.reportKey, { name: "ECDSA", namedCurve: "P-256" }, false, ["verify"]);
      if (await crypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, key, L.b64u.dec(sig), new TextEncoder().encode(body))) p = JSON.parse(new TextDecoder().decode(L.b64u.dec(body)));
    } catch (e) {}
    if (!p || p.v !== 1) { res.className = "v bad"; res.innerHTML = "<b>Rapport non authentique</b>Ce code n’a pas été signé par Conforme, ou il a été modifié."; return; }
    const s = p.s || {};
    const sum = p.t === "catalog" ? `${s.pass ?? 0} conformes · ${s.warn ?? 0} à corriger · ${s.fail ?? 0} non conformes (${s.total ?? 0} produits)`
      : p.t === "site" ? `${s.pages ?? 0} pages · ${s.frPages ?? 0} pages françaises · couverture ${Math.round((s.coverage || 0) * 100)} % · ${s.untranslatedCount ?? 0} phrases anglaises${s.origin ? " · " + s.origin : ""}`
      : `${s.fr ?? 0} mots français · ${s.en ?? 0} mots anglais`;
    res.className = "v ok";
    res.innerHTML = `<b>Rapport authentique</b>Produit et signé par Conforme. Il n’a pas été modifié.<dl style="margin-top:12px">
<dt>N°</dt><dd>${esc(String(p.id).slice(0, 8).toUpperCase())}</dd><dt>Entreprise</dt><dd>${esc(p.c)}</dd><dt>Analyse</dt><dd>${esc(TYPE[p.t] || p.t)}${p.n ? " · " + esc(p.n) : ""}</dd>
<dt>Date</dt><dd>${esc(new Date(p.d).toLocaleString("fr-CA", { dateStyle: "long", timeStyle: "short" }))}</dd><dt>Résultat</dt><dd>${esc(LEVEL[p.l] || p.l)}</dd><dt>Détail</dt><dd>${esc(sum)}</dd></dl>`;
  }
  const fromHash = () => decodeURIComponent(location.hash.slice(1));
  if (location.hash.length > 1) { $("tok").value = fromHash(); check(fromHash()); }
  $("go").addEventListener("click", () => check($("tok").value));
  window.addEventListener("hashchange", () => { $("tok").value = fromHash(); check(fromHash()); });
}
