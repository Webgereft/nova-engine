export type UnitSystem="metric"|"astronomical";
const AU_KM=149597870.7;
export function formatDistanceKm(km:number,system:UnitSystem="metric"):string{
 if(!Number.isFinite(km))return String(km);
 if(system==="astronomical"&&Math.abs(km)>=AU_KM)return(km/AU_KM).toFixed(3)+" AU";
 return new Intl.NumberFormat(undefined,{maximumFractionDigits:2}).format(km)+" km";
}
export function formatDurationSeconds(s:number):string{
 if(!Number.isFinite(s))return String(s);const sign=s<0?"−":"",a=Math.abs(Math.floor(s));
 const d=Math.floor(a/86400),h=Math.floor(a%86400/3600),m=Math.floor(a%3600/60),sec=a%60;
 return sign+(d?d+"d ":"")+(h? h+"h ":"")+(m?m+"m ":"")+sec+"s";
}
