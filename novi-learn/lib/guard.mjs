// In memory limiter: per server instance. Use a shared store (e.g. Upstash) for strict limits on Vercel.
const hits = new Map();
export function allow(key, max, windowMs, now = Date.now()) {
  if (hits.size > 5000) hits.clear();
  const list = (hits.get(key) ?? []).filter(t => now - t < windowMs);
  if (list.length >= max) return false;
  list.push(now); hits.set(key, list); return true;
}
export const ip = req => req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
export function sameOrigin(req) {
  const o = req.headers.get("origin");
  if (!o) return true;
  try { return new URL(o).host === req.headers.get("host"); } catch { return false; }
}
export async function readJson(req, limit = 5000) {
  const text = await req.text();
  if (text.length > limit) throw new Error("too large");
  return JSON.parse(text);
}
