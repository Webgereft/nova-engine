/** Keplerian period from semi-major axis and gravitational parameter. */
export function orbitalPeriod(semiMajorAxis:number,mu:number):number {
 if(!(semiMajorAxis>0)||!(mu>0)||!Number.isFinite(semiMajorAxis)||!Number.isFinite(mu)) throw new RangeError("a and mu must be positive finite values.");
 return 2*Math.PI*Math.sqrt(semiMajorAxis**3/mu);
}
export function meanMotion(semiMajorAxis:number,mu:number):number {
 if(!(semiMajorAxis>0)||!(mu>0)) throw new RangeError("a and mu must be positive.");
 return Math.sqrt(mu/semiMajorAxis**3);
}
