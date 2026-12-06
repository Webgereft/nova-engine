import * as THREE from "three";
import { NBodySimulation } from "./NBodySimulation";

/** Near-circular two-body example initialized in the center-of-mass frame. */
export function createEarthSunDemo(): NBodySimulation {
  const solarMass = 1;
  const earthMass = 3.0034896e-6;
  const separationAU = 1;
  const relativeSpeed = Math.sqrt(
    NBodySimulation.G * (solarMass + earthMass) / separationAU
  );
  const totalMass = solarMass + earthMass;
  const sunX = -earthMass / totalMass * separationAU;
  const earthX = solarMass / totalMass * separationAU;
  const sunVelocity = -earthMass / totalMass * relativeSpeed;
  const earthVelocity = solarMass / totalMass * relativeSpeed;

  return new NBodySimulation([
    {
      id: "sun",
      mass: solarMass,
      position: new THREE.Vector3(sunX, 0, 0),
      velocity: new THREE.Vector3(0, sunVelocity, 0)
    },
    {
      id: "earth",
      mass: earthMass,
      position: new THREE.Vector3(earthX, 0, 0),
      velocity: new THREE.Vector3(0, earthVelocity, 0)
    }
  ]);
}
