/** Engine-independent simulation clock with pause, reset and nonnegative time multiplier. */
export class TimeController{
 private time=0;private scale=1;private paused=false;
 get currentTime():number{return this.time;}get timeScale():number{return this.scale;}get isPaused():boolean{return this.paused;}
 setScale(scale:number):void{if(!(scale>=0)||!Number.isFinite(scale))throw new RangeError("Time scale must be finite and nonnegative.");this.scale=scale;}
 pause():void{this.paused=true;}resume():void{this.paused=false;}reset():void{this.time=0;}
 advance(realDeltaSeconds:number):number{if(realDeltaSeconds<0||!Number.isFinite(realDeltaSeconds))throw new RangeError("Delta must be finite and nonnegative.");if(!this.paused)this.time+=realDeltaSeconds*this.scale;return this.time;}
}
