export interface EngineSnapshot<TPhysics,TView>{version:1;timestamp:number;simulationTime:number;physics:TPhysics;view:TView;}
/** Build a versioned plain snapshot envelope; callers must serialize their own subsystem state. */
export function makeEngineSnapshot<TPhysics,TView>(simulationTime:number,physics:TPhysics,view:TView):EngineSnapshot<TPhysics,TView>{
 if(!Number.isFinite(simulationTime))throw new RangeError("Simulation time must be finite.");
 return{version:1,timestamp:Date.now(),simulationTime,physics,view};
}
