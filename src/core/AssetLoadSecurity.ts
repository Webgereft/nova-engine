export interface AssetLoadLimits { maxBytes:number; allowedMimeTypes:readonly string[]; }
export function assetMimeAllowed(mime:string,limits:AssetLoadLimits):boolean { return limits.allowedMimeTypes.includes(mime.split(";")[0].trim().toLowerCase()); }
export function assetSizeAllowed(bytes:number,limits:AssetLoadLimits):boolean { return Number.isFinite(bytes)&&bytes>=0&&bytes<=limits.maxBytes; }
export function assetLoadAllowed(bytes:number,mime:string,limits:AssetLoadLimits):boolean { return assetSizeAllowed(bytes,limits)&&assetMimeAllowed(mime,limits); }