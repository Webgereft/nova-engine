import * as THREE from "three";

export interface CloseApproach {
  firstId: string;
  secondId: string;
  distanceAU: number;
  thresholdAU: number;
}

/** Pure proximity query; does not merge or alter bodies. */
export function findCloseApproaches(
  bodies: readonly { id: string; position: THREE.Vector3 }[],
  thresholdAU: number
): CloseApproach[] {
  if (!Number.isFinite(thresholdAU) || thresholdAU < 0) throw new Error("Threshold must be finite and non-negative.");
  const result: CloseApproach[] = [];
  for (let i = 0; i < bodies.length; i++) {
    for (let j = i + 1; j < bodies.length; j++) {
      const distanceAU = bodies[i].position.distanceTo(bodies[j].position);
      if (distanceAU <= thresholdAU) result.push({ firstId: bodies[i].id, secondId: bodies[j].id, distanceAU, thresholdAU });
    }
  }
  return result;
}

export function spheresOverlap(
  firstPosition: THREE.Vector3, firstRadiusAU: number,
  secondPosition: THREE.Vector3, secondRadiusAU: number
): boolean {
  if (![firstRadiusAU,secondRadiusAU].every(v => Number.isFinite(v) && v >= 0)) throw new Error("Radii must be finite and non-negative.");
  return firstPosition.distanceTo(secondPosition) <= firstRadiusAU + secondRadiusAU;
}
