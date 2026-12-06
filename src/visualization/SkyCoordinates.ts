import * as THREE from "three";
/** Map right ascension (hours) and declination (degrees) to a unit celestial sphere. */
export function equatorialToVector(raHours:number,decDegrees:number):THREE.Vector3 {
 if(raHours<0||raHours>=24||decDegrees< -90||decDegrees>90) throw new RangeError("RA must be [0,24) hours and declination [-90,90] degrees.");
 const ra=raHours*Math.PI/12,dec=decDegrees*Math.PI/180;
 return new THREE.Vector3(Math.cos(dec)*Math.cos(ra),Math.sin(dec),Math.cos(dec)*Math.sin(ra));
}
export function vectorToEquatorial(v:THREE.Vector3):{raHours:number;decDegrees:number}{
 if(v.lengthSq()===0) throw new RangeError("Cannot convert zero vector.");
 const n=v.clone().normalize(),dec=Math.asin(THREE.MathUtils.clamp(n.y,-1,1));
 let ra=Math.atan2(n.z,n.x);if(ra<0)ra+=2*Math.PI;
 return {raHours:ra*12/Math.PI,decDegrees:dec*180/Math.PI};
}
