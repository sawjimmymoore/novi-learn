"use client"; import {useEffect} from "react";
export default function Fx(){useEffect(()=>{
 if(matchMedia("(prefers-reduced-motion: reduce)").matches) return;
 const els=document.querySelectorAll<HTMLElement>("[data-r]");
 const io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}}),{threshold:.15});
 els.forEach(e=>{e.classList.add("wait");io.observe(e);});
 const scroll=()=>{const h=document.documentElement;h.style.setProperty("--read",String(scrollY/(h.scrollHeight-innerHeight||1)));
  document.querySelectorAll<HTMLElement>("[data-pin]").forEach(e=>{const r=e.getBoundingClientRect();e.style.setProperty("--p",String(Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)))));});};
 const move=(ev:PointerEvent)=>{const s=document.documentElement.style;s.setProperty("--x",String(ev.clientX/innerWidth-.5));s.setProperty("--y",String(ev.clientY/innerHeight-.5));};
 addEventListener("scroll",scroll,{passive:true});addEventListener("pointermove",move);scroll();
 return()=>{io.disconnect();removeEventListener("scroll",scroll);removeEventListener("pointermove",move)};},[]);return <div className="progress" aria-hidden="true"/>;}
