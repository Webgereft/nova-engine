export interface FrameTimeStats{average:number;median:number;p95:number;fps:number;}
export function frameTimeStats(samples:number[]):FrameTimeStats{
 const a=samples.filter(v=>Number.isFinite(v)&&v>=0).slice().sort((x,y)=>x-y);
 if(!a.length)return{average:0,median:0,p95:0,fps:0};
 const avg=a.reduce((s,v)=>s+v,0)/a.length,med=a[Math.floor((a.length-1)*.5)],p95=a[Math.floor((a.length-1)*.95)];
 return{average:avg,median:med,p95,fps:avg>0?1000/avg:0};
}
