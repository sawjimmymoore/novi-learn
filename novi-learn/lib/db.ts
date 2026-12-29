import "server-only";
export function db(path:string,init:RequestInit={}){const key=process.env.SUPABASE_SERVICE_ROLE_KEY!;
return fetch(`${process.env.SUPABASE_URL}/rest/v1/${path}`,{...init,cache:"no-store",headers:{apikey:key,Authorization:`Bearer ${key}`,"Content-Type":"application/json"}});}
