export type RendererState="created"|"running"|"paused"|"lost"|"restoring"|"disposed";
export function canTransitionRenderer(from:RendererState,to:RendererState):boolean {
 const allowed:Record<RendererState,RendererState[]>={created:["running","disposed"],running:["paused","lost","disposed"],paused:["running","lost","disposed"],lost:["restoring","disposed"],restoring:["running","lost","disposed"],disposed:[]};
 return allowed[from].includes(to);
}