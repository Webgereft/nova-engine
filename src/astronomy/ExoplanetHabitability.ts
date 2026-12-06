/** Simplified stellar-flux habitable-zone estimate. Educational only; not a habitability verdict. */
export function fluxAtPlanet(luminositySolar:number,distanceAU:number):number{
 if(!(luminositySolar>0)||!(distanceAU>0))throw new RangeError("Luminosity and distance must be positive.");
 return luminositySolar/(distanceAU*distanceAU);
}
export function equilibriumTemperatureK(luminositySolar:number,distanceAU:number,albedo=.3):number{
 if(!(luminositySolar>0)||!(distanceAU>0)||albedo<0||albedo>=1)throw new RangeError("Invalid luminosity, distance or albedo.");
 return 278.5*Math.pow(luminositySolar,.25)/Math.sqrt(distanceAU)*Math.pow((1-albedo)/.7,.25);
}
