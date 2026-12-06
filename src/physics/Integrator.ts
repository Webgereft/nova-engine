import * as THREE from "three";
import type { PhysicsBody } from "./PhysicsBody";

export interface Integrator {
  readonly name: string;
  step(bodies: PhysicsBody[], deltaYears: number, accelerationAt: (index: number, bodies: readonly PhysicsBody[]) => THREE.Vector3): void;
}

/** Explicit Euler reference integrator; useful for comparisons, not precision orbit work. */
export class EulerIntegrator implements Integrator {
  readonly name = "Explicit Euler";
  step(bodies: PhysicsBody[], deltaYears: number, accelerationAt: (index: number, bodies: readonly PhysicsBody[]) => THREE.Vector3): void {
    if (!Number.isFinite(deltaYears) || deltaYears <= 0) throw new Error("Time step must be positive and finite.");
    const accelerations = bodies.map((_,i) => accelerationAt(i,bodies).clone());
    for (let i=0;i<bodies.length;i++) {
      bodies[i].position.addScaledVector(bodies[i].velocity,deltaYears);
      bodies[i].velocity.addScaledVector(accelerations[i],deltaYears);
    }
  }
}
