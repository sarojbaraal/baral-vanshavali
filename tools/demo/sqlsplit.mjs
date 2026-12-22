// Splits a SQL script into statements, honouring '...' strings, "..." identifiers, $tag$...$tag$ bodies and comments.
export function splitSql(src) {
  const out = [];
  let i = 0, start = 0;
  const n = src.length;
  while (i < n) {
    const c = src[i], d = src[i + 1];
    if (c === "-" && d === "-") { while (i < n && src[i] !== "\n") i++; continue; }
    if (c === "/" && d === "*") { let depth = 1; i += 2; while (i < n && depth) { if (src[i] === "/" && src[i + 1] === "*") { depth++; i += 2; } else if (src[i] === "*" && src[i + 1] === "/") { depth--; i += 2; } else i++; } continue; }
    if (c === "'") { i++; while (i < n) { if (src[i] === "'" && src[i + 1] === "'") i += 2; else if (src[i] === "'") { i++; break; } else i++; } continue; }
    if (c === '"') { i++; while (i < n && src[i] !== '"') i++; i++; continue; }
    if (c === "$") {
      const m = /^\$([A-Za-z_][A-Za-z0-9_]*)?\$/.exec(src.slice(i, i + 64));
      if (m) { const tag = m[0]; const end = src.indexOf(tag, i + tag.length); i = end === -1 ? n : end + tag.length; continue; }
    }
    if (c === ";") { const s = src.slice(start, i + 1).trim(); if (s && s !== ";") out.push(s); start = i + 1; }
    i++;
  }
  const rest = src.slice(start).trim();
  if (rest) out.push(rest);
  return out;
}
