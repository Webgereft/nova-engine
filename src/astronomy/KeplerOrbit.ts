import * as THREE from "three";

/** Two-body Kepler orbit elements; angles are radians and distances AU. */
export interface KeplerElements {
  semiMajorAxisAU: number;
  eccentricity: number;
  inclinationRad: number;
  longitudeAscendingNodeRad: number;
  argumentPeriapsisRad: number;
  meanAnomalyAtEpochRad: number;
  periodYears: number;
}

export class KeplerOrbit {
  constructor(public readonly elements: KeplerElements) {
    const e = elements;
    if (!Number.isFinite(e.semiMajorAxisAU) || e.semiMajorAxisAU <= 0) throw new Error("Semi-major axis must be positive.");
    if (!Number.isFinite(e.eccentricity) || e.eccentricity < 0 || e.eccentricity >= 1) throw new Error("This solver supports elliptical orbits with 0 <= eccentricity < 1.");
    for (const value of [e.inclinationRad,e.longitudeAscendingNodeRad,e.argumentPeriapsisRad,e.meanAnomalyAtEpochRad]) {
      if (!Number.isFinite(value)) throw new Error("Orbital angles must be finite.");
    }
    if (!Number.isFinite(e.periodYears) || e.periodYears <= 0) throw new Error("Orbital period must be positive.");
  }

  meanAnomalyAt(timeYears: number): number {
    if (!Number.isFinite(timeYears)) throw new Error("Time must be finite.");
    return this.elements.meanAnomalyAtEpochRad + 2 * Math.PI * timeYears / this.elements.periodYears;
  }

  eccentricAnomalyAt(timeYears: number, tolerance = 1e-10, maxIterations = 12): number {
    const e = this.elements.eccentricity;
    const M = this.meanAnomalyAt(timeYears);
    let E = M;
    for (let i = 0; i < maxIterations; i++) {
      const delta = (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
      E -= delta;
      if (Math.abs(delta) <= tolerance) return E;
    }
    return E;
  }

  positionAt(timeYears: number, target = new THREE.Vector3()): THREE.Vector3 {
    const e = this.elements;
    const E = this.eccentricAnomalyAt(timeYears);
    const x = e.semiMajorAxisAU * (Math.cos(E) - e.eccentricity);
    const y = e.semiMajorAxisAU * Math.sqrt(1 - e.eccentricity * e.eccentricity) * Math.sin(E);
    const orbital = new THREE.Vector3(x, y, 0);
    const rotate = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,0,1), e.argumentPeriapsisRad)
      .multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0), e.inclinationRad))
      .multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,0,1), e.longitudeAscendingNodeRad));
    return target.copy(orbital).applyQuaternion(rotate);
  }
}
