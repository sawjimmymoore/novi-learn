import Link from "next/link"; import {TiltCard} from "./Own"; import Art from "./Art";
export default function Bento(){return <section className="frame" data-r><h2>Inside <em>Novi.</em></h2><div className="bx">
<Link href="/english-test" className="tile big navy"><h3>Know where you stand in one sitting.</h3><p>40 questions. About 15 to 25 minutes. Free.</p><div className="bars" aria-hidden="true">{["A1","A2","B1","B2","C1"].map((l,i)=><i key={l} style={{height:`${30+i*17}%`}}>{l}</i>)}</div></Link>
<TiltCard className="tile sun"><Art n={1}/><h3>Speak up</h3><p>Present ideas you built yourself.</p></TiltCard>
<TiltCard className="tile mint"><Art n={7}/><h3>Read and write</h3><p>Scripts, plans and notes with a purpose.</p></TiltCard>
<Link href="/contact" className="tile wide coral"><h3>Weekday or weekend?</h3><p>Tell us what suits you. The team confirms dates and fees.</p></Link></div></section>}
