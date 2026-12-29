import {db} from "../../../lib/db";
import {allow,ip,sameOrigin,readJson} from "../../../lib/guard.mjs";
import {parseInquiry} from "../../../lib/validate.mjs";
const out=(status:number)=>Response.json({},{status});
export async function POST(req:Request){
  if(!sameOrigin(req)) return out(403);
  if(!allow("inq:"+ip(req),5,600000)) return out(429);
  let row; try{row=parseInquiry(await readJson(req));}catch{return out(400);}
  if(!row) return out(400);
  if(!process.env.SUPABASE_URL||!process.env.SUPABASE_SERVICE_ROLE_KEY) return out(503);
  try{const r=await db("inquiries",{method:"POST",body:JSON.stringify(row)});return out(r.ok?200:502);}catch{return out(502);}
}
