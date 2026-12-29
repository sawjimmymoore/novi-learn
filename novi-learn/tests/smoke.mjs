// Run against a running server: npm run smoke
import assert from "node:assert/strict";
const B = process.env.BASE || "http://localhost:3000";
for (const p of ["/", "/courses/project-based-english", "/english-test", "/english-levels", "/about", "/contact"]) assert.equal((await fetch(B + p)).status, 200, p);
const t = await (await fetch(B + "/api/test/start")).text();
assert.ok(!/correctOptionId|explanation|intendedBand/.test(t), "answer key leaked");
const post = (p, b, h = {}) => fetch(B + p, { method: "POST", headers: h, body: b }).then(r => r.status);
assert.equal(await post("/api/test/submit", JSON.stringify({ version: JSON.parse(t).version, answers: {} })), 200);
assert.equal(await post("/api/test/submit", "junk"), 400);
assert.equal(await post("/api/inquiry", "{}", { origin: "https://evil.test" }), 403);
assert.equal((await fetch(B + "/admin")).status, 401);
assert.equal((await fetch(B + "/admin/export")).status, 401);
assert.equal(await post("/api/results", "{}"), 400);
console.log("smoke ok");
