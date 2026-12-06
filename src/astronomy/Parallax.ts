/** Distance in parsecs from annual parallax in arcseconds. */
export function distanceParsecs(parallaxArcseconds:number):number{
 if(!(parallaxArcseconds>0)||!Number.isFinite(parallaxArcseconds))throw new RangeError("Parallax must be positive and finite.");
 return 1/parallaxArcseconds;
}
/** Small-angle parallax in radians from distance in AU. */
export function parallaxRadians(distanceAU:number):number{
 if(!(distanceAU>0))throw new RangeError("Distance must be positive.");
 return 1/distanceAU;
}
