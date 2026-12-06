import * as THREE from "three";
import type { PhysicsBodyInput } from "./PhysicsBody";

/** Create a body input with a circular-orbit speed in AU/year for G=4π² units. */
export function circularOrbitVelocity(
  centralMassSolar: number,
  orbitalRadiusAU: number,
  positionAU: THREE.Vector3,
  planeNormal = new THREE.Vector3(0,0,1),
  target = new THREE.Vector3()
): THREE.Vector3 {
  if (!Number.isFinite(centralMassSolar) || centralMassSolar <= 0 || !Number.isFinite(orbitalRadiusAU) || orbitalRadiusAU <= 0) {
    throw new Error("Central mass and orbital radius must be positive and finite.");
  }
  if (planeNormal.lengthSq() === 0) throw new Error("Orbit plane normal cannot be zero.");
  const radial = positionAU.clone().normalize();
  const tangent = radial.clone().cross(planeNormal.clone().normalize()).normalize();
  if (tangent.lengthSq() === 0) throw new Error("Position must not be parallel to the plane normal.");
  const speed = Math.sqrt(4 * Math.PI * Math.PI * centralMassSolar / orbitalRadiusAU);
  return target.copy(tangent).multiplyScalar(speed);
}

export function makePhysicsInput(
  id: string, massSolar: number, positionAU: THREE.Vector3, velocityAUPerYear = new THREE.Vector3()
): PhysicsBodyInput {
  if (!id.trim() || !Number.isFinite(massSolar) || massSolar <= 0) throw new Error("Body id and positive finite mass are required.");
  return { id, mass: massSolar, position: positionAU.clone(), velocity: velocityAUPerYear.clone() };
}
