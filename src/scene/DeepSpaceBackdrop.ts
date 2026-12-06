import * as THREE from "three";
import{createGalaxyField}from"./GalaxyField";
import{createNebulaCloud}from"./NebulaCloud";
/** Assemble decorative deep-space layers; add returned group to the scene manually. */
export function createDeepSpaceBackdrop(seed=42):THREE.Group{
 const g=new THREE.Group();g.name="NOVA_DEEP_SPACE_BACKDROP";
 const galaxy=createGalaxyField(22000,4,125,seed);galaxy.rotation.x=.22;g.add(galaxy);
 g.add(createNebulaCloud(new THREE.Vector3(-65,18,-90),0x6b48ff,42,22));
 g.add(createNebulaCloud(new THREE.Vector3(72,-24,-110),0x2589d8,34,18));
 return g;
}
