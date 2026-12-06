import * as THREE from "three";
export interface CameraFrame { position:THREE.Vector3; target:THREE.Vector3; fov:number; }
export const DEFAULT_SOLAR_SYSTEM_FRAME:CameraFrame={position:new THREE.Vector3(0,48,88),target:new THREE.Vector3(0,0,0),fov:48};
export function applyCameraFrame(camera:THREE.PerspectiveCamera,controls:{target:THREE.Vector3;update:()=>void},frame:CameraFrame):void{camera.position.copy(frame.position);camera.fov=frame.fov;camera.updateProjectionMatrix();controls.target.copy(frame.target);controls.update();}
export function frameDistance(camera:THREE.PerspectiveCamera,object:THREE.Object3D):number{return camera.position.distanceTo(object.getWorldPosition(new THREE.Vector3()));}