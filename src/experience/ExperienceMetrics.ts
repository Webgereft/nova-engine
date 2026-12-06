export interface ExperienceMetrics{sessionStart:number;sceneChanges:number;objectsSelected:number;helpOpened:boolean;}
export function createExperienceMetrics(now=Date.now()):ExperienceMetrics{return{sessionStart:now,sceneChanges:0,objectsSelected:0,helpOpened:false};}
export function sessionDurationSeconds(m:ExperienceMetrics,now=Date.now()):number{return Math.max(0,(now-m.sessionStart)/1000);}
/** Local UX counters only; do not transmit without clear consent. */
