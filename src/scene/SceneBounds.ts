import * as THREE from "three";
/** Compute bounds for a scene subtree; empty groups return a zero-sized box at origin. */
export function sceneBounds(root:THREE.Object3D):THREE.Box3{
 const box=new THREE.Box3();box.setFromObject(root);if(box.isEmpty())return new THREE.Box3(new THREE.Vector3(),new THREE.Vector3());return box;
}
export function sceneBoundingSphere(root:THREE.Object3D):THREE.Sphere{const s=new THREE.Sphere();sceneBounds(root).getBoundingSphere(s);return s;}
