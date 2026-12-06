import type { KeplerElements } from "./KeplerOrbit";

export function normalizeAngleRad(angle: number): number {
  if (!Number.isFinite(angle)) throw new Error("Angle must be finite.");
  const tau = 2 * Math.PI;
  return ((angle % tau) + tau) % tau;
}
export function normalizeElements(elements: KeplerElements): KeplerElements {
  return {
    ...elements,
    inclinationRad: normalizeAngleRad(elements.inclinationRad),
    longitudeAscendingNodeRad: normalizeAngleRad(elements.longitudeAscendingNodeRad),
    argumentPeriapsisRad: normalizeAngleRad(elements.argumentPeriapsisRad),
    meanAnomalyAtEpochRad: normalizeAngleRad(elements.meanAnomalyAtEpochRad)
  };
}
export function periapsisAU(elements: KeplerElements): number {
  return elements.semiMajorAxisAU * (1 - elements.eccentricity);
}
export function apoapsisAU(elements: KeplerElements): number {
  return elements.semiMajorAxisAU * (1 + elements.eccentricity);
}
