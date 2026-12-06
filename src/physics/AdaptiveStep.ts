import type { PhysicsBody } from "./PhysicsBody";

/** Conservative heuristic timestep suggestion; not a formal error-controlled solver. */
export function recommendTimeStep(
  bodies: readonly PhysicsBody[],
  maxYears: number,
  fractionOfCrossingTime = 0.02,
  minimumYears = 1e-8
): number {
  if (!Number.isFinite(maxYears) || maxYears <= 0) throw new Error("maxYears must be positive and finite.");
  if (!Number.isFinite(fractionOfCrossingTime) || fractionOfCrossingTime <= 0 || fractionOfCrossingTime > 1) {
    throw new Error("fractionOfCrossingTime must be in (0,1].");
  }
  if (!Number.isFinite(minimumYears) || minimumYears <= 0) throw new Error("minimumYears must be positive and finite.");
  let crossing = Infinity;
  for (let i=0;i<bodies.length;i++) for (let j=i+1;j<bodies.length;j++) {
    const distance = bodies[i].position.distanceTo(bodies[j].position);
    const relativeSpeed = bodies[i].velocity.distanceTo(bodies[j].velocity);
    if (relativeSpeed > 0) crossing = Math.min(crossing,distance/relativeSpeed);
  }
  if (!Number.isFinite(crossing)) return maxYears;
  return Math.max(minimumYears,Math.min(maxYears,crossing*fractionOfCrossingTime));
}
