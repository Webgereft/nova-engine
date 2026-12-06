/** Mean density from mass and spherical radius. Units are determined by input units. */
export function meanDensity(mass:number,radius:number):number{
 if(!(mass>0)||!(radius>0))throw new RangeError("Mass and radius must be positive.");
 return mass/(4*Math.PI*radius**3/3);
}
export function surfaceGravity(gravConstant:number,mass:number,radius:number):number{
 if(!(gravConstant>0)||!(mass>0)||!(radius>0))throw new RangeError("G, mass and radius must be positive.");
 return gravConstant*mass/(radius*radius);
}
