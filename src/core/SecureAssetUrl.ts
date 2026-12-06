export interface AssetUrlPolicy { allowedOrigins: readonly string[]; allowLocalPaths: boolean; }
export function isAssetUrlAllowed(url:string,policy:AssetUrlPolicy):boolean {
 try { const parsed=new URL(url,"https://local.invalid"); if(parsed.protocol!=="https:"&&parsed.origin!=="https://local.invalid") return false; if(parsed.origin==="https://local.invalid") return policy.allowLocalPaths&&parsed.pathname.startsWith("/"); return policy.allowedOrigins.includes(parsed.origin); } catch { return false; }
}