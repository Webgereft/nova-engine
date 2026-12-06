import type {CelestialObject}from"./CelestialObject";
export type CatalogSortKey="name"|"type"|"distanceLightYears"|"radiusKm"|"massKg";
export function sortCatalog(objects:CelestialObject[],key:CatalogSortKey,direction:"asc"|"desc"="asc"):CelestialObject[]{
 const sign=direction==="asc"?1:-1;return objects.slice().sort((a,b)=>{const x=a[key],y=b[key];if(typeof x==="number"&&typeof y==="number")return sign*(x-y);return sign*String(x??"").localeCompare(String(y??""));});
}
