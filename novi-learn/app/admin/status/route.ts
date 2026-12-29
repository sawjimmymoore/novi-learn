import {db} from "../../../lib/db"; import {sameOrigin} from "../../../lib/guard.mjs"; import {STATUSES} from "../../../lib/validate.mjs";
export async function POST(req:Request){
  if(!sameOrigin(req)) return new Response("Forbidden",{status:403});
  const f=await req.formData(); const id=String(f.get("id")), status=String(f.get("status"));
  if(!/^[0-9a-f-]{36}$/i.test(id)||!STATUSES.includes(status)) return new Response("Invalid",{status:400});
  const r=await db(`inquiries?id=eq.${id}`,{method:"PATCH",body:JSON.stringify({status})}).catch(()=>null);
  if(!r?.ok) return new Response("Could not save",{status:502});
  return new Response(null,{status:303,headers:{Location:"/admin"}});
}
