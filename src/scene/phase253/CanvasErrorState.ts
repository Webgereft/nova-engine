export type CanvasState="idle"|"mounting"|"ready"|"unsupported"|"failed";
export interface CanvasStatus { state:CanvasState; message:string; updatedAt:number; }
export function canvasStatus(state:CanvasState,message=""):CanvasStatus{return{state,message,updatedAt:Date.now()};}
export function canvasStatusIsReady(s:CanvasStatus):boolean{return s.state==="ready";}