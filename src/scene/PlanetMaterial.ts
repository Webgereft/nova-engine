import * as THREE from "three";
export interface PlanetMaterialOptions{texture?:THREE.Texture;roughness?:number;metalness?:number;emissive?:THREE.ColorRepresentation;emissiveIntensity?:number;}
export function createPlanetMaterial(o:PlanetMaterialOptions={}):THREE.MeshStandardMaterial{
 return new THREE.MeshStandardMaterial({map:o.texture,roughness:Math.max(0,Math.min(1,o.roughness??.92)),metalness:Math.max(0,Math.min(1,o.metalness??0)),emissive:o.emissive??0x000000,emissiveIntensity:Math.max(0,o.emissiveIntensity??0)});
}
