export type RenderQualityLevel="performance"|"balanced"|"ultra"|"4k-cinematic";
export interface RenderQuality{pixelRatioCap:number;antialias:boolean;shadowMapSize:number;starDensity:number;planetTextureAnisotropy:number;postProcessing:boolean;bloom:boolean;}
export const RENDER_QUALITY:Readonly<Record<RenderQualityLevel,RenderQuality>>={
 performance:{pixelRatioCap:1,antialias:false,shadowMapSize:512,starDensity:.35,planetTextureAnisotropy:2,postProcessing:false,bloom:false},
 balanced:{pixelRatioCap:1.5,antialias:true,shadowMapSize:1024,starDensity:.65,planetTextureAnisotropy:4,postProcessing:false,bloom:false},
 ultra:{pixelRatioCap:2,antialias:true,shadowMapSize:2048,starDensity:1,planetTextureAnisotropy:8,postProcessing:true,bloom:true},
 "4k-cinematic":{pixelRatioCap:1.5,antialias:true,shadowMapSize:4096,starDensity:1,planetTextureAnisotropy:16,postProcessing:true,bloom:true}
};
/** 4K is a target profile, not a guarantee: GPU capability and frame budget still matter. */
