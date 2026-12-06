import * as THREE from "three";
import { AstronomyUnits } from "./AstronomyUnits";

export type DistanceUnit = "AU" | "light-year" | "parsec" | "kilometer" | "meter";

export function distanceAU(a: THREE.Vector3, b: THREE.Vector3): number {
  return a.distanceTo(b);
}
export function distanceIn(a: THREE.Vector3, b: THREE.Vector3, unit: DistanceUnit): number {
  const au = distanceAU(a, b);
  switch (unit) {
    case "AU": return au;
    case "light-year": return au * AstronomyUnits.AU_METERS / AstronomyUnits.LIGHT_YEAR_METERS;
    case "parsec": return au * AstronomyUnits.AU_METERS / AstronomyUnits.PARSEC_METERS;
    case "kilometer": return au * AstronomyUnits.AU_METERS / 1000;
    case "meter": return au * AstronomyUnits.AU_METERS;
  }
}
export function formatDistance(value: number, unit: DistanceUnit, precision = 3): string {
  if (!Number.isFinite(value) || value < 0) throw new Error("Distance must be finite and non-negative.");
  if (!Number.isInteger(precision) || precision < 0 || precision > 12) throw new Error("Precision must be an integer from 0 to 12.");
  return `${value.toLocaleString(undefined, { maximumFractionDigits: precision })} ${unit}`;
}
