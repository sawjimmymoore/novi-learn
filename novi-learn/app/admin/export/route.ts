import {db} from "../../../lib/db"; import {csvCell} from "../../../lib/validate.mjs";
export const dynamic="force-dynamic";
export async function GET(){
  const r=await db("inquiries?order=created_at.desc&limit=1000").catch(()=>null);
  if(!r?.ok) return new Response("Unavailable",{status:502});
  const cols=["created_at","name","email","who","batch","marketing","source","status","message"];
  const rows:any[]=await r.json();
  const csv=[cols,...rows.map(x=>cols.map(c=>x[c]))].map(l=>l.map(csvCell).join(",")).join("\r\n");
  return new Response(csv,{headers:{"Content-Type":"text/csv; charset=utf-8","Content-Disposition":'attachment; filename="inquiries.csv"'}});
}
