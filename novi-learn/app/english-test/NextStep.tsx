"use client"; import {useState} from "react"; import Link from "next/link";
export default function NextStep({version,answers,level}:{version:string;answers:Record<string,string>;level:string}){
const [email,setEmail]=useState("");const [ok,setOk]=useState(false);const [news,setNews]=useState(false);const [state,setState]=useState("");
async function send(e:React.FormEvent){e.preventDefault();setState("Sending…");
 const r=await fetch("/api/results",{method:"POST",body:JSON.stringify({version,answers,email,permission:ok,marketing:news})}).catch(()=>null);
 setState(r?.ok?"Sent. Check your inbox.":r?.status===503?"Result email is not switched on yet.":"We could not send it. Please try later.");}
return <div className="next">
<div className="tile navy"><h2>Turn this result into a plan.</h2><p>The course team can confirm your level by talking with you and suggest a class.</p><Link className="btn alt" href={"/contact?level="+encodeURIComponent(level)}>Ask about a class</Link></div>
<form className="tile form" onSubmit={send}><h2>Keep a copy.</h2><label>Email address<input type="email" required value={email} onChange={e=>setEmail(e.target.value)}/></label>
<label className="check"><input type="checkbox" required checked={ok} onChange={e=>setOk(e.target.checked)}/>I am 18 or older, or a parent or guardian agrees.</label>
<label className="check"><input type="checkbox" checked={news} onChange={e=>setNews(e.target.checked)}/>Also send me learning tips and course updates.</label>
<button className="btn">Email my result</button><p role="status">{state}</p></form></div>}
