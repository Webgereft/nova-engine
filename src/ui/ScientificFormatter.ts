/** Format scientific quantities for UI without changing the underlying numeric value. */
export function scientific(value:number,digits=3):string{if(!Number.isFinite(value))return String(value);return value.toExponential(Math.max(0,Math.min(12,digits)));}
export function compactNumber(value:number,digits=3):string{if(!Number.isFinite(value))return String(value);return new Intl.NumberFormat(undefined,{notation:"compact",maximumSignificantDigits:digits}).format(value);}
