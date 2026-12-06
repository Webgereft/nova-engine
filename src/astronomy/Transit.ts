/** Approximate transit depth (fractional dimming), ignoring limb darkening. */
export function transitDepth(planetRadius:number,starRadius:number):number {
 if(!(planetRadius>=0)||!(starRadius>0)||planetRadius>starRadius) throw new RangeError("Require 0 <= planet radius <= positive star radius.");
 return (planetRadius/starRadius)**2;
}
/** Approximate transit duration for a central circular transit, using consistent length and speed units. */
export function centralTransitDuration(starRadius:number,planetRadius:number,orbitalSpeed:number):number {
 if(!(starRadius>0)||!(planetRadius>=0)||!(orbitalSpeed>0)) throw new RangeError("Invalid radius or speed.");
 return 2*(starRadius+planetRadius)/orbitalSpeed;
}
