export type SceneQualityLevel=0|1|2|3;
export interface QualityTransition { from:SceneQualityLevel; to:SceneQualityLevel; reason:"fps"|"memory"|"user"|"recovery"; }
export function qualityTransitionValid(t:QualityTransition):boolean{return t.from!==t.to&&[0,1,2,3].includes(t.from)&&[0,1,2,3].includes(t.to);}
export function qualityStep(current:SceneQualityLevel,direction:-1|1):SceneQualityLevel{return Math.max(0,Math.min(3,current+direction)) as SceneQualityLevel;}