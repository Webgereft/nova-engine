export interface DiagnosticEntry{level:"info"|"warning"|"error";code:string;message:string;timestamp:number;}
export class EngineDiagnostics{
 private entries:DiagnosticEntry[]=[];
 constructor(private capacity=200){if(capacity<1)throw new RangeError("Capacity must be positive.");}
 add(level:DiagnosticEntry["level"],code:string,message:string,timestamp=Date.now()):void{
  this.entries.push({level,code,message,timestamp});if(this.entries.length>this.capacity)this.entries.shift();
 }
 get all():readonly DiagnosticEntry[]{return this.entries;}
 clear():void{this.entries=[];}
 get hasErrors():boolean{return this.entries.some(e=>e.level==="error");}
}
