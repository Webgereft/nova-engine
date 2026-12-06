import * as THREE from "three";
import { createPhysicsBody, type PhysicsBody, type PhysicsBodyInput } from "./PhysicsBody";

/**
 * Newtonian N-body gravity in AU, solar masses, and Julian years.
 * In these units G = 4π² AU³ / (M☉ · yr²).
 *
 * Velocity Verlet is symplectic for a fixed time step. Softening is optional
 * and expressed in AU; use a small positive value for close-encounter stability.
 */
export class NBodySimulation {
  static readonly G = 4 * Math.PI * Math.PI;

  private readonly bodies: PhysicsBody[];
  private accelerations: THREE.Vector3[];
  private readonly softeningSquared: number;
  private elapsedYears = 0;\n  private readonly initialState: PhysicsBody[];

  constructor(inputs: PhysicsBodyInput[], softeningAU = 0) {
    if (inputs.length === 0) throw new Error("NBodySimulation requires at least one body.");
    if (!Number.isFinite(softeningAU) || softeningAU < 0) {
      throw new Error("Softening must be a finite, non-negative distance in AU.");
    }
    const ids = new Set<string>();
    this.bodies = inputs.map((input) => {
      if (ids.has(input.id)) throw new Error(`Duplicate physics body id: ${input.id}`);
      ids.add(input.id);
      return createPhysicsBody(input);
    });
    this.softeningSquared = softeningAU * softeningAU;
    this.initialState = this.bodies.map((body) => createPhysicsBody(body));\n    this.accelerations = this.calculateAccelerations();
  }

  get timeYears(): number { return this.elapsedYears; }
  get count(): number { return this.bodies.length; }

  /** Restore the exact initial positions, velocities, and simulation time. */\n  reset(): void {\n    for (let i = 0; i < this.bodies.length; i++) {\n      this.bodies[i].position.copy(this.initialState[i].position);\n      this.bodies[i].velocity.copy(this.initialState[i].velocity);\n    }\n    this.elapsedYears = 0;\n    this.accelerations = this.calculateAccelerations();\n  }\n\n  /** Returns defensive copies so callers cannot mutate the simulation state. */
  getSnapshot(): PhysicsBody[] {
    return this.bodies.map((body) => createPhysicsBody(body));
  }

  step(deltaYears: number): void {
    if (!Number.isFinite(deltaYears) || deltaYears <= 0) {
      throw new Error("Time step must be a positive finite number of Julian years.");
    }

    const halfDtSquared = 0.5 * deltaYears * deltaYears;
    for (let i = 0; i < this.bodies.length; i++) {
      const body = this.bodies[i];
      body.position.addScaledVector(body.velocity, deltaYears);
      body.position.addScaledVector(this.accelerations[i], halfDtSquared);
    }

    const nextAccelerations = this.calculateAccelerations();
    for (let i = 0; i < this.bodies.length; i++) {
      this.bodies[i].velocity.addScaledVector(
        this.accelerations[i].clone().add(nextAccelerations[i]),
        0.5 * deltaYears
      );
    }
    this.accelerations = nextAccelerations;
    this.elapsedYears += deltaYears;
  }

  /** Specific total mechanical energy in the selected AU/M☉/year unit system. */
  totalEnergy(): number {
    let kinetic = 0;
    let potential = 0;
    for (let i = 0; i < this.bodies.length; i++) {
      const a = this.bodies[i];
      kinetic += 0.5 * a.mass * a.velocity.lengthSq();
      for (let j = i + 1; j < this.bodies.length; j++) {
        const b = this.bodies[j];
        const distance = Math.sqrt(a.position.distanceToSquared(b.position) + this.softeningSquared);
        if (distance === 0) throw new Error("Two bodies occupy the same position; energy is undefined.");
        potential -= NBodySimulation.G * a.mass * b.mass / distance;
      }
    }
    return kinetic + potential;
  }

  private calculateAccelerations(): THREE.Vector3[] {
    const result = this.bodies.map(() => new THREE.Vector3());
    for (let i = 0; i < this.bodies.length; i++) {
      for (let j = i + 1; j < this.bodies.length; j++) {
        const a = this.bodies[i];
        const b = this.bodies[j];
        const displacement = b.position.clone().sub(a.position);
        const distanceSquared = displacement.lengthSq() + this.softeningSquared;
        if (distanceSquared === 0) {
          throw new Error(`Bodies "${a.id}" and "${b.id}" overlap; enable softening or separate them.`);
        }
        const inverseDistanceCubed = 1 / (distanceSquared * Math.sqrt(distanceSquared));
        const scale = NBodySimulation.G * inverseDistanceCubed;
        result[i].addScaledVector(displacement, scale * b.mass);
        result[j].addScaledVector(displacement, -scale * a.mass);
      }
    }
    return result;
  }
}
