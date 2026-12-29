export function parseResultRequest(b) {
  const email = typeof b?.email === "string" ? b.email.trim().toLowerCase() : "";
  if (email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || b.permission !== true) return null;
  return { email, marketing: b.marketing === true };
}
export function resultEmail(r, site = "https://novi-learn.com") {
  const rows = Object.entries(r.skills).map(([k, v]) => `${k}: ${v.correct} of ${v.total}`).join("\n");
  return { subject: "Your Novi English level result",
    text: `Your estimate: ${r.resultLabel}\nYou answered ${r.correct} of ${r.total}.\n\n${rows}\n\nThis is an informal written estimate, not a certificate.\n\nWant help with your next step? ${site}/contact` };
}
