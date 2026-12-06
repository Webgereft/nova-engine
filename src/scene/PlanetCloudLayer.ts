import * as THREE from "three";
/** Transparent cloud shell; provide a cloud texture for visual detail. */
export function createPlanetCloudLayer(radius:number,texture:THREE.Texture,opacity=.35):THREE.Mesh{
 if(radius<=0)throw new RangeError("Radius must be positive.");
 const m=new THREE.MeshStandardMaterial({map:texture,transparent:true,opacity:Math.max(0,Math.min(1,opacity)),depthWrite:false,roughness:1});
 const mesh=new THREE.Mesh(new THREE.SphereGeometry(radius*1.012,64,48),m);mesh.name="PLANET_CLOUD_LAYER";return mesh;
}
