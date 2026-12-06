import * as THREE from "three";

/** Axis-aligned astronomical bounds in AU. */
export class CoordinateBounds {
  readonly minAU: THREE.Vector3;
  readonly maxAU: THREE.Vector3;

  constructor(minAU: THREE.Vector3, maxAU: THREE.Vector3) {
    this.minAU = minAU.clone();
    this.maxAU = maxAU.clone();
    this.validate();
  }

  private validate(): void {
    const values = [this.minAU.x, this.minAU.y, this.minAU.z, this.maxAU.x, this.maxAU.y, this.maxAU.z];
    if (!values.every(Number.isFinite)) throw new Error("Bounds must be finite.");
    if (this.minAU.x > this.maxAU.x || this.minAU.y > this.maxAU.y || this.minAU.z > this.maxAU.z) {
      throw new Error("Bounds minimum must not exceed maximum.");
    }
  }

  contains(pointAU: THREE.Vector3): boolean {
    return pointAU.x >= this.minAU.x && pointAU.x <= this.maxAU.x &&
      pointAU.y >= this.minAU.y && pointAU.y <= this.maxAU.y &&
      pointAU.z >= this.minAU.z && pointAU.z <= this.maxAU.z;
  }

  center(target = new THREE.Vector3()): THREE.Vector3 {
    return target.copy(this.minAU).add(this.maxAU).multiplyScalar(0.5);
  }

  size(target = new THREE.Vector3()): THREE.Vector3 {
    return target.copy(this.maxAU).sub(this.minAU);
  }

  expandByPoint(pointAU: THREE.Vector3): this {
    if (![pointAU.x, pointAU.y, pointAU.z].every(Number.isFinite)) throw new Error("Point must be finite.");
    this.minAU.min(pointAU);
    this.maxAU.max(pointAU);
    return this;
  }
}
