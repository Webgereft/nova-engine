export interface CameraPose { position: readonly [number, number, number]; target: readonly [number, number, number]; }
export function interpolatePose(from: CameraPose, to: CameraPose, t: number): CameraPose {
  const u = Math.max(0, Math.min(1, t));
  const mix = (a: readonly number[], b: readonly number[]) => a.map((v, i) => v + (b[i] - v) * u) as unknown as readonly [number, number, number];
  return { position: mix(from.position, to.position), target: mix(from.target, to.target) };
}