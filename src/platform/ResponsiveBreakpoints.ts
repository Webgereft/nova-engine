export type ViewportClass="mobile"|"tablet"|"desktop"|"wide";
export function classifyViewport(width:number):ViewportClass{
 if(!Number.isFinite(width)||width<0)throw new RangeError("Width must be nonnegative.");
 if(width<640)return"mobile";if(width<1024)return"tablet";if(width<1440)return"desktop";return"wide";
}
export function clampRenderScale(devicePixelRatio:number,maxScale=1.5):number{
 if(!(devicePixelRatio>0)||!(maxScale>0))throw new RangeError("Scales must be positive.");
 return Math.min(devicePixelRatio,maxScale);
}
