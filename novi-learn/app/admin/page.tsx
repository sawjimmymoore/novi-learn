import {db} from "../../lib/db"; import {STATUSES} from "../../lib/validate.mjs";
export const dynamic="force-dynamic"; export const metadata={robots:{index:false}};
export default async function Admin(){const r=await db("inquiries?order=created_at.desc&limit=200").catch(()=>null);
if(!r?.ok) return <main className="wrap">Database is not configured or unavailable.</main>;
const rows:any[]=await r.json();
return <main className="wrap"><h1>Inquiries ({rows.length})</h1><p><a className="btn" href="/admin/export">Export CSV</a></p><div style={{overflowX:"auto"}}><table><thead><tr>{["Date","Name","Email","Who","Batch","Updates","Message","Status"].map(h=><th key={h}>{h}</th>)}</tr></thead>
<tbody>{rows.map(x=><tr key={x.id}>{[x.created_at.slice(0,10),x.name,x.email,x.who,x.batch,x.marketing?"Yes":"No",x.message].map((v,i)=><td key={i}>{v}</td>)}<td><form method="post" action="/admin/status"><input type="hidden" name="id" value={x.id}/><select name="status" defaultValue={x.status} aria-label={"Status for "+x.name}>{STATUSES.map(s=><option key={s}>{s}</option>)}</select> <button>Save</button></form></td></tr>)}</tbody></table></div></main>}
