import * as THREE from "three";
/** Procedural spiral galaxy particle cloud. Coordinates are illustrative, not a catalog map. */
export function createGalaxyField(count=24000,arms=4,radius=120,seed=17):THREE.Points{
 if(count<1||arms<1||radius<=0)throw new RangeError("Invalid galaxy parameters.");
 let state=seed>>>0;const rand=()=>{state=(1664525*state+1013904223)>>>0;return state/4294967296;};
 const p=new Float32Array(count*3),c=new Float32Array(count*3);
 for(let i=0;i<count;i++){const r=Math.pow(rand(),.62)*radius,arm=Math.floor(rand()*arms),angle=r*.075+arm*Math.PI*2/arms+(rand()-.5)*.48;
 p[i*3]=Math.cos(angle)*r;p[i*3+1]=(rand()-.5)*radius*.07*Math.exp(-r/radius);p[i*3+2]=Math.sin(angle)*r;
 const t=rand();c[i*3]=.55+.45*t;c[i*3+1]=.58+.32*t;c[i*3+2]=.82+.18*(1-t);}
 const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.BufferAttribute(p,3));g.setAttribute("color",new THREE.BufferAttribute(c,3));
 return new THREE.Points(g,new THREE.PointsMaterial({size:.65,vertexColors:true,transparent:true,opacity:.9,depthWrite:false,sizeAttenuation:true}));
}
