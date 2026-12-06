export interface SceneQualityPreset{galaxyParticles:number;nebulaLayers:number;asteroidInstances:number;planetSegments:number;starSpriteSize:number;}
export const SCENE_QUALITY:Readonly<Record<"mobile"|"balanced"|"cinematic",SceneQualityPreset>>={
 mobile:{galaxyParticles:4500,nebulaLayers:8,asteroidInstances:1800,planetSegments:24,starSpriteSize:.8},
 balanced:{galaxyParticles:14000,nebulaLayers:16,asteroidInstances:6000,planetSegments:48,starSpriteSize:1},
 cinematic:{galaxyParticles:40000,nebulaLayers:32,asteroidInstances:20000,planetSegments:96,starSpriteSize:1.35}
};
