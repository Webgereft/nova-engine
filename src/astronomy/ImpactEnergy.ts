/** Classical kinetic impact energy in joules. */
export function impactEnergy(massKg:number,relativeSpeedMps:number):number{
 if(!(massKg>=0)||!(relativeSpeedMps>=0)||!Number.isFinite(massKg)||!Number.isFinite(relativeSpeedMps))throw new RangeError("Mass and speed must be nonnegative and finite.");
 return .5*massKg*relativeSpeedMps**2;
}
export function equivalentTNTMegatons(joules:number):number{
 if(!(joules>=0)||!Number.isFinite(joules))throw new RangeError("Energy must be nonnegative and finite.");
 return joules/4.184e15;
}
