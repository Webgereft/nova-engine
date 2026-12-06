import * as THREE from "three";
/** Reusable cinematic space lighting; caller adds lights to scene and tunes intensity. */
export function createSpaceLightingRig():THREE.Group{
 const g=new THREE.Group();const sun=new THREE.PointLight(0xfff0d2,1800,0,2);sun.name="SUN_KEY_LIGHT";sun.position.set(0,0,0);g.add(sun);
 const fill=new THREE.HemisphereLight(0x9bbdff,0x080820,.18);fill.name="SPACE_FILL_LIGHT";g.add(fill);
 const rim=new THREE.DirectionalLight(0x729bff,.35);rim.position.set(-80,40,60);rim.name="PLANET_RIM_LIGHT";g.add(rim);return g;
}
