import {CursorGlow,PixelBoard} from "./Own"; import Tabbar from "./Tabbar"; import Nav from "./Nav"; import Link from "next/link"; import Image from "next/image";
const Logo=()=><Link href="/" className="brand"><Image src="/brand/logo.png" alt="" width={44} height={44}/>novi learn</Link>;
export default function Shell({children}:{children:React.ReactNode}){return <>
<a className="skip" href="#top">Skip to content</a>
<header className="wrap bar"><Logo/><nav className="desk"><Nav/></nav><Link className="btn sm" href="/english-test">Take the free test</Link><details className="mob"><summary>Menu</summary><nav><Nav/></nav></details></header>
<main id="top">{children}</main>
<footer className="navy"><div className="wrap"><div className="cta"><h2>Your next step starts here.</h2><p><Link className="btn alt" href="/english-test">Find my level</Link> <Link className="btn ghost" href="/contact">Ask about a class</Link></p></div>
<div className="pixels"><b>Make your mark</b><PixelBoard/></div><div className="cols"><div><b>Novi Learn</b><p>Learn. Create. Communicate.</p></div><div><b>Learn</b><Link href="/courses/project-based-english">Project Based English</Link><Link href="/english-test">Free English test</Link><Link href="/english-levels">English levels</Link></div><div><b>Novi</b><Link href="/about">About us</Link><Link href="/contact">Contact</Link></div></div></div></footer><Tabbar/><CursorGlow/></>}
