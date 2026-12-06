import * as THREE from "three";
import { gravitationalAcceleration } from "./GravityKernel";
import type { PhysicsBody } from "./PhysicsBody";

/** Sample gravitational acceleration at arbitrary points in the simulation's AU units. */
export function sampleGravityField(
  pointAU: THREE.Vector3,
  bodies: readonly PhysicsBody[],
  softeningAU = 0,
  target = new THREE.Vector3()
): THREE.Vector3 {
  target.set(0,0,0);
  for (const body of bodies) {
    target.add(gravitationalAcceleration(pointAU,body.position,body.mass,softeningAU));
  }
  return target;
}
