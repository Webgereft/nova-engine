/** Hysteretic render-scale controller to reduce resolution under sustained GPU load. */
export class AdaptiveRenderScale{
 private scale:number;private slow=0;private fast=0;
 constructor(initial=1,min=.6,max=2){if(min<=0||max<min)throw new RangeError("Invalid scale bounds.");this.min=min;this.max=max;this.scale=Math.max(min,Math.min(max,initial));}
 private min:number;private max:number;
 update(frameMs:number,targetMs=16.67):number{
  if(!(frameMs>=0)||!(targetMs>0))return this.scale;
  if(frameMs>targetMs*1.18){this.slow++;this.fast=0;}else if(frameMs<targetMs*.78){this.fast++;this.slow=0;}else{this.slow=0;this.fast=0;}
  if(this.slow>=8){this.scale=Math.max(this.min,this.scale-.1);this.slow=0;}
  if(this.fast>=45){this.scale=Math.min(this.max,this.scale+.05);this.fast=0;}
  return this.scale;
 }
 get current():number{return this.scale;}
 reset(scale=1):void{this.scale=Math.max(this.min,Math.min(this.max,scale));this.slow=0;this.fast=0;}
}
