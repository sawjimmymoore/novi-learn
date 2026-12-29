import Shell from "../../components/Shell"; import Form from "./Form";
export const dynamic="force-dynamic";
export const metadata={alternates:{canonical:"/contact"},title:"Contact Novi Learn: Course and Enrollment Inquiries"};
export default function Page(){const ready=!!(process.env.SUPABASE_URL&&process.env.SUPABASE_SERVICE_ROLE_KEY);
return <Shell><section className="wrap duo"><aside className="tile navy"><h2>What happens next</h2><ol><li>We read your inquiry.</li><li>We talk about your level and goals.</li><li>You get dates and fees, then decide.</li></ol></aside><div><h1>Let’s find your next step.</h1><p>Tell us what you want to learn.</p><Form ready={ready}/></div></section></Shell>}
