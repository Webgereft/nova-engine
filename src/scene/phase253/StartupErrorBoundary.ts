export interface StartupError { step:string; message:string; recoverable:boolean; }
export function normalizeStartupError(step:string,error:unknown,recoverable=true):StartupError{return{step,message:error instanceof Error?error.message:String(error),recoverable};}
export function startupErrorText(e:StartupError):string{return `NOVA ENGINE / ${e.step}: ${e.message}`;}