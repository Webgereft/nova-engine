import type {CelestialObject}from"./CelestialObject";
export interface CatalogSearchOptions{types?:CelestialObject["type"][];tags?:string[];maxDistanceLy?:number;limit?:number;}
export function searchCatalog(objects:CelestialObject[],query:string,options:CatalogSearchOptions={}):CelestialObject[]{
 const q=query.trim().toLowerCase(),limit=Math.max(0,options.limit??100);
 return objects.filter(o=>(!options.types||options.types.includes(o.type))&&(!options.tags||options.tags.every(t=>o.tags?.includes(t)))&&(options.maxDistanceLy===undefined||o.distanceLightYears===undefined||o.distanceLightYears<=options.maxDistanceLy)&&(!q||[o.name,o.id,o.description??"",...(o.tags??[]),...Object.values(o.catalogIds??{})].join(" ").toLowerCase().includes(q))).slice(0,limit);
}
