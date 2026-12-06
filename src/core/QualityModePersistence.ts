export type QualityMode="auto"|"performance"|"balanced"|"ultra"|"4k-cinematic";
export interface QualityPreference { mode:QualityMode; updatedAt:number; }
export function validateQualityPreference(p:QualityPreference):boolean { return ["auto","performance","balanced","ultra","4k-cinematic"].includes(p.mode)&&Number.isFinite(p.updatedAt); }
export function effectiveQualityMode(preference:QualityMode,deviceTier:number):QualityMode { if(preference!=="auto")return preference; return deviceTier>=3?"ultra":deviceTier>=2?"balanced":"performance"; }