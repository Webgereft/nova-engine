import * as THREE from "three";
/** Simple projected-disc overlap check; does not model atmosphere or light bending. */
export function projectedOccultation(observer:THREE.Vector3,foreground:THREE.Vector3,background:THREE.Vector3,foregroundRadius:number,backgroundRadius:number):boolean {
 if(foregroundRadius<0||backgroundRadius<0) throw new RangeError("Radii cannot be negative.");
 const f=foreground.clone().sub(observer), b=background.clone().sub(observer);
 if(f.length()===0||b.length()===0||f.length()>=b.length()) return false;
 const angle=f.angleTo(b);
 const apparentF=Math.asin(Math.min(1,foregroundRadius/f.length()));
 const apparentB=Math.asin(Math.min(1,backgroundRadius/b.length()));
 return angle<apparentF+apparentB;
}
