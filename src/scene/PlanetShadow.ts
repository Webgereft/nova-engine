import * as THREE from "three";
/** Configure a mesh as a shadow caster/receiver; renderer shadow maps must be enabled separately. */
export function configurePlanetShadow(mesh:THREE.Mesh,cast=true,receive=true):THREE.Mesh{
 mesh.castShadow=cast;mesh.receiveShadow=receive;return mesh;
}
