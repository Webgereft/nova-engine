export type OutputColorSpace="srgb"|"display-p3";
export interface ColorPipelineSettings{outputColorSpace:OutputColorSpace;toneMapping:"none"|"linear"|"aces";exposure:number;}
/** Standardized renderer output configuration; caller applies it to Three.js renderer. */
export const DEFAULT_COLOR_PIPELINE:Readonly<ColorPipelineSettings>={outputColorSpace:"srgb",toneMapping:"aces",exposure:1};
export function validateColorPipeline(s:ColorPipelineSettings):ColorPipelineSettings{if(!(s.exposure>0)||!Number.isFinite(s.exposure))throw new RangeError("Exposure must be positive.");return{...s};}
