import * as THREE from "three";
export function disposeObject3D(root:THREE.Object3D):void {root.traverse(o=>{const mesh=o as THREE.Mesh;if(mesh.geometry)mesh.geometry.dispose();const m=mesh.material;if(Array.isArray(m))m.forEach(x=>x.dispose());else if(m)m.dispose();});}
export function removeAndDispose(parent:THREE.Object3D,child:THREE.Object3D):void{parent.remove(child);disposeObject3D(child);}