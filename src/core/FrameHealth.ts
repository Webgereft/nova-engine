export interface FrameHealth { fps:number; frameTimeMs:number; droppedFrames:number; }
export function assessFrameHealth(frameTimeMs:number, targetFps=60): FrameHealth {
 const safe=Number.isFinite(frameTimeMs)&&frameTimeMs>0?frameTimeMs:1000/targetFps;
 return {fps:1000/safe,frameTimeMs:safe,droppedFrames:Math.max(0,Math.round(safe/(1000/targetFps))-1)};
}
export function shouldReduceQuality(h:FrameHealth, minFps=30):boolean { return h.fps<minFps || h.frameTimeMs>40; }