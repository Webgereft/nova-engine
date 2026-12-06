export interface CameraPathKey { time: number; pose: { position: [number, number, number]; target: [number, number, number] }; }
export function sampleCameraPath(keys: readonly CameraPathKey[], time: number): CameraPathKey["pose"] | undefined {
  if (!keys.length || !Number.isFinite(time)) return undefined;
  const sorted = [...keys].sort((a,b) => a.time-b.time);
  if (time <= sorted[0].time) return sorted[0].pose;
  const last = sorted[sorted.length-1]; if (time >= last.time) return last.pose;
  const i = sorted.findIndex((key,index) => index < sorted.length-1 && time <= sorted[index+1].time);
  const a=sorted[i], b=sorted[i+1], t=(time-a.time)/(b.time-a.time || 1);
  const lerp=(x:number,y:number)=>x+(y-x)*t;
  return { position:a.pose.position.map((v,j)=>lerp(v,b.pose.position[j])) as [number,number,number], target:a.pose.target.map((v,j)=>lerp(v,b.pose.target[j])) as [number,number,number] };
}