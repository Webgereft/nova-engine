export interface FocusTarget { id: string; position: readonly [number, number, number]; radius?: number; }
export function focusDistance(target: FocusTarget, padding = 2.5, minimum = 1): number {
  const radius = Number.isFinite(target.radius) && (target.radius ?? 0) > 0 ? target.radius! : minimum;
  return Math.max(minimum, radius * Math.max(1, padding));
}
export function isValidFocusTarget(target: FocusTarget): boolean {
  return target.id.length > 0 && target.position.every(Number.isFinite);
}