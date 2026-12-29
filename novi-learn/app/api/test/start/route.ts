import bank from "../../../../data/placement-test-bank.json";
export const dynamic = "force-dynamic";
const shuffle = <T,>(a: T[]) => { const x=[...a]; for (let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]];} return x; };
export function GET() {
  // Safe fields only: no answer key, band or explanation reaches the browser.
  const questions = [...bank.questions]
    .sort((a,b)=>bank.bands.indexOf(a.intendedBand)-bank.bands.indexOf(b.intendedBand))
    .map((q:any)=>({ id:q.id, stem:q.stem, passage:q.passage, options:shuffle(q.options) }));
  return Response.json({ version: bank.version, questions });
}
