import type {RecordedFrame} from "./SimulationRecorder";
/** Find bracketing frames for a requested replay timestamp. */
export function replayBracket<T>(frames:readonly RecordedFrame<T>[],time:number):{before:RecordedFrame<T>;after:RecordedFrame<T>;alpha:number}|null{
 if(!frames.length||time<frames[0].time||time>frames[frames.length-1].time)return null;
 for(let i=0;i<frames.length-1;i++){const a=frames[i],b=frames[i+1];if(time>=a.time&&time<=b.time){const span=b.time-a.time;return{before:a,after:b,alpha:span>0?(time-a.time)/span:0};}}
 const last=frames[frames.length-1];return{before:last,after:last,alpha:0};
}
