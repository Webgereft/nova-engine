export type PlanetLOD="low"|"medium"|"high"|"ultra";
export function planetSegments(lod:PlanetLOD):number{return lod==="low"?16:lod==="medium"?32:lod==="high"?64:128;}
export function choosePlanetLOD(distance:number,radius:number):PlanetLOD{
 if(!(distance>0)||!(radius>0))return"low";const ratio=distance/radius;
 return ratio<8?"ultra":ratio<25?"high":ratio<80?"medium":"low";
}
