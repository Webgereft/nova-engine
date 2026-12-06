export interface BrowserCapabilities{webgl2:boolean;webgpu:boolean;touch:boolean;reducedMotion:boolean;online:boolean;}
/** Capability detection only; it does not create or retain rendering contexts. */
export function detectBrowserCapabilities():BrowserCapabilities{
 const w=typeof window!=="undefined",n=typeof navigator!=="undefined";
 let webgl2=false;if(w){try{const c=document.createElement("canvas");webgl2=!!c.getContext("webgl2");}catch{}}
 return{webgl2:typeof navigator!=="undefined"&&"gpu"in navigator,webgpu:n&&"gpu"in navigator,touch:n&&navigator.maxTouchPoints>0,reducedMotion:w&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===true,online:n?navigator.onLine:true};
}
