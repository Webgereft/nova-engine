import * as THREE from "three";

export type BodyKind = "star" | "planet" | "dwarf-planet" | "moon" | "asteroid" | "comet" | "spacecraft" | "custom";

export interface CelestialBodyData {
  id: string;
  name: string;
  kind: BodyKind;
  massKg?: number;
  radiusKm?: number;
  positionAU?: THREE.Vector3;
  parentId?: string;
}

/** Validated metadata model for a celestial body; not a full physics object. */
export class CelestialBody {
  readonly positionAU: THREE.Vector3;

  constructor(public readonly data: CelestialBodyData) {
    if (!data.id.trim() || !data.name.trim()) throw new Error("Body id and name are required.");
    for (const [label, value] of [["massKg", data.massKg], ["radiusKm", data.radiusKm]] as const) {
      if (value !== undefined && (!Number.isFinite(value) || value < 0)) throw new Error(`${label} must be finite and non-negative.`);
    }
    this.positionAU = data.positionAU?.clone() ?? new THREE.Vector3();
    if (![this.positionAU.x, this.positionAU.y, this.positionAU.z].every(Number.isFinite)) throw new Error("Body position must be finite.");
  }

  get massKg(): number { return this.data.massKg ?? 0; }
  get radiusKm(): number { return this.data.radiusKm ?? 0; }
  setPositionAU(position: THREE.Vector3): void {
    if (![position.x, position.y, position.z].every(Number.isFinite)) throw new Error("Position must be finite.");
    this.positionAU.copy(position);
  }
}
