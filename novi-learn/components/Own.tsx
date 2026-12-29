"use client";
// Components ported from Jim's CTC, portfolio and MMG projects.
import ParticleDrift from "./own/ParticleDrift"; import Text from "./own/ScrollTextHighlight"; import Dither from "./own/DitherReveal";
export {default as Magnetic} from "./own/Magnetic"; export {default as TiltCard} from "./own/TiltCard"; export {default as CursorGlow} from "./own/CursorGlow";
export {default as PixelBoard} from "./own/FooterPixelBoard"; export {default as ScrollMarquee} from "./own/ScrollMarquee"; export {default as ScrollZoom} from "./own/ScrollZoom";
export function HeroArt(){return <div className="dither" role="img" aria-label="Books and language forms with a blue orbit. Move over it to reveal colour."><Dither image="/images/hero.png" /><img className="plain" src="/images/hero.png" alt="" /></div>}
export function Statement(){return <section className="statement2"><div className="drift" aria-hidden="true"><ParticleDrift background="#0B2E4F" accentColor="#FFC83D" density={220} style={{width:"100%",height:"100%"}}/></div>
<Text text="Education should open doors, wherever someone lives." className="say" dimClass="text-white/20" highlightClass="text-white"/></section>}
