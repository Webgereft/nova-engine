export interface PhysicsMetrics {step:number;bodyCount:number;kineticEnergy:number;potentialEnergy:number;totalEnergy:number;momentumMagnitude:number;elapsedSeconds:number;}
export function createMetrics(input:Omit<PhysicsMetrics,"totalEnergy">):PhysicsMetrics{
 if(input.step<0||input.bodyCount<0||input.elapsedSeconds<0)throw new RangeError("Metric counters cannot be negative.");
 return{...input,totalEnergy:input.kineticEnergy+input.potentialEnergy};
}
