export interface CameraLimits { minDistance: number; maxDistance: number; minPolarAngle: number; maxPolarAngle: number; }
export const DEFAULT_CAMERA_LIMITS: CameraLimits = { minDistance: 0.05, maxDistance: 1e9, minPolarAngle: 0.001, maxPolarAngle: Math.PI - 0.001 };
export function clampCameraDistance(distance: number, limits = DEFAULT_CAMERA_LIMITS): number {
  if (!Number.isFinite(distance)) return limits.minDistance;
  return Math.min(limits.maxDistance, Math.max(limits.minDistance, distance));
}
export function clampPolarAngle(angle: number, limits = DEFAULT_CAMERA_LIMITS): number {
  if (!Number.isFinite(angle)) return limits.minPolarAngle;
  return Math.min(limits.maxPolarAngle, Math.max(limits.minPolarAngle, angle));
}