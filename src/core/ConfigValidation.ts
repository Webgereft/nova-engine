export type ConfigValue=string|number|boolean|null;
export function validateNumericConfig(value:unknown,min:number,max:number):value is number { return typeof value==="number"&&Number.isFinite(value)&&value>=min&&value<=max; }
export function validateConfigKey(key:string,allowed:readonly string[]):boolean { return allowed.includes(key); }
export function sanitizeDisplayText(value:unknown,maxLength=180):string { return typeof value==="string"?value.replace(/[\u0000-\u001f\u007f]/g,"").slice(0,Math.max(0,maxLength)):""; }