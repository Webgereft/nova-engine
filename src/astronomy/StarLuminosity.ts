/** Stefan-Boltzmann luminosity relative to the Sun; radius and temperature ratios. */
export function luminositySolar(radiusInSolar:number,temperatureKelvin:number,solarTemperature=5772):number {
 if(!(radiusInSolar>0)||!(temperatureKelvin>0)||!(solarTemperature>0)) throw new RangeError("Radius and temperatures must be positive.");
 return radiusInSolar**2*(temperatureKelvin/solarTemperature)**4;
}
/** Inverse-square flux ratio relative to a reference distance. */
export function fluxRatio(luminosityRatio:number,distanceRatio:number):number {
 if(!(luminosityRatio>=0)||!(distanceRatio>0)) throw new RangeError("Luminosity must be nonnegative and distance positive.");
 return luminosityRatio/distanceRatio**2;
}
