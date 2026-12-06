import * as THREE from "three";
export interface AngularState {mass:number;position:THREE.Vector3;velocity:THREE.Vector3;}
/** Angular momentum about an origin: sum m (r × v). */
export function angularMomentum(states:AngularState[],origin=new THREE.Vector3()):THREE.Vector3{
 const result=new THREE.Vector3();for(const s of states){if(s.mass<0||!Number.isFinite(s.mass))throw new RangeError("Mass must be nonnegative.");result.add(s.position.clone().sub(origin).cross(s.velocity).multiplyScalar(s.mass));}return result;
}
