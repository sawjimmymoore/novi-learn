import bank from "../../../../data/placement-test-bank.json";
import { scorePlacement } from "../../../../data/scoring.mjs";
import { allow, ip, sameOrigin, readJson } from "../../../../lib/guard.mjs";
export async function POST(req: Request) {
  if (!sameOrigin(req)) return Response.json({ error: "origin" }, { status: 403 });
  if (!allow("submit:" + ip(req), 30, 600000)) return Response.json({ error: "slow down" }, { status: 429 });
  try {
    const { version, answers } = await readJson(req);
    if (version !== bank.version) return Response.json({ error: "version" }, { status: 409 });
    return Response.json(scorePlacement(bank, answers));
  } catch { return Response.json({ error: "invalid" }, { status: 400 }); }
}
