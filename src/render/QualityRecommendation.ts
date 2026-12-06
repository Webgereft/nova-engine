import { RENDER_QUALITY } from "./RenderQuality";
import type { RenderQualityLevel } from "./RenderQuality";
export function recommendRenderQuality(gpuMemoryGB:number,frameMs:number,viewportWidth:number):RenderQualityLevel{
 if(gpuMemoryGB>=8&&frameMs<20&&viewportWidth>=3840)return"4k-cinematic";
 if(gpuMemoryGB>=4&&frameMs<25)return"ultra";
 if(frameMs>33||gpuMemoryGB<2)return"performance";
 return"balanced";
}
/** Recommendation only; don't infer exact GPU memory where browser APIs do not expose it. */
export function safeQualityFallback(frameMs:number):RenderQualityLevel{return frameMs>33?"performance":frameMs>22?"balanced":"ultra";}
