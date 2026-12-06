import * as THREE from "three";
import type { PhysicsBody } from "./PhysicsBody";

export function centerOfMass(bodies: readonly PhysicsBody[], target = new THREE.Vector3()): THREE.Vector3 {
  let totalMass = 0;
  target.set(0,0,0);
  for (const body of bodies) {
    totalMass += body.mass;
    target.addScaledVector(body.position, body.mass);
  }
  if (totalMass === 0) throw new Error("Cannot calculate center of mass for zero total mass.");
  return target.divideScalar(totalMass);
}

export function totalMomentum(bodies: readonly PhysicsBody[], target = new THREE.Vector3()): THREE.Vector3 {
  target.set(0,0,0);
  for (const body of bodies) target.addScaledVector(body.velocity, body.mass);
  return target;
}

export function totalMass(bodies: readonly PhysicsBody[]): number {
  return bodies.reduce((sum, body) => sum + body.mass, 0);
}

export function angularMomentum(bodies: readonly PhysicsBody[], originAU = new THREE.Vector3(), target = new THREE.Vector3()): THREE.Vector3 {
  target.set(0,0,0);
  for (const body of bodies) {
    const relative = body.position.clone().sub(originAU);
    target.add(relative.cross(body.velocity).multiplyScalar(body.mass));
  }
  return target;
}
