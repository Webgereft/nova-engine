import * as THREE from "three";

/** An origin and orientation defining a local astronomical coordinate frame. */
export class ReferenceFrame {
  readonly originAU = new THREE.Vector3();
  readonly rotation = new THREE.Quaternion();

  constructor(public readonly name: string, originAU = new THREE.Vector3(), rotation = new THREE.Quaternion()) {
    if (!name.trim()) throw new Error("Reference frame name cannot be empty.");
    this.setOrigin(originAU);
    this.setRotation(rotation);
  }

  setOrigin(originAU: THREE.Vector3): this {
    if (![originAU.x, originAU.y, originAU.z].every(Number.isFinite)) throw new Error("Frame origin must be finite.");
    this.originAU.copy(originAU);
    return this;
  }

  setRotation(rotation: THREE.Quaternion): this {
    if (![rotation.x, rotation.y, rotation.z, rotation.w].every(Number.isFinite) || rotation.lengthSq() === 0) {
      throw new Error("Frame rotation must be a finite non-zero quaternion.");
    }
    this.rotation.copy(rotation).normalize();
    return this;
  }

  toFrame(worldAU: THREE.Vector3, target = new THREE.Vector3()): THREE.Vector3 {
    return target.copy(worldAU).sub(this.originAU).applyQuaternion(this.rotation.clone().invert());
  }

  toWorld(localAU: THREE.Vector3, target = new THREE.Vector3()): THREE.Vector3 {
    return target.copy(localAU).applyQuaternion(this.rotation).add(this.originAU);
  }

  convertTo(worldAU: THREE.Vector3, other: ReferenceFrame, target = new THREE.Vector3()): THREE.Vector3 {
    return other.toFrame(this.toWorld(worldAU), target);
  }
}
