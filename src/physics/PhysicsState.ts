import * as THREE from "three";
import type { PhysicsBody } from "./PhysicsBody";

export interface PhysicsBodyState {
  id: string;
  mass: number;
  position: [number,number,number];
  velocity: [number,number,number];
}
export interface PhysicsState {
  version: 1;
  timeYears: number;
  bodies: PhysicsBodyState[];
}
export function serializePhysicsState(bodies: readonly PhysicsBody[], timeYears: number): PhysicsState {
  if (!Number.isFinite(timeYears)) throw new Error("Simulation time must be finite.");
  return {version:1,timeYears,bodies:bodies.map(b=>({
    id:b.id,mass:b.mass,
    position:[b.position.x,b.position.y,b.position.z],
    velocity:[b.velocity.x,b.velocity.y,b.velocity.z]
  }))};
}
export function restorePhysicsBodies(state: PhysicsState): PhysicsBody[] {
  if (state.version !== 1 || !Number.isFinite(state.timeYears)) throw new Error("Unsupported or invalid physics snapshot.");
  const ids=new Set<string>();
  return state.bodies.map(b=>{
    if (!b.id.trim() || ids.has(b.id) || !Number.isFinite(b.mass) || b.mass<=0) throw new Error("Invalid body in physics snapshot.");
    ids.add(b.id);
    const position=new THREE.Vector3(...b.position), velocity=new THREE.Vector3(...b.velocity);
    if (![position.x,position.y,position.z,velocity.x,velocity.y,velocity.z].every(Number.isFinite)) throw new Error("Snapshot vectors must be finite.");
    return {id:b.id,mass:b.mass,position,velocity};
  });
}
