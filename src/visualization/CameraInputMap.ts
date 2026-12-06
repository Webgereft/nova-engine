/** Normalized camera input actions for mouse, touch, and keyboard adapters. */
export type CameraAction = "orbit" | "pan" | "zoom" | "focus" | "reset";
export interface CameraInputBinding { action: CameraAction; input: string; }
export const DEFAULT_CAMERA_INPUTS: readonly CameraInputBinding[] = [
  { action: "orbit", input: "pointer-primary-drag" },
  { action: "pan", input: "pointer-secondary-drag" },
  { action: "zoom", input: "wheel" },
  { action: "focus", input: "key-f" },
  { action: "reset", input: "key-home" }
];
export function findCameraAction(input: string, bindings: readonly CameraInputBinding[] = DEFAULT_CAMERA_INPUTS): CameraAction | undefined {
  return bindings.find(binding => binding.input === input)?.action;
}