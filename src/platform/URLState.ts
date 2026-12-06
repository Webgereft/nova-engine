/** Safe helpers for shareable scene state in query parameters. */
export function encodeSceneState(state:Record<string,string|number|boolean>):string{
 const p=new URLSearchParams();for(const [k,v]of Object.entries(state))if(k&&String(v).length<500)p.set(k,String(v));return p.toString();
}
export function decodeSceneState(query:string):Record<string,string>{
 const p=new URLSearchParams(query.startsWith("?")?query.slice(1):query),out:Record<string,string>={};
 p.forEach((v,k)=>{if(k&&v.length<500)out[k]=v;});return out;
}
