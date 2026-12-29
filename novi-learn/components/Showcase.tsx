"use client"; import {useEffect,useState} from "react"; import Link from "next/link"; import Art from "./Art";
const tabs=[{t:"Explore together",d:"Discover a topic, learn useful words and build your first project with a partner.",a:7,list:["Pick a topic","Collect useful words","Share a first draft"]},
{t:"Create together",d:"Research a challenge, compare ideas and create a practical solution with a partner.",a:3,list:["Research a challenge","Compare ideas","Build a solution"]},
{t:"Make it your own",d:"Choose a personal interest, develop an independent project and share your work.",a:4,list:["Choose your interest","Develop your project","Present your work"]}];
export default function Showcase(){const [i,setI]=useState(0);const [auto,setAuto]=useState(false);
useEffect(()=>{setAuto(!matchMedia("(prefers-reduced-motion: reduce)").matches)},[]);
useEffect(()=>{if(!auto)return;const id=setTimeout(()=>setI((i+1)%3),6000);return()=>clearTimeout(id)},[i,auto]);
const x=tabs[i];return <div className="show">
<div className="tabs">{tabs.map((s,n)=><button key={s.t} aria-pressed={n===i} onClick={()=>{setI(n);setAuto(false)}}><small>Stage {n+1}</small><b>{s.t}</b>{n===i&&auto&&<i/>}</button>)}</div>
<div className="panel2" key={i}><div><h3>{x.t}</h3><p>{x.d}</p><Link className="btn" href="/courses/project-based-english">See the course</Link></div>
<div className="board"><Art n={x.a}/><ul>{x.list.map((l,n)=><li key={l} style={{animationDelay:`${.2+n*.18}s`}}>{l}</li>)}</ul></div></div></div>}
