import * as THREE from "three";
import { KeplerOrbit } from "./KeplerOrbit";

/** Numerical velocity estimate from a Kepler orbit position function, in AU/year. */
export function estimateOrbitalVelocity(orbit: KeplerOrbit, timeYears: number, deltaYears = 1e-5, target = new THREE.Vector3()): THREE.Vector3 {
  if (!Number.isFinite(timeYears) || !Number.isFinite(deltaYears) || deltaYears <= 0) {
    throw new Error("Time must be finite and deltaYears positive.");
  }
  const before = orbit.positionAt(timeYears - deltaYears);
  const after = orbit.positionAt(timeYears + deltaYears);
  return target.copy(after).sub(before).divideScalar(2 * deltaYears);
}

export function orbitalSpeedAUPerYear(orbit: KeplerOrbit, timeYears: number, deltaYears = 1e-5): number {
  return estimateOrbitalVelocity(orbit, timeYears, deltaYears).length();
}
