export interface StarfieldQuality{count:number;pointSize:number;twinkle:boolean;milkyWayLayer:boolean;}
export function starfieldQuality(level:"low"|"medium"|"high"|"cinematic",deviceClass:"mobile"|"desktop"|"powerful"):StarfieldQuality{
 const base=level==="low"?1800:level==="medium"?6000:level==="high"?16000:30000;
 const factor=deviceClass==="mobile"?.35:deviceClass==="desktop"?.7:1;
 return{count:Math.round(base*factor),pointSize:level==="cinematic"?1.5:1,twinkle:level!=="low",milkyWayLayer:level==="high"||level==="cinematic"};
}
