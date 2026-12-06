import type { PhysicsBody } from "./PhysicsBody";

export interface SimulationStats {
  bodyCount: number;
  elapsedYears: number;
  totalMassSolar: number;
  maximumSpeedAUPerYear: number;
  minimumSeparationAU: number;
}

export function collectStats(bodies: readonly PhysicsBody[], elapsedYears = 0): SimulationStats {
  if (!Number.isFinite(elapsedYears)) throw new Error("Elapsed time must be finite.");
  let mass = 0, maxSpeed = 0, minSeparation = Infinity;
  for (const body of bodies) {
    mass += body.mass;
    maxSpeed = Math.max(maxSpeed, body.velocity.length());
  }
  for (let i=0;i<bodies.length;i++) for (let j=i+1;j<bodies.length;j++) {
    minSeparation = Math.min(minSeparation, bodies[i].position.distanceTo(bodies[j].position));
  }
  if (bodies.length < 2) minSeparation = 0;
  return { bodyCount:bodies.length, elapsedYears, totalMassSolar:mass, maximumSpeedAUPerYear:maxSpeed, minimumSeparationAU:minSeparation };
}

export function relativeDrift(current: number, baseline: number): number {
  if (![current,baseline].every(Number.isFinite)) throw new Error("Energy values must be finite.");
  if (baseline === 0) return current === 0 ? 0 : Infinity;
  return (current - baseline) / Math.abs(baseline);
}
