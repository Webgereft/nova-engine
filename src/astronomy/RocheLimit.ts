/** Fluid-body Roche limit estimate; densities must use the same units. */
export function fluidRocheLimit(primaryRadius:number,primaryDensity:number,satelliteDensity:number):number {
 if(!(primaryRadius>0)||!(primaryDensity>0)||!(satelliteDensity>0)) throw new RangeError("Radius and densities must be positive.");
 return 2.44*primaryRadius*Math.cbrt(primaryDensity/satelliteDensity);
}
/** Rigid-body approximation, useful as a rough educational estimate. */
export function rigidRocheLimit(primaryRadius:number,primaryDensity:number,satelliteDensity:number):number {
 if(!(primaryRadius>0)||!(primaryDensity>0)||!(satelliteDensity>0)) throw new RangeError("Radius and densities must be positive.");
 return 1.26*primaryRadius*Math.cbrt(primaryDensity/satelliteDensity);
}
