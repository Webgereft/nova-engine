import * as THREE from "three";
/** Saturn-like ring bands with radial color variation. */
export function createPlanetRingSystem(inner:number,outer:number,segments=192):THREE.Mesh{
 if(inner<=0||outer<=inner)throw new RangeError("Ring bounds must be ordered.");
 const g=new THREE.RingGeometry(inner,outer,segments),p=g.attributes.position,colors:number[]=[];
 for(let i=0;i<p.count;i++){const r=Math.hypot(p.getX(i),p.getY(i)),band=.55+.35*Math.sin(r*105)+.1*Math.sin(r*250);colors.push(.82*band,.72*band,.58*band);}
 g.setAttribute("color",new THREE.Float32BufferAttribute(colors,3));
 const m=new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,transparent:true,opacity:.88,roughness:.9,depthWrite:false});
 const ring=new THREE.Mesh(g,m);ring.rotation.x=-Math.PI/2.35;return ring;
}
