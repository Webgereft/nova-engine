/** Non-relativistic Doppler shift approximation for speeds small relative to c. */
export function dopplerShiftWavelength(restWavelength:number,radialVelocityMps:number,speedOfLight=299792458):number{
 if(!(restWavelength>0)||Math.abs(radialVelocityMps)>=.01*speedOfLight)throw new RangeError("Require positive wavelength and radial speed below 1% of c.");
 return restWavelength*(1+radialVelocityMps/speedOfLight);
}
export function redshiftFromRadialVelocity(v:number,c=299792458):number{
 if(Math.abs(v)>=.01*c)throw new RangeError("Use a relativistic model for speeds >= 1% of c.");
 return v/c;
}
