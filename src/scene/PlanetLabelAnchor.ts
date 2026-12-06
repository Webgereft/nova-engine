import * as THREE from "three";
/** Compute a stable screen-label anchor just above the visible sphere. */
export function planetLabelAnchor(position:THREE.Vector3,radius:number,cameraDirection:THREE.Vector3):THREE.Vector3{
 if(radius<=0)throw new RangeError("Radius must be positive.");const up=cameraDirection.clone().normalize();return position.clone().add(up.multiplyScalar(radius*1.15));
}
