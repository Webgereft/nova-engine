import * as THREE from "three";
/** Create a closed elliptic orbit polyline in the XZ plane. */
export function createOrbitTrail(a:number,e:number,segments=256,color=0x526b9a):THREE.LineLoop {
 if(!(a>0)||e<0||e>=1||segments<16)throw new RangeError("Require a>0, 0<=e<1 and at least 16 segments.");
 const points:THREE.Vector3[]=[];
 for(let i=0;i<segments;i++){const t=2*Math.PI*i/segments,r=a*(1-e*e)/(1+e*Math.cos(t));points.push(new THREE.Vector3(r*Math.cos(t),0,r*Math.sin(t)));}
 return new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(points),new THREE.LineBasicMaterial({color,transparent:true,opacity:.65}));
}
