/** Monotonic weighted progress tracker for app startup tasks. */
export class LoadingProgress{
 private tasks=new Map<string,{weight:number;progress:number}>();
 add(id:string,weight=1):void{if(!id||!(weight>0))throw new RangeError("Task id and positive weight required.");this.tasks.set(id,{weight,progress:0});}
 update(id:string,progress:number):void{const t=this.tasks.get(id);if(!t)throw new Error("Unknown loading task: "+id);t.progress=Math.max(t.progress,Math.min(1,Math.max(0,progress)));}
 complete(id:string):void{this.update(id,1);}
 get value():number{let w=0,p=0;for(const t of this.tasks.values()){w+=t.weight;p+=t.weight*t.progress;}return w?p/w:1;}
 get finished():boolean{return this.value>=1;}
}
