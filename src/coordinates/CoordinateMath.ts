import * as THREE from "three";

export function isFiniteVector3(v: THREE.Vector3): boolean {
  return Number.isFinite(v.x) && Number.isFinite(v.y) && Number.isFinite(v.z);
}
export function assertFiniteVector3(v: THREE.Vector3, label = "Vector"): void {
  if (!isFiniteVector3(v)) throw new Error(`${label} must contain only finite coordinates.`);
}
export function lerpPosition(a: THREE.Vector3, b: THREE.Vector3, alpha: number, target = new THREE.Vector3()): THREE.Vector3 {
  assertFiniteVector3(a, "Start position");
  assertFiniteVector3(b, "End position");
  if (!Number.isFinite(alpha)) throw new Error("Interpolation factor must be finite.");
  return target.copy(a).lerp(b, THREE.MathUtils.clamp(alpha, 0, 1));
}
export function directionBetween(from: THREE.Vector3, to: THREE.Vector3, target = new THREE.Vector3()): THREE.Vector3 {
  assertFiniteVector3(from, "Source");
  assertFiniteVector3(to, "Destination");
  return target.copy(to).sub(from).normalize();
}
export function projectToPlane(vector: THREE.Vector3, normal: THREE.Vector3, target = new THREE.Vector3()): THREE.Vector3 {
  assertFiniteVector3(vector);
  assertFiniteVector3(normal, "Plane normal");
  if (normal.lengthSq() === 0) throw new Error("Plane normal cannot be zero.");
  return target.copy(vector).projectOnPlane(normal.clone().normalize());
}
