export type EngineEventMap={started:undefined;paused:undefined;resumed:undefined;reset:undefined;selectionChanged:{id:string|null};timeChanged:{time:number};qualityChanged:{quality:string};};
type Listener<T>=(payload:T)=>void;
/** Tiny typed event bus for engine subsystems. */
export class EngineEvents{
 private listeners=new Map<keyof EngineEventMap,Set<Listener<any>>>();
 on<K extends keyof EngineEventMap>(event:K,listener:Listener<EngineEventMap[K]>):()=>void{
  if(!this.listeners.has(event))this.listeners.set(event,new Set());this.listeners.get(event)!.add(listener);
  return()=>this.listeners.get(event)?.delete(listener);
 }
 emit<K extends keyof EngineEventMap>(event:K,payload:EngineEventMap[K]):void{this.listeners.get(event)?.forEach(listener=>listener(payload));}
 clear():void{this.listeners.clear();}
}
