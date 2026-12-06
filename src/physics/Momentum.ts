import * as THREE from "three";
export interface MomentumBody {mass:number;velocity:THREE.Vector3;}
export function totalMomentum(bodies:MomentumBody[]):THREE.Vector3{
 const result=new THREE.Vector3();for(const b of bodies){if(!(b.mass>=0)||!Number.isFinite(b.mass))throw new RangeError("Mass must be nonnegative.");result.addScaledVector(b.velocity,b.mass);}return result;
}
export function kineticEnergy(bodies:MomentumBody[]):number{
 return bodies.reduce((sum,b)=>sum+.5*b.mass*b.velocity.lengthSq(),0);
}
