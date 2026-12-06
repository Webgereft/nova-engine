export interface ObservationRecord{id:string;objectId:string;observedAt:string;observer?:string;instrument?:string;band?:string;notes?:string;}
export function validateObservation(r:ObservationRecord):ObservationRecord{
 if(!r.id||!r.objectId||!Number.isFinite(Date.parse(r.observedAt)))throw new Error("Observation requires IDs and a valid date.");
 return{...r};
}
