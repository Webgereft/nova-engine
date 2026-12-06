import * as THREE from "three";

/**
 * Lightweight hierarchical astronomical coordinates.
 * Each node stores a local position in AU relative to its parent.
 * World coordinates are resolved on demand, avoiding giant render-space values.
 */
export class CoordinateNode {
  readonly localAU = new THREE.Vector3();
  readonly children = new Set<CoordinateNode>();
  parent: CoordinateNode | null = null;

  constructor(
    public readonly name: string,
    positionAU = new THREE.Vector3(),
    parent: CoordinateNode | null = null
  ) {
    if (!name.trim()) throw new Error("Coordinate node name cannot be empty.");
    this.setLocalPosition(positionAU);
    if (parent) this.setParent(parent, false);
  }

  setLocalPosition(positionAU: THREE.Vector3): this {
    if (![positionAU.x, positionAU.y, positionAU.z].every(Number.isFinite)) {
      throw new Error("Coordinate position must contain finite values.");
    }
    this.localAU.copy(positionAU);
    return this;
  }

  setParent(nextParent: CoordinateNode | null, preserveWorld = true): this {
    if (nextParent === this) throw new Error("A node cannot parent itself.");
    let ancestor = nextParent;
    while (ancestor) {
      if (ancestor === this) throw new Error("Parent assignment would create a coordinate cycle.");
      ancestor = ancestor.parent;
    }

    const worldBefore = preserveWorld ? this.getWorldPositionAU() : null;
    this.parent?.children.delete(this);
    this.parent = nextParent;
    nextParent?.children.add(this);

    if (worldBefore) {
      const parentWorld = nextParent?.getWorldPositionAU() ?? new THREE.Vector3();
      this.localAU.copy(worldBefore).sub(parentWorld);
    }
    return this;
  }

  getWorldPositionAU(target = new THREE.Vector3()): THREE.Vector3 {
    target.copy(this.localAU);
    let ancestor = this.parent;
    while (ancestor) {
      target.add(ancestor.localAU);
      ancestor = ancestor.parent;
    }
    return target;
  }

  getRelativePositionAU(other: CoordinateNode, target = new THREE.Vector3()): THREE.Vector3 {
    return target.copy(this.getWorldPositionAU()).sub(other.getWorldPositionAU());
  }

  /** Convert this node's absolute AU location to floating-origin scene units. */
  toScenePosition(originAU: THREE.Vector3, unitsPerAU = 15, target = new THREE.Vector3()): THREE.Vector3 {
    if (!Number.isFinite(unitsPerAU) || unitsPerAU <= 0) {
      throw new Error("unitsPerAU must be positive and finite.");
    }
    return target.copy(this.getWorldPositionAU()).sub(originAU).multiplyScalar(unitsPerAU);
  }

  find(name: string): CoordinateNode | undefined {
    if (this.name === name) return this;
    for (const child of this.children) {
      const result = child.find(name);
      if (result) return result;
    }
    return undefined;
  }
}
