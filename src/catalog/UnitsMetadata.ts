export interface PhysicalValue{value:number;unit:string;source?:string;uncertainty?:number;}
export function validatePhysicalValue(v:PhysicalValue):PhysicalValue{
 if(!Number.isFinite(v.value)||!v.unit.trim()||(v.uncertainty!==undefined&&(!(v.uncertainty>=0)||!Number.isFinite(v.uncertainty))))throw new RangeError("Invalid measured value, unit, or uncertainty.");
 return{...v};
}
