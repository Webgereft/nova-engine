export interface CameraAccessibilityOptions { reducedMotion: boolean; keyboardEnabled: boolean; announceFocus: boolean; }
export const DEFAULT_CAMERA_ACCESSIBILITY: CameraAccessibilityOptions = { reducedMotion: false, keyboardEnabled: true, announceFocus: true };
export function cameraTransitionDuration(requestedMs: number, options: CameraAccessibilityOptions): number {
  if (!Number.isFinite(requestedMs) || requestedMs < 0) return 0;
  return options.reducedMotion ? 0 : Math.min(5000, requestedMs);
}
export function keyboardCameraEnabled(options: CameraAccessibilityOptions): boolean { return options.keyboardEnabled; }