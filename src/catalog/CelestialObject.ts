export type CelestialType="star"|"planet"|"moon"|"dwarf-planet"|"asteroid"|"comet"|"galaxy"|"nebula"|"cluster"|"exoplanet";
export interface CelestialObject{id:string;name:string;type:CelestialType;parentId?:string;catalogIds?:Record<string,string>;description?:string;distanceLightYears?:number;radiusKm?:number;massKg?:number;tags?:string[];}
export function validateCelestialObject(o:CelestialObject):CelestialObject{
 if(!o.id.trim()||!o.name.trim())throw new Error("Object requires id and name.");
 for(const v of [o.distanceLightYears,o.radiusKm,o.massKg])if(v!==undefined&&(!Number.isFinite(v)||v<0))throw new RangeError("Physical values must be finite and nonnegative.");
 return{...o,catalogIds:o.catalogIds?{...o.catalogIds}:undefined,tags:o.tags?[...o.tags]:undefined};
}
