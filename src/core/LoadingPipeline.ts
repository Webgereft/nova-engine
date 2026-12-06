export type LoadingStage="manifest"|"critical-assets"|"scene"|"optional-assets"|"ready";
export interface LoadingPipelineState { stage:LoadingStage; completed:number; total:number; errors:string[]; }
export function pipelineProgress(s:LoadingPipelineState):number { return s.total>0?Math.max(0,Math.min(1,s.completed/s.total)):s.stage==="ready"?1:0; }
export function canEnterInteractiveScene(s:LoadingPipelineState):boolean { return s.stage==="ready"||s.stage==="optional-assets"&&s.errors.length===0; }
export function nextLoadingStage(s:LoadingPipelineState):LoadingStage { const order:LoadingStage[]=["manifest","critical-assets","scene","optional-assets","ready"]; return order[Math.min(order.length-1,order.indexOf(s.stage)+1)]; }