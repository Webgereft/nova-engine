import { CelestialBody } from "./CelestialBody";

/** Lookup and hierarchy registry keyed by stable body IDs. */
export class BodyRegistry {
  private readonly bodies = new Map<string, CelestialBody>();

  add(body: CelestialBody): this {
    if (this.bodies.has(body.data.id)) throw new Error(`Duplicate celestial body id: ${body.data.id}`);
    if (body.data.parentId && !this.bodies.has(body.data.parentId)) {
      throw new Error(`Parent body must be registered first: ${body.data.parentId}`);
    }
    this.bodies.set(body.data.id, body);
    return this;
  }

  get(id: string): CelestialBody {
    const body = this.bodies.get(id);
    if (!body) throw new Error(`Unknown celestial body: ${id}`);
    return body;
  }

  has(id: string): boolean { return this.bodies.has(id); }
  remove(id: string): boolean {
    if ([...this.bodies.values()].some(body => body.data.parentId === id)) {
      throw new Error("Cannot remove a body while registered children still reference it.");
    }
    return this.bodies.delete(id);
  }

  childrenOf(parentId: string): CelestialBody[] {
    return [...this.bodies.values()].filter(body => body.data.parentId === parentId);
  }

  all(): CelestialBody[] { return [...this.bodies.values()]; }
  clear(): void { this.bodies.clear(); }
}
