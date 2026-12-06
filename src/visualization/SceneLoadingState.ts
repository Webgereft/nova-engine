export type SceneLoadStatus = "idle" | "loading" | "ready" | "partial" | "failed";
export interface SceneLoadingState { status: SceneLoadStatus; loaded: number; total: number; message?: string; }
export function sceneLoadProgress(state: SceneLoadingState): number {
  if (state.total <= 0) return state.status === "ready" ? 1 : 0;
  return Math.max(0, Math.min(1, state.loaded / state.total));
}
export function sceneLoadLabel(state: SceneLoadingState): string {
  if (state.status === "ready") return "Scene ready";
  if (state.status === "failed") return state.message ?? "Scene failed to load";
  if (state.status === "partial") return "Scene partially loaded";
  if (state.status === "loading") return `Loading scene: ${Math.round(sceneLoadProgress(state)*100)}%`;
  return "Scene not started";
}