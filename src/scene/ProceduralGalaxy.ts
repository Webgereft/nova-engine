import * as THREE from "three";
import type { GalaxyConfig } from "./GalaxyConfig";
function seeded(seed:number){let s=seed|0;return()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^(s>>>15),1|s);t^=t+Math.imul(t^(t>>>7),61|t);return((t^(t>>>14))>>>0)/4294967296;};}
export function createGalaxyGeometry(c:GalaxyConfig):THREE.BufferGeometry {
 const count=Math.max(0,Math.floor(c.starCount)),rand=seeded(c.seed),pos=new Float32Array(count*3),colors=new Float32Array(count*3);
 for(let i=0;i<count;i++){const arm=i%c.arms,r=Math.sqrt(rand())*c.radius,angle=arm*2*Math.PI/c.arms+r*c.rotation+(rand()-.5)*.24,y=(rand()-.5)*c.thickness*Math.exp(-r/Math.max(1,c.radius*.4));pos[i*3]=Math.cos(angle)*r;pos[i*3+1]=y;pos[i*3+2]=Math.sin(angle)*r;const warm=.65+rand()*.35;colors[i*3]=warm;colors[i*3+1]=warm*(.75+rand()*.25);colors[i*3+2]=.8+rand()*.2;}
 const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.BufferAttribute(pos,3));g.setAttribute("color",new THREE.BufferAttribute(colors,3));return g;
}