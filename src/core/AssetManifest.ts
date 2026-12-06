export interface AssetEntry { id:string; url:string; type:"texture"|"model"|"catalog"|"audio"; bytes?:number; integrity?:string; required?:boolean; }
export interface AssetManifest { version:string; assets:readonly AssetEntry[]; }
export function validateManifest(m:AssetManifest):string[] {
 const errors:string[]=[]; const ids=new Set<string>();
 if(!m.version.trim()) errors.push("Missing manifest version");
 for(const a of m.assets){ if(!a.id.trim()) errors.push("Asset id is empty"); if(ids.has(a.id)) errors.push("Duplicate asset id: "+a.id); ids.add(a.id); if(!/^https?:\/\//i.test(a.url) && !a.url.startsWith("/")) errors.push("Invalid asset URL: "+a.id); if(a.bytes!==undefined&&(!Number.isFinite(a.bytes)||a.bytes<0)) errors.push("Invalid byte size: "+a.id); }
 return errors;
}