import * as THREE from "three";
/** Lightweight instanced asteroid belt for visualization, with randomized circular placement. */
export function createAsteroidBelt(innerRadius:number,outerRadius:number,count=12000,seed=9):THREE.InstancedMesh{
 if(innerRadius<=0||outerRadius<=innerRadius||count<1)throw new RangeError("Invalid belt bounds.");
 const geometry=new THREE.IcosahedronGeometry(.08,0),material=new THREE.MeshStandardMaterial({color:0x8c867e,roughness:1});
 const mesh=new THREE.InstancedMesh(geometry,material,count),dummy=new THREE.Object3D();let state=seed>>>0;
 const rand=()=>{state=(state*1664525+1013904223)>>>0;return state/4294967296;};
 for(let i=0;i<count;i++){const a=rand()*Math.PI*2,r=innerRadius+rand()*(outerRadius-innerRadius);dummy.position.set(Math.cos(a)*r,(rand()-.5)*.5,Math.sin(a)*r);const scale=.25+rand()*1.8;dummy.scale.setScalar(scale);dummy.rotation.set(rand()*6,rand()*6,rand()*6);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);}
 mesh.instanceMatrix.needsUpdate=true;return mesh;
}
