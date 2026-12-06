import * as THREE from "three";
/** Create a deterministic procedural surface texture; artistic, not scientific imagery. */
export function createPlanetTexture(seed=1,size=1024,baseColor=0x3268a8):THREE.CanvasTexture{
 if(size<64||size>4096)throw new RangeError("Texture size must be 64–4096.");
 const canvas=document.createElement("canvas");canvas.width=canvas.height=size;const ctx=canvas.getContext("2d");if(!ctx)throw new Error("2D canvas unavailable.");
 const color=new THREE.Color(baseColor),image=ctx.createImageData(size,size);let state=seed>>>0;
 const rand=()=>{state=(state*1664525+1013904223)>>>0;return state/4294967296;};
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){const i=(y*size+x)*4,n=(rand()-.5)*.24,v=Math.max(0,Math.min(1,.72+n));image.data[i]=color.r*255*v;image.data[i+1]=color.g*255*v;image.data[i+2]=color.b*255*v;image.data[i+3]=255;}
 ctx.putImageData(image,0,0);const t=new THREE.CanvasTexture(canvas);t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;return t;
}
