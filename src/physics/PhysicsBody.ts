import * as THREE from "three";

/** Simulation units: AU for distance, solar masses for mass, and Julian years for time. */
export interface PhysicsBody {
  readonly id: string;
  readonly mass: number;
  readonly position: THREE.Vector3;
  readonly velocity: THREE.Vector3;
}

export interface PhysicsBodyInput {
  id: string;
  mass: number;
  position: THREE.Vector3;
  velocity?: THREE.Vector3;
}

export function createPhysicsBody(input: PhysicsBodyInput): PhysicsBody {
  if (!input.id.trim()) throw new Error("Physics body id must not be empty.");
  if (!Number.isFinite(input.mass) || input.mass <= 0) {
    throw new Error(`Physics body "${input.id}" must have a positive finite mass.`);
  }
  if (![input.position.x, input.position.y, input.position.z].every(Number.isFinite)) {
    throw new Error(`Physics body "${input.id}" has a non-finite position.`);
  }
  const velocity = input.velocity?.clone() ?? new THREE.Vector3();
  if (![velocity.x, velocity.y, velocity.z].every(Number.isFinite)) {
    throw new Error(`Physics body "${input.id}" has a non-finite velocity.`);
  }
  return {
    id: input.id,
    mass: input.mass,
    position: input.position.clone(),
    velocity
  };
}
