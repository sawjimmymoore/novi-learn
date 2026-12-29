import Art from "../../components/Art"; import Shell from "../../components/Shell";
export const metadata={alternates:{canonical:"/about"},title:"About Novi Learn: Learning Is a Shared Journey"};
const v=[["Nurture","Help learners and future educators build their potential."],["Openness","Make learning and connection more accessible."],["Versatility","Develop language and practical skills for different settings."],["Impact","Support meaningful projects that make a difference."]];
export default function Page(){return <Shell><section className="wrap framed"><h1>A community built around growth.</h1><p className="lead">Novi brings learners, language enthusiasts and educators together across Myanmar.</p>
<h2>Our mission</h2><p className="lead">To build an inclusive and collaborative learning community, making opportunities more accessible to young people, particularly in remote and underserved communities.</p>
<h2>Our vision</h2><p className="lead">A nationwide community of globally minded learners and educators who share knowledge and grow together.</p>
<h2>Our values</h2><div className="grid four">{v.map(([a,b],i)=><article className="card" key={a}><Art n={[7,5,2,4][i]}/><h4>{a}</h4><p>{b}</p></article>)}</div>
<h2>Our pathways</h2><p className="lead">Novi Learn starts with Project Based English. Novi Connect+ is our vision for community and mentorship, still to come.</p></section></Shell>}
