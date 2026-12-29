// Original Novi illustrations: flat geometric shapes with a navy line.
const N="#0B2E4F",Y="#FFC83D",C="#FF7A59",M="#2FBF9B",L="#8B6CD9",W="#fff",S="#6FA9D6";
const art=[
 /* shop */<><path d="M55 55h90v55H55z" fill={W}/><path d="M48 55l12-28h80l12 28z" fill={C}/><path d="M72 110V78h24v32" fill={Y}/><path d="M110 76h24v18h-24z" fill={S}/></>,
 /* mic */<><rect x="82" y="18" width="36" height="62" rx="18" fill={Y}/><path d="M68 58c0 44 64 44 64 0M100 91v20M80 112h40M84 36h14M84 50h14" fill="none"/><path d="M50 40c-12 14-12 28 0 42M150 40c12 14 12 28 0 42" fill="none"/></>,
 /* palette */<><path d="M100 20c-72 0-72 92 0 92 22 0 2-24 24-26 70 0 42-66-24-66z" fill={W}/><circle cx="75" cy="50" r="9" fill={C}/><circle cx="105" cy="40" r="9" fill={M}/><circle cx="132" cy="55" r="9" fill={L}/><circle cx="72" cy="80" r="9" fill={Y}/></>,
 /* flask */<><path d="M85 20h30M90 20v32l-36 52q-4 10 8 10h76q12 0 8-10l-36-52V20" fill={W}/><path d="M72 88h56l14 22H58z" fill={M}/><circle cx="96" cy="74" r="5" fill={Y}/><circle cx="142" cy="38" r="10" fill={C}/></>,
 /* flag */<><path d="M30 112q70-60 140 0z" fill={M}/><path d="M100 78V16" fill="none"/><path d="M100 18h48l-12 17 12 17h-48z" fill={C}/><circle cx="55" cy="40" r="13" fill={Y}/></>,
 /* globe */<><circle cx="100" cy="66" r="46" fill={S}/><path d="M54 66h92M100 20c-30 26-30 66 0 92M100 20c30 26 30 66 0 92" fill="none"/><path d="M128 18l30 6-18 22z" fill={Y}/></>,
 /* ball */<><circle cx="112" cy="62" r="42" fill={Y}/><path d="M112 20v84M70 62h84M84 32q28 30 0 60M140 32q-28 30 0 60" fill="none"/><path d="M28 50h30M20 66h34M32 82h24" fill="none"/></>,
 /* book */<><path d="M100 40q-30-20-62-6v70q32-12 62 6 30-18 62-6V34q-32-14-62 6z" fill={W}/><path d="M100 40v70M52 54q18-5 34 3M52 72q18-5 34 3" fill="none"/><path d="M126 14l6 13 14 2-10 10 2 14-12-7-12 7 2-14-10-10 14-2z" fill={Y}/></>,
];
export default function Art({n,className="art"}:{n:number;className?:string}){return <svg className={className} viewBox="0 0 200 130" aria-hidden="true" stroke={N} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">{art[n]}</svg>}
