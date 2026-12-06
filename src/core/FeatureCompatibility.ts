export interface FeatureRequirement { id:string; minimumTier:number; requiresWebGL2?:boolean; }
export interface DeviceProfile { tier:number; webgl2:boolean; }
export function featureSupported(f:FeatureRequirement,d:DeviceProfile):boolean { return d.tier>=f.minimumTier&&(!f.requiresWebGL2||d.webgl2); }
export function unsupportedFeatures(features:readonly FeatureRequirement[],device:DeviceProfile):string[] { return features.filter(f=>!featureSupported(f,device)).map(f=>f.id); }