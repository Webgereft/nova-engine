export interface TextureQualitySettings{maxAnisotropy:number;generateMipmaps:boolean;minFilter:"linear"|"trilinear";}
export function textureQuality(maxSupportedAnisotropy:number,level:"balanced"|"high"|"ultra"):TextureQualitySettings{
 const desired=level==="balanced"?4:level==="high"?8:16;
 return{maxAnisotropy:Math.max(1,Math.min(desired,maxSupportedAnisotropy)),generateMipmaps:true,minFilter:"trilinear"};
}
