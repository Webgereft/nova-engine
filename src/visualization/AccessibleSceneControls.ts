export interface SceneControlState { paused: boolean; labelsVisible: boolean; orbitsVisible: boolean; }
export const DEFAULT_SCENE_CONTROLS: SceneControlState = { paused: false, labelsVisible: true, orbitsVisible: true };
export function toggleSceneControl<K extends keyof SceneControlState>(state: SceneControlState, key: K): SceneControlState {
  return { ...state, [key]: !state[key] };
}
export function sceneControlSummary(state: SceneControlState): string {
  return [state.paused ? "animation paused" : "animation running", state.labelsVisible ? "labels visible" : "labels hidden", state.orbitsVisible ? "orbits visible" : "orbits hidden"].join(", ");
}