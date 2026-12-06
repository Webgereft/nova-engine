import * as THREE from "three";
export interface CameraBookmark {position:[number,number,number];target:[number,number,number];zoom:number;}
export function captureCamera(camera:THREE.Camera,target:THREE.Vector3):CameraBookmark{
 return{position:[camera.position.x,camera.position.y,camera.position.z],target:[target.x,target.y,target.z],zoom:(camera as THREE.PerspectiveCamera).zoom??1};
}
export function restoreCamera(camera:THREE.Camera,target:THREE.Vector3,bookmark:CameraBookmark):void{
 camera.position.set(...bookmark.position);target.set(...bookmark.target);
 if("zoom" in camera&&(camera as THREE.PerspectiveCamera).zoom!==bookmark.zoom){(camera as THREE.PerspectiveCamera).zoom=bookmark.zoom;(camera as THREE.PerspectiveCamera).updateProjectionMatrix();}
 camera.lookAt(target);
}
