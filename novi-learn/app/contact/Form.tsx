"use client"; import {useEffect,useState} from "react";
export default function Form({ready}:{ready:boolean}){
const [state,setState]=useState(""); const [who,setWho]=useState("adult");
const [msg,setMsg]=useState("");
useEffect(()=>{const l=new URLSearchParams(location.search).get("level");if(l)setMsg("My test result: "+l.slice(0,60)+". ");},[]);
async function send(e:React.FormEvent<HTMLFormElement>){e.preventDefault();setState("sending");
 const data:any=Object.fromEntries(new FormData(e.currentTarget));
 try{data.source=sessionStorage.getItem("novi-source")??"";}catch{}
 const body=JSON.stringify(data);
 try{const r=await fetch("/api/inquiry",{method:"POST",body});setState(r.ok?"sent":"failed");}catch{setState("failed");}}
if(state==="sent") return <p role="status" className="lead">Thank you. We received your inquiry and will reply when the team is available.</p>;
return <form className="form" onSubmit={send}>
{!ready&&<p role="status">Online inquiries are not open yet.</p>}
<label>I am<select name="who" value={who} onChange={e=>setWho(e.target.value)}><option value="adult">An adult learner</option><option value="guardian">A parent or guardian</option><option value="minor">Under 18</option></select></label>
{who==="minor"?<p>Please ask a parent or guardian to contact Novi with you.</p>:<>
<label>Preferred name<input name="name" required maxLength={80}/></label>
<label>Email address<input name="email" type="email" required maxLength={200}/></label>
<label>Preferred batch<select name="batch"><option value="unsure">Not sure yet</option><option value="weekday">Weekday</option><option value="weekend">Weekend</option></select></label>
<label>Message (optional)<textarea name="message" value={msg} onChange={e=>setMsg(e.target.value)} rows={4} maxLength={1000}/></label>
<input className="sr" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"/>
<label className="check"><input type="checkbox" name="consent" required/>I understand Novi will use my details to respond to this inquiry.</label>
<label className="check"><input type="checkbox" name="marketing"/>I would like to receive Novi learning tips and course updates by email.</label>
<button className="btn" disabled={!ready||state==="sending"}>Send my inquiry</button></>}
{state==="failed"&&<p role="alert" className="error">We could not send your inquiry. Please try again.</p>}</form>}
