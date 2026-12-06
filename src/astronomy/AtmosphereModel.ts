/** Lightweight exponential atmosphere model for educational visualization. */
export interface AtmosphereParameters { surfaceDensity:number; scaleHeight:number; altitude:number; }
export function densityAtAltitude(p:AtmosphereParameters):number {
 if(!(p.surfaceDensity>=0)||!(p.scaleHeight>0)||p.altitude<0) throw new RangeError("Invalid atmosphere parameters.");
 return p.surfaceDensity*Math.exp(-p.altitude/p.scaleHeight);
}
export function pressureRatioAtAltitude(scaleHeight:number,altitude:number):number {
 if(!(scaleHeight>0)||altitude<0) throw new RangeError("Scale height must be positive and altitude nonnegative.");
 return Math.exp(-altitude/scaleHeight);
}
