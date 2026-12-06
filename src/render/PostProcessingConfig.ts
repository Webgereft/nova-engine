export interface PostProcessingConfig{bloom:boolean;bloomStrength:number;bloomRadius:number;bloomThreshold:number;exposure:number;vignette:number;chromaticAberration:number;filmGrain:number;}
export const DEFAULT_POST_PROCESSING:Readonly<PostProcessingConfig>={bloom:true,bloomStrength:.65,bloomRadius:.35,bloomThreshold:.8,exposure:1,vignette:.12,chromaticAberration:0,filmGrain:0};
/** Clamp cinematic controls to conservative values; implementation remains renderer-specific. */
export function validatePostProcessing(c:PostProcessingConfig):PostProcessingConfig{
 const clamp=(v:number,min:number,max:number)=>Math.max(min,Math.min(max,v));
 return{bloom:c.bloom,bloomStrength:clamp(c.bloomStrength,0,3),bloomRadius:clamp(c.bloomRadius,0,1),bloomThreshold:clamp(c.bloomThreshold,0,1),exposure:clamp(c.exposure,.1,4),vignette:clamp(c.vignette,0,1),chromaticAberration:clamp(c.chromaticAberration,0,.02),filmGrain:clamp(c.filmGrain,0,.1)};
}
