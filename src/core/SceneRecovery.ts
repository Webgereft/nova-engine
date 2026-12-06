export type RecoveryAction="retry-assets"|"lower-quality"|"rebuild-renderer"|"show-fallback";
export interface SceneFailure { stage:string; recoverable:boolean; attempts:number; message:string; }
export function recoveryPlan(f:SceneFailure):RecoveryAction {
 if(!f.recoverable||f.attempts>=3) return "show-fallback";
 if(f.stage==="assets") return "retry-assets";
 if(f.stage==="renderer") return "rebuild-renderer";
 return "lower-quality";
}