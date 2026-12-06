import {validateCelestialObject} from "./CelestialObject";
import type {CelestialObject} from "./CelestialObject";
export interface CatalogValidation{valid:CelestialObject[];errors:{index:number;message:string}[];}
export function validateCatalog(input:unknown[]):CatalogValidation{
 const valid:CelestialObject[]=[],errors:{index:number;message:string}[]=[];const ids=new Set<string>();
 input.forEach((v,i)=>{try{const o=validateCelestialObject(v as CelestialObject);if(ids.has(o.id))throw new Error("Duplicate id.");ids.add(o.id);valid.push(o);}catch(e){errors.push({index:i,message:e instanceof Error?e.message:"Invalid object"});}});
 return{valid,errors};
}
