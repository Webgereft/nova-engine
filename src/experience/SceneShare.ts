export interface ShareableScene{objectId?:string;cameraPosition:[number,number,number];target:[number,number,number];timeScale:number;layers:string[];}
export function encodeShareableScene(s:ShareableScene):string{
 if(!s.cameraPosition.every(Number.isFinite)||!s.target.every(Number.isFinite)||!Number.isFinite(s.timeScale)||s.timeScale<0)throw new Error("Invalid scene state.");
 return encodeURIComponent(JSON.stringify(s));
}
export function decodeShareableScene(encoded:string):ShareableScene{
 const s=JSON.parse(decodeURIComponent(encoded)) as ShareableScene;
 if(!Array.isArray(s.cameraPosition)||s.cameraPosition.length!==3||!s.cameraPosition.every(Number.isFinite)||!Array.isArray(s.target)||s.target.length!==3||!s.target.every(Number.isFinite)||!Array.isArray(s.layers)||!Number.isFinite(s.timeScale)||s.timeScale<0)throw new Error("Malformed shared scene.");
 return s;
}
