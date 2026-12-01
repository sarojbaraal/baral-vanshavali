// Editing helpers for the one-box date input ("YYYY-MM-DD", Latin digits in, Nepali digits shown by the component).

/** digits → "YYYY", "YYYY-MM" or "YYYY-MM-DD"; a month/day that can only be one digit long gets its leading 0. */
export function fmtDate(digits: string): string {
  const y = digits.slice(0, 4);
  let rest = digits.slice(4);
  let m = "";
  let d = "";
  if (rest) {
    if (+rest[0] > 1) rest = "0" + rest;
    m = rest.slice(0, 2);
    rest = rest.slice(2);
  }
  if (rest) {
    if (+rest[0] > 3) rest = "0" + rest;
    d = rest.slice(0, 2);
  }
  return [y, m, d].filter((x, i) => x || i === 0).join("-");
}

/**
 * What the box shows after an edit. Digits typed one after another (or pasted without hyphens) flow into year / month / day.
 * Once the text has hyphens each part is edited on its own, so deleting or retyping one digit of the year or month never
 * shifts the rest of the date. `grow`: the text got longer (typing); only then does a lone month/day digit that cannot start
 * a valid month/day get its leading 0.
 */
export function reflowDate(raw: string, grow: boolean): string {
  const clean = raw.replace(/[^\d-]/g, "");
  if (!clean.includes("-")) return fmtDate(clean.slice(0, 8));
  const parts = clean.split("-");
  const y = parts[0].slice(0, 4);
  let m = parts[1] || "";
  let d = parts[2] || "";
  if (parts[0].length > 4) m = parts[0].slice(4) + m;
  if (m.length > 2) { d = m.slice(2) + d; m = m.slice(0, 2); }
  d = d.slice(0, 2);
  if (grow && m.length === 1 && +m > 1 && parts.length === 2) m = "0" + m;
  if (grow && d.length === 1 && +d > 3 && parts.length === 3) d = "0" + d;
  let out = y;
  if (parts.length > 1 || m) out += "-" + m;
  if (parts.length > 2 || d) out += "-" + d;
  return out;
}
