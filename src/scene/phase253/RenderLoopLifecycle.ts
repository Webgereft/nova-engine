export interface RenderLoopTarget { setAnimationLoop:(cb:((time:number)=>void)|null)=>void; }
export function startRenderLoop(target:RenderLoopTarget,frame:(time:number)=>void):void{target.setAnimationLoop(frame);}
export function stopRenderLoop(target:RenderLoopTarget):void{target.setAnimationLoop(null);}