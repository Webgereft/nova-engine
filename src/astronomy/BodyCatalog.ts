import { CelestialBody } from "./CelestialBody";
import { BodyRegistry } from "./BodyRegistry";

/** Approximate educational reference values, not an ephemeris dataset. */
export function createSolarSystemCatalog(): BodyRegistry {
  const registry = new BodyRegistry();
  registry.add(new CelestialBody({ id:"sun", name:"Sun", kind:"star", massKg:1.98847e30, radiusKm:695700 }));
  registry.add(new CelestialBody({ id:"mercury", name:"Mercury", kind:"planet", parentId:"sun", massKg:3.3011e23, radiusKm:2439.7, positionAU:new (requireVector())(0.387,0,0) }));
  registry.add(new CelestialBody({ id:"venus", name:"Venus", kind:"planet", parentId:"sun", massKg:4.8675e24, radiusKm:6051.8, positionAU:new (requireVector())(0.723,0,0) }));
  registry.add(new CelestialBody({ id:"earth", name:"Earth", kind:"planet", parentId:"sun", massKg:5.9722e24, radiusKm:6371, positionAU:new (requireVector())(1,0,0) }));
  registry.add(new CelestialBody({ id:"moon", name:"Moon", kind:"moon", parentId:"earth", massKg:7.342e22, radiusKm:1737.4, positionAU:new (requireVector())(0.00257,0,0) }));
  registry.add(new CelestialBody({ id:"mars", name:"Mars", kind:"planet", parentId:"sun", massKg:6.4171e23, radiusKm:3389.5, positionAU:new (requireVector())(1.524,0,0) }));
  registry.add(new CelestialBody({ id:"jupiter", name:"Jupiter", kind:"planet", parentId:"sun", massKg:1.8982e27, radiusKm:69911, positionAU:new (requireVector())(5.204,0,0) }));
  registry.add(new CelestialBody({ id:"saturn", name:"Saturn", kind:"planet", parentId:"sun", massKg:5.6834e26, radiusKm:58232, positionAU:new (requireVector())(9.582,0,0) }));
  registry.add(new CelestialBody({ id:"uranus", name:"Uranus", kind:"planet", parentId:"sun", massKg:8.681e25, radiusKm:25362, positionAU:new (requireVector())(19.2,0,0) }));
  registry.add(new CelestialBody({ id:"neptune", name:"Neptune", kind:"planet", parentId:"sun", massKg:1.02413e26, radiusKm:24622, positionAU:new (requireVector())(30.05,0,0) }));
  return registry;
}
function requireVector() {
  // Avoid hidden global dependencies while keeping catalog construction compact.
  return Vector3Shim;
}
import { Vector3Shim } from "./Vector3Shim";
