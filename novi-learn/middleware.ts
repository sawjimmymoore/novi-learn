import {NextResponse,type NextRequest} from "next/server";
export function middleware(req:NextRequest){const pw=process.env.ADMIN_PASSWORD;
if(pw&&req.headers.get("authorization")==="Basic "+btoa("admin:"+pw)) return NextResponse.next();
return new NextResponse("Sign in required",{status:401,headers:{"WWW-Authenticate":'Basic realm="Novi admin"'}});}
export const config={matcher:["/admin/:path*"]};
