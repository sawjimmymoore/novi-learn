"use client"; import Link from "next/link"; import {usePathname} from "next/navigation";
const t=[["/","Home","M3 11l9-8 9 8v10H3z"],["/courses/project-based-english","Course","M4 4h7v16H4zM13 4h7v16h-7z"],["/english-test","Free test","M5 12l5 5 9-11"],["/contact","Enquire","M3 5h18v14H3zM3 6l9 7 9-7"]];
export default function Tabbar(){const p=usePathname();return <nav className="tabbar" aria-label="Quick links">{t.map(([h,l,d])=><Link key={h} href={h} aria-current={p===h?"page":undefined}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={d}/></svg>{l}</Link>)}</nav>}
