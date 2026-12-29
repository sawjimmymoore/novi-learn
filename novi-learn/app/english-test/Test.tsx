"use client";
import { useEffect, useRef, useState } from "react";
import NextStep from "./NextStep";
type Q = { id:string; stem:string; passage?:string; options:{id:string;text:string}[] };
type Saved = { version:string; questions:Q[]; answers:Record<string,string>; i:number };
const KEY="novi-test";
const guide: Record<string,string> = {
  none:"Start with everyday vocabulary, basic questions and short reading exercises.",
  A1:"Work on everyday vocabulary, short sentences and simple questions.",
  A2:"Practise common phrases, sentence linking and short reading tasks.",
  B1:"Practise paragraph writing, explaining reasons and reading for main ideas.",
  B2:"Practise longer texts, argument structure, precision and natural expressions.",
  C1:"A teacher should confirm this through speaking, listening and writing. This test does not establish C2.",
};
export default function Test() {
  const [s,setS]=useState<Saved|null>(null);
  const [saved,setSaved]=useState<Saved|null>(null);
  const [review,setReview]=useState(false);
  const [result,setResult]=useState<any>(null);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  const head=useRef<HTMLHeadingElement>(null);
  useEffect(()=>{ try { const v=localStorage.getItem(KEY); if(v) setSaved(JSON.parse(v)); } catch {} },[]);
  useEffect(()=>{ if(s && !result) try { localStorage.setItem(KEY,JSON.stringify(s)); } catch {} },[s,result]);
  useEffect(()=>{ head.current?.focus(); },[s?.i,review,result]);
  async function call(url:string, init?:RequestInit) {
    setBusy(true); setError("");
    try { const r=await fetch(url,init); if(!r.ok) throw 0; return await r.json(); }
    catch { setError("Something went wrong. Your answers are still here. Please try again."); }
    finally { setBusy(false); }
  }
  async function start() {
    const d=await call("/api/test/start");
    if(d){ setResult(null); setReview(false); setS({...d,answers:{},i:0}); }
  }
  async function submit() {
    const d=await call("/api/test/submit",{method:"POST",body:JSON.stringify({version:s!.version,answers:s!.answers})});
    if(d){ setResult(d); try { localStorage.removeItem(KEY); } catch {} }
  }
  const err=error && <p role="alert" className="error">{error}</p>;
  if(result) return (<section className="panel">
    <p className="eyebrow">Your estimated written English level</p>
    <h1 ref={head} tabIndex={-1}>{result.resultLabel}</h1>
    <p>You answered {result.correct} of {result.total} questions correctly.</p>
    <p className="lead">{result.flags.incomplete ? "Complete more questions for a more useful starting point." : guide[result.estimatedBand ?? "none"]}</p>
    {result.flags.reviewRecommended && <p>Teacher confirmation is recommended.</p>}
    {[["By level",result.bands],["By skill",result.skills]].map(([t,g]:any)=><div key={t}><h2>{t}</h2>
      {Object.entries(g).map(([k,v]:any)=><label key={k} className="meter"><span>{k}</span><meter max={v.total} value={v.correct}/><span>{v.correct} of {v.total}</span></label>)}</div>)}
    <p>This is an informal estimate. It does not test speaking, listening or extended writing and is not a certificate.</p>
    <NextStep version={s!.version} answers={s!.answers} level={result.resultLabel}/>
    <button className="btn" onClick={start}>Take the test again</button> <button className="btn alt" onClick={()=>print()}>Print result</button>{err}
  </section>);
  if(!s) return (<section className="panel">
    <h1>Discover your English level.</h1>
    <p className="lead">40 questions. About 15 to 25 minutes. No account needed.</p>
    <p>Choose the best answer. If you are unsure, select “Not sure”. There is no penalty for an incorrect answer.</p>
    <button className="btn" disabled={busy} onClick={start}>Start my English test</button>
    {saved && <button className="btn alt" onClick={()=>setS(saved)}>Continue where I stopped</button>}{err}
  </section>);
  const n=s.questions.length, left=n-Object.keys(s.answers).length;
  const go=(i:number)=>{ setReview(false); setS({...s,i}); };
  if(review) return (<section className="panel">
    <h1 ref={head} tabIndex={-1}>Review your answers</h1>
    <p>{left} unanswered. Unanswered questions count as not correct.</p>
    <div className="dots">{s.questions.map((q,i)=><button key={q.id} className={s.answers[q.id]?"done":""} aria-label={`Question ${i+1}, ${s.answers[q.id]?"answered":"unanswered"}`} onClick={()=>go(i)}>{i+1}</button>)}</div>
    <button className="btn" disabled={busy} onClick={submit}>Submit my test</button>{err}
  </section>);
  const q=s.questions[s.i];
  return (<section className="panel">
    <progress max={n} value={s.i+1} aria-label="Progress"/><p>Question {s.i+1} of {n}</p>
    {q.passage && <blockquote>{q.passage}</blockquote>}
    <h2 ref={head} tabIndex={-1}>{q.stem}</h2>
    <fieldset><legend className="sr">Choose one answer</legend>
      {[...q.options,{id:"NS",text:"Not sure"}].map(o=><label key={q.id+o.id} className="option"><input type="radio" name={q.id} checked={s.answers[q.id]===o.id} onChange={()=>setS({...s,answers:{...s.answers,[q.id]:o.id}})}/>{o.text}</label>)}
    </fieldset>
    <div className="actions"><button className="btn alt back" disabled={!s.i} onClick={()=>go(s.i-1)}>Back</button> <button className="btn" onClick={()=>s.i<n-1?go(s.i+1):setReview(true)}>{s.i<n-1?"Next":"Review"}</button> <button className="link" onClick={()=>setReview(true)}>Review all</button></div>
  </section>);
}
