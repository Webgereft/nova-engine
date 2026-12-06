/** Rolling FPS monitor based on caller-provided frame timestamps in milliseconds. */
export class FrameRateMonitor{
 private deltas:number[]=[];
 constructor(private readonly sampleCount=60){if(sampleCount<2)throw new RangeError("Need at least two samples.");}
 addFrame(timestampMs:number):void{
  if(!Number.isFinite(timestampMs))return;
  const last=this.deltas.at(-1);
  if(last!==undefined&&timestampMs>last){this.deltas.push(timestampMs);if(this.deltas.length>this.sampleCount+1)this.deltas.shift();}
  else if(last===undefined)this.deltas.push(timestampMs);
 }
 get fps():number{if(this.deltas.length<2)return 0;const span=this.deltas.at(-1)!-this.deltas[0];return span>0?(this.deltas.length-1)*1000/span:0;}
 reset():void{this.deltas=[];}
}
