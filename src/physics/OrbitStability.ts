/** Simple numerical warning thresholds, not a proof of long-term stability. */
export interface StabilityReport {stableStep:boolean;relativeEnergyDrift:number;warnings:string[];}
export function assessRun(step:number,characteristicPeriod:number,energyDrift:number,maxDrift=.01):StabilityReport{
 const warnings:string[]=[];
 if(!(step>0)||!(characteristicPeriod>0))warnings.push("Time step and period must be positive.");
 if(step/characteristicPeriod>.02)warnings.push("Time step is large compared with the characteristic orbital period.");
 if(Math.abs(energyDrift)>maxDrift)warnings.push("Energy drift exceeds configured tolerance.");
 return{stableStep:step>0&&characteristicPeriod>0&&step/characteristicPeriod<=.02,relativeEnergyDrift:energyDrift,warnings};
}
