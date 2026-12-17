// 🧰 Conforme — browser helpers only (splitting words, reading CSV). The analysis engine runs on the Conforme server.
(function (root) {
  const norm = (w) => String(w).toLowerCase().normalize("NFC").replace(/^[^a-zà-ÿœæ0-9]+|[^a-zà-ÿœæ0-9]+$/g, "");

  function tokenize(text) {
    return (String(text).match(/[A-Za-zÀ-ÖØ-öø-ÿŒœÆæ0-9][A-Za-zÀ-ÖØ-öø-ÿŒœÆæ0-9'’.,%°$-]*/g) || [])
      .flatMap((t) => t.split(/['’]/).filter(Boolean))
      .map((t) => t.replace(/[.,-]+$/, ""))
      .filter((t) => t.length);
  }

  function parseCSV(text) {
    const s = String(text).replace(/^\uFEFF/, "");
    const first = s.split(/\r?\n/)[0] || "";
    const sep = (first.match(/;/g) || []).length > (first.match(/,/g) || []).length ? ";" : first.includes("\t") && !first.includes(",") ? "\t" : ",";
    const rows = []; let row = [], cell = "", q = false;
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (q) { if (ch === '"' && s[i + 1] === '"') { cell += '"'; i++; } else if (ch === '"') q = false; else cell += ch; }
      else if (ch === '"') q = true;
      else if (ch === sep) { row.push(cell); cell = ""; }
      else if (ch === "\n" || ch === "\r") { if (ch === "\r" && s[i + 1] === "\n") i++; row.push(cell); cell = ""; if (row.some((x) => x.trim() !== "")) rows.push(row); row = []; }
      else cell += ch;
    }
    row.push(cell);
    if (row.some((x) => x.trim() !== "")) rows.push(row);
    return rows;
  }

  const stripHTML = (h) => String(h).replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/gi, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&#39;|&rsquo;/g, "'");

  function guessColumns(header) {
    const want = /(title|titre|nom|name|description|body|desc|résumé|summary|caract|feature)/i;
    const skip = /(handle|sku|id$|url|image|price|prix|vendor|tag|seo|status|barcode|weight|qty|inventory|variant|option.*value|gtin|mpn|_en$|\(en\)|english|anglais)/i;
    return header.map((h, i) => (want.test(h) && !skip.test(h) ? i : -1)).filter((i) => i >= 0);
  }

  // 📦 CSV → products to send, in chunks the server accepts (≤ 50 products, ≤ 30 000 characters)
  function catalogItems(csv, cols) {
    const rows = parseCSV(csv);
    const header = rows[0] || [];
    const use = cols && cols.length ? cols : guessColumns(header);
    const nameCol = use[0] ?? 0, items = [];
    for (let r = 1; r < rows.length; r++) {
      const text = use.map((i) => stripHTML(rows[r][i] || "")).join(" \n ").slice(0, 20000);
      if (text.trim()) items.push({ row: r + 1, name: stripHTML(rows[r][nameCol] || "").trim().slice(0, 80), text });
    }
    return { header, cols: use, items };
  }
  function chunks(items, maxItems = 50, maxChars = 30000) {
    const out = []; let cur = [], n = 0;
    for (const it of items) {
      if (cur.length && (cur.length >= maxItems || n + it.text.length > maxChars)) { out.push(cur); cur = []; n = 0; }
      cur.push(it); n += it.text.length;
    }
    if (cur.length) out.push(cur);
    return out;
  }

  const api = { norm, tokenize, parseCSV, stripHTML, guessColumns, catalogItems, chunks };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.ConformeUtil = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
