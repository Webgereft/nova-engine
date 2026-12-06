export interface CosmosPalette{background:string;surface:string;text:string;muted:string;accent:string;focus:string;}
export const COSMOS_DARK_PALETTE:Readonly<CosmosPalette>={background:"#050816",surface:"#10172b",text:"#f4f7ff",muted:"#aab6d3",accent:"#72d5ff",focus:"#ffe082"};
/** Basic contrast ratio for opaque sRGB hex colors; useful for checking UI pairs. */
export function contrastRatio(hexA:string,hexB:string):number{
 const lum=(hex:string)=>{const s=hex.replace("#","");if(!/^[0-9a-f]{6}$/i.test(s))throw new Error("Expected #RRGGBB.");const c=[0,2,4].map(i=>parseInt(s.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2));return .2126*c[0]+.7152*c[1]+.0722*c[2];};
 const a=lum(hexA),b=lum(hexB);return(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
}
