export interface IntegrityResult { assetId:string; expected:string; actual:string; valid:boolean; }
export function compareIntegrity(assetId:string, expected:string, actual:string):IntegrityResult {
 const normalize=(s:string)=>s.trim().toLowerCase().replace(/^sha256-/,"");
 const e=normalize(expected),a=normalize(actual);
 return {assetId,expected:e,actual:a,valid:e.length>0&&a.length>0&&e===a};
}
/** Hash computation and network retrieval belong to the trusted loader, not this pure verifier. */