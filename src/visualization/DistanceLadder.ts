export type DistanceUnit="AU"|"light-year"|"parsec"|"kilometer";
const AU_KM=149597870.7,LY_AU=63241.077,PARSEC_LY=3.26156;
export function convertDistance(value:number,from:DistanceUnit,to:DistanceUnit):number {
 if(!Number.isFinite(value)||value<0)throw new RangeError("Distance must be nonnegative and finite.");
 const au=value*(from==="AU"?1:from==="kilometer"?1/AU_KM:from==="light-year"?LY_AU:LY_AU*PARSEC_LY);
 return au/(to==="AU"?1:to==="kilometer"?1/AU_KM:to==="light-year"?LY_AU:LY_AU*PARSEC_LY);
}
export function formatDistance(au:number):string {
 if(au<0||!Number.isFinite(au))throw new RangeError("Distance must be finite and nonnegative.");
 if(au<1)return (au*AU_KM).toLocaleString(undefined,{maximumFractionDigits:0})+" km";
 if(au<LY_AU)return au.toLocaleString(undefined,{maximumFractionDigits:2})+" AU";
 return (au/LY_AU).toLocaleString(undefined,{maximumFractionDigits:3})+" ly";
}
