export interface RenderCapabilities { webgl: boolean; maxTextureSize: number; maxSamples: number; highPrecisionFragment: boolean; }
export type RenderTier = "unsupported"|"basic"|"standard"|"high";
export function classifyRenderTier(c: RenderCapabilities): RenderTier {
 if(!c.webgl || c.maxTextureSize<1024) return "unsupported";
 if(c.maxTextureSize<4096 || !c.highPrecisionFragment) return "basic";
 if(c.maxSamples<4) return "standard";
 return "high";
}