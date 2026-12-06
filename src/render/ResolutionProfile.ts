export interface ResolutionProfile{width:number;height:number;pixelRatio:number;renderWidth:number;renderHeight:number;is4K:boolean;}
/** Compute physical render dimensions; cap DPR to avoid runaway GPU memory use. */
export function resolutionProfile(width:number,height:number,devicePixelRatio=1,maxPixelRatio=2):ResolutionProfile{
 if(!(width>0)||!(height>0)||!(devicePixelRatio>0)||!(maxPixelRatio>0))throw new RangeError("Viewport and pixel ratios must be positive.");
 const pixelRatio=Math.min(devicePixelRatio,maxPixelRatio),renderWidth=Math.round(width*pixelRatio),renderHeight=Math.round(height*pixelRatio);
 return{width,height,pixelRatio,renderWidth,renderHeight,is4K:renderWidth>=3840&&renderHeight>=2160};
}
