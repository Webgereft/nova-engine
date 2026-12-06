export interface CachePolicy { ttlMs:number; maxEntries:number; staleWhileRevalidate:boolean; }
export const SCIENCE_CATALOG_CACHE:CachePolicy={ttlMs:24*60*60*1000,maxEntries:300,staleWhileRevalidate:true};
export function cacheIsFresh(savedAt:number,policy:CachePolicy,now=Date.now()):boolean { return Number.isFinite(savedAt)&&now>=savedAt&&now-savedAt<=policy.ttlMs; }
export function cacheEntryLimit(policy:CachePolicy):number { return Math.max(0,Math.floor(policy.maxEntries)); }