import type { PhysicsBody } from "./PhysicsBody";
import { findCloseApproaches } from "./CloseApproach";

export interface EncounterEvent {
  timeYears: number;
  bodyA: string;
  bodyB: string;
  distanceAU: number;
  thresholdAU: number;
}

/** Scan current state and emit reports; no body state is modified. */
export function scanEncounters(bodies: readonly PhysicsBody[], timeYears: number, thresholdAU: number): EncounterEvent[] {
  if (!Number.isFinite(timeYears)) throw new Error("Event time must be finite.");
  return findCloseApproaches(bodies,thresholdAU).map(e=>({
    timeYears,bodyA:e.firstId,bodyB:e.secondId,distanceAU:e.distanceAU,thresholdAU:e.thresholdAU
  }));
}
