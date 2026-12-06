import * as THREE from "three";

/**
 * Floating-origin helper for rendering astronomical coordinates.
 * World positions stay in the caller's high-precision numeric domain;
 * scene objects are rebased around the selected origin before rendering.
 * This improves local visual precision but does not make JS Number
 * suitable for arbitrary cosmological distances.
 */
export class FloatingOrigin {
  readonly worldOrigin = new THREE.Vector3();
  readonly sceneOrigin = new THREE.Vector3();
  private readonly unitsPerAU: number;
  private readonly thresholdAU: number;
  private readonly snapGridAU: number;

  constructor(unitsPerAU = 15, thresholdAU = 1000, snapGridAU = 100) {
    for (const [name, value] of [["unitsPerAU", unitsPerAU], ["thresholdAU", thresholdAU], ["snapGridAU", snapGridAU]] as const) {
      if (!Number.isFinite(value) || value <= 0) throw new Error(`${name} must be positive and finite.`);
    }
    this.unitsPerAU = unitsPerAU;
    this.thresholdAU = thresholdAU;
    this.snapGridAU = snapGridAU;
  }

  /** Rebase origin to a grid-aligned camera location when it drifts far away. */
  update(cameraWorldAU: THREE.Vector3): boolean {
    if (![cameraWorldAU.x, cameraWorldAU.y, cameraWorldAU.z].every(Number.isFinite)) {
      throw new Error("Camera world position must be finite.");
    }
    if (cameraWorldAU.distanceTo(this.worldOrigin) < this.thresholdAU) return false;
    this.worldOrigin.set(
      Math.round(cameraWorldAU.x / this.snapGridAU) * this.snapGridAU,
      Math.round(cameraWorldAU.y / this.snapGridAU) * this.snapGridAU,
      Math.round(cameraWorldAU.z / this.snapGridAU) * this.snapGridAU
    );
    this.sceneOrigin.copy(this.worldOrigin).multiplyScalar(this.unitsPerAU);
    return true;
  }

  /** Convert absolute AU coordinates into rebased Three.js scene coordinates. */
  toScenePosition(worldAU: THREE.Vector3, target = new THREE.Vector3()): THREE.Vector3 {
    return target.copy(worldAU).sub(this.worldOrigin).multiplyScalar(this.unitsPerAU);
  }

  /** Recover absolute AU coordinates from a rebased scene position. */
  toWorldPosition(scenePosition: THREE.Vector3, target = new THREE.Vector3()): THREE.Vector3 {
    return target.copy(scenePosition).divideScalar(this.unitsPerAU).add(this.worldOrigin);
  }

  /** Apply rebasing to an object's scene position while preserving its world location. */
  rebaseObject(object: THREE.Object3D, oldOriginAU: THREE.Vector3, newOriginAU: THREE.Vector3): void {
    const shift = newOriginAU.clone().sub(oldOriginAU).multiplyScalar(-this.unitsPerAU);
    object.position.add(shift);
  }

  reset(): void {
    this.worldOrigin.set(0, 0, 0);
    this.sceneOrigin.set(0, 0, 0);
  }
}
