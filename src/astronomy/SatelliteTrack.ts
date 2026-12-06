import * as THREE from "three";
import { KeplerOrbit } from "./KeplerOrbit";

/** Creates a closed sampled path for visualization of an idealized orbit. */
export function sampleOrbit(orbit: KeplerOrbit, samples = 256): THREE.Vector3[] {
  if (!Number.isInteger(samples) || samples < 8 || samples > 100_000) {
    throw new Error("Orbit samples must be an integer from 8 to 100000.");
  }
  const points: THREE.Vector3[] = [];
  for (let i = 0; i <= samples; i++) {
    points.push(orbit.positionAt(orbit.elements.periodYears * i / samples));
  }
  return points;
}

export function createOrbitLine(orbit: KeplerOrbit, samples = 256): THREE.Line {
  const geometry = new THREE.BufferGeometry().setFromPoints(sampleOrbit(orbit, samples));
  const material = new THREE.LineBasicMaterial({ color: 0x6daeff, transparent: true, opacity: 0.65 });
  return new THREE.Line(geometry, material);
}
