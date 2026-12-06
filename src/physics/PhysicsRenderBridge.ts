import * as THREE from "three";
import { NBodySimulation } from "./NBodySimulation";
import type { SolarSystem } from "../astronomy/SolarSystem";

/**
 * Synchronizes the Sun/Earth visual objects with the AU-based N-body model.
 * Visual scale: 15 scene units per AU. Other planets remain on their
 * existing illustrative Kepler-style tracks until their initial conditions
 * are added to the physical model.
 */
export class PhysicsRenderBridge {
  private readonly bodies = new Map<string, THREE.Object3D>();
  private readonly earthPivot: THREE.Group;
  private readonly earthMesh: THREE.Mesh;
  private readonly sun: THREE.Mesh;
  private readonly simulation: NBodySimulation;
  private readonly unitsPerAU: number;

  constructor(simulation: NBodySimulation, solarSystem: SolarSystem, unitsPerAU = 15) {
    if (!Number.isFinite(unitsPerAU) || unitsPerAU <= 0) {
      throw new Error("unitsPerAU must be a positive finite number.");
    }
    const earth = solarSystem.bodies.find((body) => body.definition.name === "Earth");
    if (!earth) throw new Error("SolarSystem is missing Earth; cannot connect physics.");
    this.simulation = simulation;
    this.unitsPerAU = unitsPerAU;
    this.sun = solarSystem.sun;
    this.earthPivot = earth.pivot;
    this.earthMesh = earth.mesh;
    this.bodies.set("sun", this.sun);
    this.bodies.set("earth", this.earthPivot);
    this.sync();
  }

  /** Advance the physical model by Julian years, then update visual positions. */
  update(deltaSeconds: number, timeScale: number): void {
    const deltaYears = deltaSeconds * timeScale * 18 / 365.25;
    if (deltaYears > 0) this.simulation.step(deltaYears);
    this.sync();
  }

  reset(): void {
    this.simulation.reset();
    this.sync();
  }

  private sync(): void {
    for (const body of this.simulation.getSnapshot()) {
      const target = this.bodies.get(body.id);
      if (!target) continue;
      target.position.set(
        body.position.x * this.unitsPerAU,
        body.position.z * this.unitsPerAU,
        -body.position.y * this.unitsPerAU
      );
    }
    // Earth is positioned by the physics bridge, not by the old orbit-radius offset.
    this.earthMesh.position.set(0, 0, 0);
  }
}
