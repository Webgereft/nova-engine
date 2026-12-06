/** Convert astronomical magnitude to relative visual brightness. */
export function magnitudeBrightness(magnitude:number,referenceMagnitude=0):number {
 if(!Number.isFinite(magnitude)||!Number.isFinite(referenceMagnitude)) throw new RangeError("Magnitudes must be finite.");
 return Math.pow(10,-.4*(magnitude-referenceMagnitude));
}
/** Clamp a brightness score to a render-friendly radius range. */
export function magnitudeToPointSize(magnitude:number,minSize=.7,maxSize=5):number {
 if(!(minSize>0)||maxSize<minSize) throw new RangeError("Invalid point-size range.");
 const normalized=Math.max(0,Math.min(1,(6-magnitude)/9));
 return minSize+(maxSize-minSize)*normalized;
}
