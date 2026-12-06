import { BodyRegistry } from "./BodyRegistry";
import { CelestialBody } from "./CelestialBody";
import type { BodyKind } from "./CelestialBody";

export function findBodiesByName(registry: BodyRegistry, query: string): CelestialBody[] {
  const q = query.trim().toLocaleLowerCase();
  if (!q) return [];
  return registry.all().filter(body => body.data.name.toLocaleLowerCase().includes(q) || body.data.id.toLocaleLowerCase().includes(q));
}
export function findBodiesByKind(registry: BodyRegistry, kind: BodyKind): CelestialBody[] {
  return registry.all().filter(body => body.data.kind === kind);
}
export function findBodiesByMassRange(registry: BodyRegistry, minKg: number, maxKg: number): CelestialBody[] {
  if (!Number.isFinite(minKg) || !Number.isFinite(maxKg) || minKg < 0 || maxKg < minKg) {
    throw new Error("Mass range must be finite, non-negative and ordered.");
  }
  return registry.all().filter(body => body.massKg >= minKg && body.massKg <= maxKg);
}
