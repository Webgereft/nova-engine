export type QualityPreset="low"|"balanced"|"high";
export interface QualitySettings {pixelRatio:number;antialias:boolean;starCount:number;segments:number;shadows:boolean;}
export function qualitySettings(preset:QualityPreset,devicePixelRatio=1):QualitySettings{
 const dpr=Math.max(1,Math.min(3,devicePixelRatio));
 if(preset==="low")return{pixelRatio:Math.min(1,dpr),antialias:false,starCount:500,segments:24,shadows:false};
 if(preset==="high")return{pixelRatio:Math.min(2,dpr),antialias:true,starCount:5000,segments:64,shadows:true};
 return{pixelRatio:Math.min(1.5,dpr),antialias:false,starCount:1800,segments:40,shadows:false};
}
