import * as THREE from "three";
export function createDeepSpaceBackground(color:THREE.ColorRepresentation=0x02030b):THREE.Color{return new THREE.Color(color);}
export function configureSpaceFog(scene:THREE.Scene,enabled:boolean,color:THREE.ColorRepresentation=0x02030b,near=1000,far=10000):void{scene.fog=enabled?new THREE.Fog(color,Math.max(0,near),Math.max(near+1,far)):null;}