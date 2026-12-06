/** Solve Kepler's equation M = E - e sin(E) for elliptic orbits. */
export function solveKepler(meanAnomaly:number,eccentricity:number,tolerance=1e-12,maxIterations=50):number {
 if(!Number.isFinite(meanAnomaly)||eccentricity<0||eccentricity>=1||!Number.isFinite(eccentricity)) throw new RangeError("Kepler solver requires finite M and 0 <= e < 1.");
 const M=((meanAnomaly+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;
 let E=eccentricity<.8?M:Math.sign(M||1)*Math.PI;
 for(let i=0;i<maxIterations;i++){const f=E-eccentricity*Math.sin(E)-M;const d=f/(1-eccentricity*Math.cos(E));E-=d;if(Math.abs(d)<tolerance)return E;}
 throw new Error("Kepler equation did not converge within iteration limit.");
}
export function eccentricToTrueAnomaly(E:number,e:number):number {
 if(e<0||e>=1) throw new RangeError("Elliptic eccentricity must be in [0,1).");
 return 2*Math.atan2(Math.sqrt(1+e)*Math.sin(E/2),Math.sqrt(1-e)*Math.cos(E/2));
}
