export interface SceneReadiness { cssReady:boolean; rendererReady:boolean; dataReady:boolean; cameraReady:boolean; firstFrameReady:boolean; }
export function sceneReady(s:SceneReadiness):boolean { return Object.values(s).every(Boolean); }
export function sceneReadinessMissing(s:SceneReadiness):string[] { return Object.entries(s).filter(([,v])=>!v).map(([k])=>k); }