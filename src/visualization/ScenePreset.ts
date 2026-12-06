export type ScenePresetName = "solar-system" | "deep-space" | "planet-focus" | "night-sky";
export interface ScenePreset { name: ScenePresetName; starDensity: number; labels: boolean; orbits: boolean; exposure: number; }
export const SCENE_PRESETS: Record<ScenePresetName, ScenePreset> = {
  "solar-system": { name:"solar-system", starDensity:0.35, labels:true, orbits:true, exposure:1 },
  "deep-space": { name:"deep-space", starDensity:1, labels:false, orbits:false, exposure:1.15 },
  "planet-focus": { name:"planet-focus", starDensity:0.2, labels:true, orbits:false, exposure:0.9 },
  "night-sky": { name:"night-sky", starDensity:0.8, labels:true, orbits:false, exposure:0.75 }
};