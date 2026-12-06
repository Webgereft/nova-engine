export interface EngineConfig {simulationScale:number;timeScale:number;quality:"low"|"balanced"|"high";showOrbits:boolean;showLabels:boolean;showStars:boolean;}
export const DEFAULT_ENGINE_CONFIG:Readonly<EngineConfig>={simulationScale:1,timeScale:1,quality:"balanced",showOrbits:true,showLabels:true,showStars:true};
export function validateEngineConfig(c:EngineConfig):EngineConfig{
 if(!(c.simulationScale>0)||c.timeScale<0||!Number.isFinite(c.simulationScale)||!Number.isFinite(c.timeScale))throw new RangeError("Scale must be positive and time scale nonnegative.");
 return{...c};
}
