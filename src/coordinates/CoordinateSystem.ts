import * as THREE from "three";
import { ReferenceFrame } from "./ReferenceFrame";

/** Named frame registry for switching between planetary, stellar and galactic views. */
export class CoordinateSystem {
  private readonly frames = new Map<string, ReferenceFrame>();
  activeFrame: string | null = null;

  add(frame: ReferenceFrame, makeActive = false): this {
    if (this.frames.has(frame.name)) throw new Error(`Reference frame "${frame.name}" already exists.`);
    this.frames.set(frame.name, frame);
    if (makeActive || this.activeFrame === null) this.activeFrame = frame.name;
    return this;
  }

  get(name: string): ReferenceFrame {
    const frame = this.frames.get(name);
    if (!frame) throw new Error(`Unknown reference frame: ${name}`);
    return frame;
  }

  setActive(name: string): ReferenceFrame {
    const frame = this.get(name);
    this.activeFrame = name;
    return frame;
  }

  convert(position: THREE.Vector3, fromName: string, toName: string, target = new THREE.Vector3()): THREE.Vector3 {
    return this.get(toName).toFrame(this.get(fromName).toWorld(position), target);
  }

  toActiveFrame(worldAU: THREE.Vector3, target = new THREE.Vector3()): THREE.Vector3 {
    if (!this.activeFrame) throw new Error("No active reference frame has been selected.");
    return this.get(this.activeFrame).toFrame(worldAU, target);
  }

  list(): string[] {
    return [...this.frames.keys()];
  }

  remove(name: string): boolean {
    const removed = this.frames.delete(name);
    if (this.activeFrame === name) this.activeFrame = this.frames.keys().next().value ?? null;
    return removed;
  }
}
