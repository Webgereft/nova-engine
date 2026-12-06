import * as THREE from "three";
/** Soft translucent procedural nebula made from layered sprites; artistic representation. */
export function createNebulaCloud(position:THREE.Vector3,color:number=0x6d55ff,size=35,layers=24):THREE.Group{
 if(size<=0||layers<1)throw new RangeError("Size and layer count must be positive.");
 const group=new THREE.Group(),material=new THREE.SpriteMaterial({color,transparent:true,opacity:.035,depthWrite:false,blending:THREE.AdditiveBlending});
 for(let i=0;i<layers;i++){const s=new THREE.Sprite(material.clone());s.position.set((Math.random()-.5)*size*.75,(Math.random()-.5)*size*.45,(Math.random()-.5)*size*.3);const scale=size*(.35+Math.random()*.8);s.scale.set(scale,scale*.65,1);group.add(s);}
 group.position.copy(position);return group;
}
