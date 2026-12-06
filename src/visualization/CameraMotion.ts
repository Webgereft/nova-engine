/** Frame-rate independent exponential smoothing factor. */
export function smoothingAlpha(deltaSeconds: number, response: number): number {
  if (!Number.isFinite(deltaSeconds) || deltaSeconds <= 0 || !Number.isFinite(response) || response <= 0) return 0;
  return 1 - Math.exp(-response * deltaSeconds);
}
export function smoothValue(current: number, target: number, deltaSeconds: number, response = 8): number {
  return current + (target - current) * smoothingAlpha(deltaSeconds, response);
}