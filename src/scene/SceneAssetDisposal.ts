import * as THREE from "three";
/** Dispose geometry, materials and textures reachable from a scene subtree. */
export function disposeSceneAssets(root:THREE.Object3D):void{
 root.traverse(o=>{const m=o as THREE.Mesh;if(m.geometry)m.geometry.dispose();const mats=Array.isArray(m.material)?m.material:m.material?[m.material]:[];
 for(const mat of mats){for(const value of Object.values(mat)){if(value instanceof THREE.Texture)value.dispose();}mat.dispose();}});
}
