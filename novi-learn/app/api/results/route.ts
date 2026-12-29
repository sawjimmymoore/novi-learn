import bank from "../../../data/placement-test-bank.json"; import {scorePlacement} from "../../../data/scoring.mjs";
import {allow,ip,sameOrigin,readJson} from "../../../lib/guard.mjs"; import {parseResultRequest,resultEmail} from "../../../lib/email.mjs"; import {db} from "../../../lib/db";
const out=(status:number)=>Response.json({},{status});
export async function POST(req:Request){
  if(!sameOrigin(req)) return out(403);
  if(!allow("mail:"+ip(req),3,3600000)) return out(429);
  let who:any, result:any;
  try{const b=await readJson(req);who=parseResultRequest(b);if(!who||b.version!==bank.version) return out(400);result=scorePlacement(bank,b.answers);}catch{return out(400);}
  const key=process.env.RESEND_API_KEY, from=process.env.EMAIL_FROM; if(!key||!from) return out(503);
  if(!allow("to:"+who.email,2,86400000)) return out(429);
  const r=await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:`Bearer ${key}`,"Content-Type":"application/json"},body:JSON.stringify({from,to:who.email,...resultEmail(result)})}).catch(()=>null);
  if(!r?.ok) return out(502);
  if(who.marketing&&process.env.SUPABASE_URL) await db("subscribers",{method:"POST",body:JSON.stringify({email:who.email,level:result.resultLabel})}).catch(()=>null);
  return out(200);
}
