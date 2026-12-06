import * as THREE from "three";
/** Create an orbit ellipse line in the XZ plane. */
export function createOrbitLine(a:number,b=a,segments=256,color=0x526783):THREE.Line{
 if(a<=0||b<=0||segments<8)throw new RangeError("Orbit radii must be positive and segments >= 8.");
 const points:THREE.Vector3[]=[];for(let i=0;i<=segments;i++){const t=i/segments*Math.PI*2;points.push(new THREE.Vector3(a*Math.cos(t),0,b*Math.sin(t)));}
 const g=new THREE.BufferGeometry().setFromPoints(points);return new THREE.Line(g,new THREE.LineBasicMaterial({color,transparent:true,opacity:.48}));
}
