import Link from "next/link"; 
import Shell from "../components/Shell"; import Explorer from "../components/Explorer"; import Join from "../components/Join"; import {HeroArt,Statement,Magnetic,ScrollMarquee,ScrollZoom} from "../components/Own"; import Bento from "../components/Bento"; import Showcase from "../components/Showcase"; import Fx from "../components/Fx"; import Art from "../components/Art";
export const metadata={alternates:{canonical:"/"}};
const steps=[["Check your level","A free 40 question test shows your written English starting point.","/english-test","Take the test"],["Explore together","Discover a topic, learn useful words and build a first project with a partner.","/courses/project-based-english","See the course"],["Create together","Research a challenge, compare ideas and create a practical solution.","/courses/project-based-english","What you practise"],["Make it your own","Choose a personal interest, develop a project and share your work.","/contact","Register interest"]];
const faq=[["What does the test measure?","Selected grammar, vocabulary, reading and everyday language use. It does not measure speaking, listening or extended writing."],["Do I need to give my email?","No. Your result shows directly on the site."],["Who can join?","We are planning first for high school age learners. Adults and parents are welcome to ask."],["How much does the course cost?","We will share fees once they are approved."]];
const ld={"@context":"https://schema.org","@graph":[{"@type":"EducationalOrganization",name:"Novi Learn",url:"https://novi-learn.com",logo:"https://novi-learn.com/brand/logo.png"},{"@type":"FAQPage",mainEntity:faq.map(([q,a])=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))}]};
export default function Home(){return <Shell><Fx/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld)}}/>
<section className="h2o"><p className="pill">Project Based English for Myanmar learners</p>
<h1>Learn English by <em>making things</em> you care about.</h1>
<p className="lead">Research, discuss, create and present. Build confidence with classmates through real projects.</p>
<p><Magnetic><Link className="btn" href="/english-test">Find my English level</Link></Magnetic> <Link className="btn alt" href="/courses/project-based-english">Explore the course</Link></p>
<ul className="facts"><li>Free level test</li><li>40 questions</li><li>No account or email needed</li><li>Result shown straight away</li></ul>
<div className="scene"><div className="stage"><HeroArt/><span className="chip c1"><Art n={1} className="ico"/>Record a podcast</span><span className="chip c2"><Art n={0} className="ico"/>Pitch an idea</span><span className="chip c3"><Art n={7} className="ico"/>Tell a story</span><span className="chip c4"><Art n={5} className="ico"/>Share your culture</span></div></div></section>
<nav className="paths" aria-label="Choose your path"><Link href="/english-test"><b>I am not sure of my level</b><span>Take the free test</span></Link><Link href="/courses/project-based-english"><b>I want to join a class</b><span>See what you will do</span></Link><Link href="/contact"><b>I am a parent or guardian</b><span>Ask the course team</span></Link></nav>
<div className="tiles" aria-hidden="true"/><div className="ribbon" aria-hidden="true"><div>{Array(4).fill(["Speaking","Listening","Reading","Writing","Research","Teamwork"]).flat().map((w,i)=><span key={i}>{w}<i/></span>)}</div></div>
<section className="frame" data-r><p className="label"><span>01</span>How you learn</p><h2>Three stages. <em>Real work.</em></h2><ScrollZoom><Showcase/></ScrollZoom></section>
<Bento/>
<Statement/>
<section className="frame" data-r><p className="label"><span>02</span>What changes</p><h2>English you <em>use.</em></h2><div className="versus"><div><h3>A worksheet asks you to</h3><ul><li>Fill in the blank</li><li>Memorise a word list</li><li>Choose one answer</li></ul></div><div><h3>A Novi project asks you to</h3><ul><li>Record a short podcast</li><li>Use new words to pitch an idea</li><li>Explain why you chose it</li></ul></div></div></section>
<section className="frame" data-r><p className="label"><span>03</span>Your interests</p><h2>Pick a world. <em>Build in English.</em></h2><Explorer/></section>
<section className="pin" data-pin><div className="view"><h2>Your path, one step at a time.</h2><ol className="track">{steps.map(([a,b,h,c],i)=><li key={a}><span>0{i+1}</span><Art n={[2,7,3,4][i]}/><h3>{a}</h3><p>{b}</p><Link href={h}>{c}</Link></li>)}</ol></div></section>
<section className="frame" data-r><p className="label"><span>04</span>Our values</p><h2>Why <em>Novi?</em></h2><div className="bento">
<article className="b1"><Art n={5}/><h3>Learning is a shared journey.</h3><p>Education should open doors, wherever someone lives. Novi brings learners and educators together across Myanmar.</p></article>
<article className="b2"><h3>Nurture</h3><p>Build your potential.</p></article><article className="b3"><h3>Openness</h3><p>Make learning more accessible.</p></article>
<article className="b4"><h3>Versatility</h3><p>Use your skills in different settings.</p></article><article className="b5"><h3>Impact</h3><p>Make projects that matter.</p></article></div></section>
<div className="band"><ScrollMarquee rows={["Speak up","Make things","Share your work"]}/></div>
<Join/>
<section className="frame" data-r><p className="label"><span>05</span>Questions</p><h2>Good to know.</h2>{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
</Shell>}
