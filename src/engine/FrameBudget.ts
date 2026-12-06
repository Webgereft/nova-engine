export interface FrameBudgetResult{targetStepMs:number;qualityScale:number;overBudget:boolean;}
/** Advisory dynamic quality response; it does not change renderer settings by itself. */
export function assessFrameBudget(frameMs:number,targetFps=60):FrameBudgetResult{
 if(!(frameMs>=0)||!(targetFps>0))throw new RangeError("Frame duration and target FPS must be valid.");
 const targetStepMs=1000/targetFps,overBudget=frameMs>targetStepMs;
 return{targetStepMs,qualityScale:overBudget?Math.max(.5,targetStepMs/frameMs):1,overBudget};
}
