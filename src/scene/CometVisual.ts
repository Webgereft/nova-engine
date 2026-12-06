import * as THREE from "three";
/** Comet nucleus and stylized directional tail; orientation is caller-controlled. */
export function createCometVisual(radius=.35,tailLength=12):THREE.Group{
 if(radius<=0||tailLength<=0)throw new RangeError("Comet dimensions must be positive.");
 const g=new THREE.Group(),nucleus=new THREE.Mesh(new THREE.IcosahedronGeometry(radius,2),new THREE.MeshStandardMaterial({color:0xaaa9a1,roughness:1}));g.add(nucleus);
 const tail=new THREE.Mesh(new THREE.ConeGeometry(radius*1.8,tailLength,16,1,true),new THREE.MeshBasicMaterial({color:0x8ccfff,transparent:true,opacity:.16,side:THREE.DoubleSide,depthWrite:false}));tail.rotation.x=Math.PI/2;tail.position.z=-tailLength*.5;g.add(tail);return g;
}
