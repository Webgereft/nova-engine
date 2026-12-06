export type GraphicsContextState="available"|"lost"|"restoring";
export function contextLossTransition(from:GraphicsContextState,event:"lost"|"restored"):GraphicsContextState { if(event==="lost")return "lost"; return from==="lost"||from==="restoring"?"restoring":"available"; }
export function shouldPauseRendering(state:GraphicsContextState):boolean { return state!=="available"; }