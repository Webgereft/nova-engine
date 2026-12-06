export type LifecycleState="created"|"ready"|"running"|"paused"|"disposed";
/** Guarded lifecycle state machine; renderer/simulation ownership stays with caller. */
export class EngineLifecycle{
 private state:LifecycleState="created";
 get current():LifecycleState{return this.state;}
 transition(next:LifecycleState):void{
  const allowed:Record<LifecycleState,LifecycleState[]>={created:["ready","disposed"],ready:["running","disposed"],running:["paused","ready","disposed"],paused:["running","ready","disposed"],disposed:[]};
  if(!allowed[this.state].includes(next))throw new Error("Invalid engine lifecycle transition: "+this.state+" -> "+next);
  this.state=next;
 }
}
