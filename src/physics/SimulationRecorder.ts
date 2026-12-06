export interface RecordedFrame<T>{time:number;state:T;}
/** Bounded in-memory state recorder; caller supplies immutable or copied states. */
export class SimulationRecorder<T>{
 private frames:RecordedFrame<T>[]=[];
 constructor(readonly capacity=600){if(capacity<1)throw new RangeError("Capacity must be positive.");}
 record(time:number,state:T):void{if(!Number.isFinite(time))throw new RangeError("Time must be finite.");this.frames.push({time,state});if(this.frames.length>this.capacity)this.frames.shift();}
 get all():readonly RecordedFrame<T>[] {return this.frames;}
 get latest():RecordedFrame<T>|null{return this.frames.at(-1)??null;}
 clear():void{this.frames=[];}
}
