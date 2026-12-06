/** Apparent angular diameter in radians, for object radius and observer distance in matching units. */
export function angularDiameter(radius:number,distance:number):number {
 if(!(radius>0)||!(distance>radius)||!Number.isFinite(radius)||!Number.isFinite(distance)) throw new RangeError("Require 0 < radius < distance.");
 return 2*Math.asin(radius/distance);
}
export function radiansToDegrees(radians:number):number { return radians*180/Math.PI; }
export function degreesToRadians(degrees:number):number { return degrees*Math.PI/180; }
