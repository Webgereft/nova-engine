import * as THREE from "three";
export interface MassPoint {mass:number;position:THREE.Vector3;}
export function centerOfMass(points:MassPoint[]):THREE.Vector3{
 let total=0,result=new THREE.Vector3();
 for(const p of points){if(!(p.mass>=0)||!Number.isFinite(p.mass))throw new RangeError("Mass must be nonnegative and finite.");result.addScaledVector(p.position,p.mass);total+=p.mass;}
 if(total===0)throw new RangeError("Total mass must be positive.");
 return result.divideScalar(total);
}
export function totalMass(points:MassPoint[]):number{return points.reduce((sum,p)=>sum+p.mass,0);}
