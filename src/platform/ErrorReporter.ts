export interface SafeErrorReport{message:string;stack?:string;source?:string;line?:number;column?:number;}
/** Convert an error to a local diagnostic record. No network transmission is performed. */
export function createErrorReport(error:unknown):SafeErrorReport{
 if(error instanceof Error)return{message:error.message.slice(0,1000),stack:error.stack?.slice(0,4000)};
 return{message:String(error).slice(0,1000)};
}
