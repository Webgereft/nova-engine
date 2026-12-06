export interface RetryPolicy { maxAttempts:number; baseDelayMs:number; maxDelayMs:number; }
export function retryDelay(attempt:number,p:RetryPolicy):number { const n=Math.max(0,Math.floor(attempt)); return Math.min(p.maxDelayMs,p.baseDelayMs*2**n); }
export function mayRetry(attempts:number,p:RetryPolicy):boolean { return Number.isInteger(attempts)&&attempts>=0&&attempts<p.maxAttempts; }