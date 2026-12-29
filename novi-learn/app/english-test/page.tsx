import Link from "next/link";
import Test from "./Test";
export const metadata = {alternates:{canonical:"/english-test"}, title:"Free English Level Test: Novi Learn", description:"Take a free online English test and view an informal written English level estimate without an account." };
export default function Page(){ return <main className="test"><Link href="/" className="brand">novi learn</Link><Test/></main>; }
