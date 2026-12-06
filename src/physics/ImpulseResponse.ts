import * as THREE from "three";
export interface MotionState {velocity:THREE.Vector3;inverseMass:number;}
/** Apply a normal impulse to two bodies; no positional correction or collision merge. */
export function resolveNormalImpulse(a:MotionState,b:MotionState,normal:THREE.Vector3,restitution=0):number{
 if(a.inverseMass<0||b.inverseMass<0||restitution<0||restitution>1)throw new RangeError("Invalid inverse mass or restitution.");
 const n=normal.clone().normalize(),relative=b.velocity.clone().sub(a.velocity),along=relative.dot(n);
 if(along>=0)return 0;
 const impulse=-(1+restitution)*along/(a.inverseMass+b.inverseMass);
 if(a.inverseMass>0)a.velocity.addScaledVector(n,-impulse*a.inverseMass);
 if(b.inverseMass>0)b.velocity.addScaledVector(n,impulse*b.inverseMass);
 return impulse;
}
