export interface TimelineScale{min:number;max:number;step:number;unit:string;}
export function validateTimelineScale(s:TimelineScale):TimelineScale{
 if(!Number.isFinite(s.min)||!Number.isFinite(s.max)||s.max<=s.min||!(s.step>0)||!s.unit)throw new RangeError("Invalid timeline scale.");
 return{...s};
}
export function normalizeTimelineValue(value:number,s:TimelineScale):number{return Math.max(0,Math.min(1,(value-s.min)/(s.max-s.min)));}
