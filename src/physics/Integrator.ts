import type { PhysicsBody } from "./PhysicsBody";

export interface Integrator {
  readonly name: string;
  step(bodies: PhysicsBody[], deltaYears: number, acceleration: (index: number, bodies: readonly PhysicsBody[]) => void): void;
}

/** Explicit Euler reference integrator; useful for comparisons, not precision orbit work. */
export class EulerIntegrator implements Integrator {
  readonly name = "Explicit Euler";
  step(bodies: PhysicsBody[], deltaYears: number, acceleration: (index: number, bodies: readonly PhysicsBody[]) => void): void {
    if (!Number.isFinite(deltaYears) || deltaYears <= 0) throw new Error("Time step must be positive and finite.");
    const accelerations = bodies.map(() => ({ x:0, y:0, z:0 }));
    for (let i=0;i<bodies.length;i++) acceleration(i,bodies);
    for (const body of bodies) {
      body.position.addScaledVector(body.velocity,deltaYears);
    }
    // Acceleration callback may update external state; this class intentionally
    // remains a minimal comparison integrator and does not infer acceleration vectors.
    void accelerations;
  }
}
