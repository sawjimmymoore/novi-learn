"use client"; import Link from "next/link"; import {usePathname} from "next/navigation"; import {useEffect} from "react";
const links=[["/courses/project-based-english","Course"],["/english-levels","English levels"],["/about","About Novi"],["/contact","Contact"]];
export default function Nav(){const path=usePathname();
useEffect(()=>{try{const q=new URLSearchParams(location.search);const v=[q.get("utm_source"),q.get("utm_campaign")].filter(Boolean).join(" / ");if(v)sessionStorage.setItem("novi-source",v);}catch{}},[]);
return <>{links.map(([h,l])=><Link key={h} href={h} aria-current={path===h?"page":undefined}>{l}</Link>)}</>}
