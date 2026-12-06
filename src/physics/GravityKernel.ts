import * as THREE from "three";
import { NBodySimulation } from "./NBodySimulation";

/** Gravitational acceleration on one point mass, AU/year², from source mass in solar masses. */
export function gravitationalAcceleration(
  targetAU: THREE.Vector3,
  sourceAU: THREE.Vector3,
  sourceMassSolar: number,
  softeningAU = 0,
  result = new THREE.Vector3()
): THREE.Vector3 {
  if (![targetAU.x,targetAU.y,targetAU.z,sourceAU.x,sourceAU.y,sourceAU.z].every(Number.isFinite)) {
    throw new Error("Positions must be finite.");
  }
  if (!Number.isFinite(sourceMassSolar) || sourceMassSolar < 0) throw new Error("Source mass must be finite and non-negative.");
  if (!Number.isFinite(softeningAU) || softeningAU < 0) throw new Error("Softening must be finite and non-negative.");
  const displacement = result.copy(sourceAU).sub(targetAU);
  const r2 = displacement.lengthSq() + softeningAU * softeningAU;
  if (r2 === 0 || sourceMassSolar === 0) return result.set(0,0,0);
  return displacement.multiplyScalar(NBodySimulation.G * sourceMassSolar / (r2 * Math.sqrt(r2)));
}
