/** Approximate Hill-sphere radius for a small body orbiting a much larger primary. */
export function hillSphereRadius(semiMajorAxis:number,bodyMass:number,primaryMass:number,eccentricity=0):number {
 if(!(semiMajorAxis>0)||!(bodyMass>0)||!(primaryMass>bodyMass)||eccentricity<0||eccentricity>=1) throw new RangeError("Invalid masses, orbit size, or elliptic eccentricity.");
 return semiMajorAxis*(1-eccentricity)*Math.cbrt(bodyMass/(3*primaryMass));
}
