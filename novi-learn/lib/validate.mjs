export const STATUSES = ["New inquiry", "Contacted", "Placement check", "Enrolled", "Closed"];
const s = (v, n) => typeof v === "string" ? v.trim().slice(0, n) : "";
export function parseInquiry(b) {
  if (!b || typeof b !== "object" || b.website || b.consent !== "on") return null;
  const row = { name: s(b.name, 80), email: s(b.email, 200).toLowerCase(), who: s(b.who, 10),
    batch: ["weekday", "weekend"].includes(b.batch) ? b.batch : "unsure",
    message: s(b.message, 1000), marketing: b.marketing === "on", source: s(b.source, 100) };
  return row.name && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(row.email) && ["adult", "guardian"].includes(row.who) ? row : null;
}
// Quote every cell and neutralise spreadsheet formulas.
export const csvCell = v => { let t = String(v ?? ""); if (/^[=+\-@\t\r]/.test(t)) t = "'" + t; return `"${t.replaceAll('"', '""')}"`; };
