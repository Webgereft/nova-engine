export interface MotionOptions{enabled:boolean;durationMs:number;}
/** Respect reduced-motion preference and clamp transition durations. */
export function effectiveMotion(options:MotionOptions,reducedMotion:boolean):MotionOptions{
 return{enabled:options.enabled&&!reducedMotion,durationMs:reducedMotion?0:Math.max(0,Math.min(5000,options.durationMs))};
}
