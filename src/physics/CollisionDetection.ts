import * as THREE from "three";
export interface SphereCollider {id:string;center:THREE.Vector3;radius:number;}
export interface ContactPair {a:string;b:string;penetration:number;normal:THREE.Vector3;}
/** Non-destructive broad/narrow phase for spherical bodies. */
export function detectSphereContacts(bodies:SphereCollider[]):ContactPair[]{
 const contacts:ContactPair[]=[];
 for(let i=0;i<bodies.length;i++)for(let j=i+1;j<bodies.length;j++){
  const a=bodies[i],b=bodies[j],delta=b.center.clone().sub(a.center),distance=delta.length(),sum=a.radius+b.radius;
  if(distance<sum)contacts.push({a:a.id,b:b.id,penetration:sum-distance,normal:distance>1e-12?delta.divideScalar(distance):new THREE.Vector3(1,0,0)});
 }
 return contacts;
}
