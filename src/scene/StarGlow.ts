import * as THREE from "three";
/** Layered additive sprite glow for a bright star; keep bloom optional for low-end devices. */
export function createStarGlow(color:number=0xffdca0,size=8):THREE.Group{
 if(size<=0)throw new RangeError("Glow size must be positive.");
 const g=new THREE.Group();for(let i=0;i<3;i++){const m=new THREE.SpriteMaterial({color,transparent:true,opacity:.12/(i+1),blending:THREE.AdditiveBlending,depthWrite:false});const s=new THREE.Sprite(m);s.scale.setScalar(size*(1+i*.7));g.add(s);}return g;
}
