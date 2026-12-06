/** Smoothstep interpolation utility for camera position/target animations. */
export function smoothstep01(t:number):number{const x=Math.max(0,Math.min(1,t));return x*x*(3-2*x);}
export function interpolateNumber(a:number,b:number,t:number):number{return a+(b-a)*smoothstep01(t);}
export function interpolateVector3(a:{x:number;y:number;z:number},b:{x:number;y:number;z:number},t:number):{x:number;y:number;z:number}{
 const k=smoothstep01(t);return{x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k,z:a.z+(b.z-a.z)*k};
}
