/** Escape speed from a spherical body; G, mass and radius units must be consistent. */
export function escapeVelocity(gravConstant:number,mass:number,radius:number):number{
 if(!(gravConstant>0)||!(mass>0)||!(radius>0))throw new RangeError("G, mass and radius must be positive.");
 return Math.sqrt(2*gravConstant*mass/radius);
}
