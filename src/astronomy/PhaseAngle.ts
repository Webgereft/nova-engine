import * as THREE from "three";
/** Phase angle at a body: angle between body-to-star and body-to-observer vectors. */
export function phaseAngle(body:THREE.Vector3,star:THREE.Vector3,observer:THREE.Vector3):number {
 const toStar=star.clone().sub(body),toObserver=observer.clone().sub(body);
 if(toStar.lengthSq()===0||toObserver.lengthSq()===0) throw new RangeError("Observer and star must differ from body position.");
 return toStar.angleTo(toObserver);
}
export function illuminatedFraction(phaseRadians:number):number {
 if(phaseRadians<0||phaseRadians>Math.PI) throw new RangeError("Phase angle must be between 0 and pi.");
 return (1+Math.cos(phaseRadians))/2;
}
