export interface QualityPreset{pixelRatioCap:number;starCount:number;shadowQuality:"off"|"low"|"high";postProcessing:boolean;antialias:boolean;}
export const QUALITY_PRESETS:Readonly<Record<"eco"|"balanced"|"cinematic",QualityPreset>>={
 eco:{pixelRatioCap:1,starCount:1500,shadowQuality:"off",postProcessing:false,antialias:false},
 balanced:{pixelRatioCap:1.5,starCount:6000,shadowQuality:"low",postProcessing:false,antialias:true},
 cinematic:{pixelRatioCap:2,starCount:18000,shadowQuality:"high",postProcessing:true,antialias:true}
};
