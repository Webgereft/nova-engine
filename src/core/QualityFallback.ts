export interface QualityFallback { tier: number; pixelRatio: number; shadows: boolean; postProcessing: boolean; particleScale: number; }
export const QUALITY_FALLBACKS: readonly QualityFallback[] = [
 {tier:0,pixelRatio:0.65,shadows:false,postProcessing:false,particleScale:0.2},
 {tier:1,pixelRatio:0.8,shadows:false,postProcessing:false,particleScale:0.45},
 {tier:2,pixelRatio:1,shadows:true,postProcessing:false,particleScale:0.7},
 {tier:3,pixelRatio:1.5,shadows:true,postProcessing:true,particleScale:1}
];
export function fallbackForTier(tier:number): QualityFallback { return QUALITY_FALLBACKS[Math.max(0,Math.min(3,Math.floor(tier)))]; }