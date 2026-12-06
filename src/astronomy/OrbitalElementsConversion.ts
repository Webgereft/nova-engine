import * as THREE from "three";
import type { OrbitalElements } from "./OrbitalElements";

export interface CartesianState { position: THREE.Vector3; velocity: THREE.Vector3; }
export interface ElementInput { semiMajorAxis: number; eccentricity: number; inclination: number; ascendingNode: number; argumentOfPeriapsis: number; trueAnomaly: number; gravitationalParameter: number; }

/** Convert classical elliptic orbital elements to a Cartesian state.
 * Angles are radians; distance and velocity units must be consistent with mu.
 * Only bound elliptic orbits (0 <= e < 1) are supported.
 */
export function elementsToState(e: ElementInput): CartesianState {
  if (!(e.semiMajorAxis > 0) || e.eccentricity < 0 || e.eccentricity >= 1 || !(e.gravitationalParameter > 0))
    throw new RangeError("Require a>0, 0<=e<1 and mu>0 for an elliptic orbit.");
  const a=e.semiMajorAxis, ecc=e.eccentricity, nu=e.trueAnomaly, mu=e.gravitationalParameter;
  const p=a*(1-ecc*ecc), r=p/(1+ecc*Math.cos(nu)), h=Math.sqrt(mu*p);
  const rp=new THREE.Vector3(r*Math.cos(nu),r*Math.sin(nu),0);
  const vp=new THREE.Vector3(-mu/h*Math.sin(nu),mu/h*(ecc+Math.cos(nu)),0);
  const rotation=new THREE.Matrix4().makeRotationZ(e.ascendingNode).multiply(new THREE.Matrix4().makeRotationX(e.inclination)).multiply(new THREE.Matrix4().makeRotationZ(e.argumentOfPeriapsis));
  return {position:rp.applyMatrix4(rotation),velocity:vp.transformDirection(rotation).multiplyScalar(vp.length())};
}
