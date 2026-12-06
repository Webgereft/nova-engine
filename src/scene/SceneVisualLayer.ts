import * as THREE from "three";
import { createGalaxyGeometry } from "./ProceduralGalaxy";
import { createStarfieldGeometry } from "./ProceduralStarfield";
import { DEFAULT_STARFIELD } from "./StarfieldConfig";
import type { GalaxyConfig } from "./GalaxyConfig";

export interface SceneVisualLayer { group:THREE.Group; dispose:()=>void; }
const GALAXY_CONFIG:GalaxyConfig={starCount:18000,arms:4,radius:190,thickness:18,rotation:.42,seed:271};

export function createSceneVisualLayer():SceneVisualLayer {
  const group=new THREE.Group();
  group.name="NOVA_BACKGROUND_VISUALS";
  const starsGeometry=createStarfieldGeometry({...DEFAULT_STARFIELD,count:2800,radius:420,seed:271});
  const stars=new THREE.Points(starsGeometry,new THREE.PointsMaterial({color:0xc9dcff,size:1.05,sizeAttenuation:true,transparent:true,opacity:.92,depthWrite:false}));
  stars.name="NOVA_DEEP_STARFIELD";
  group.add(stars);
  const galaxyGeometry=createGalaxyGeometry(GALAXY_CONFIG);
  const galaxyMaterial=new THREE.PointsMaterial({vertexColors:true,size:.95,sizeAttenuation:true,transparent:true,opacity:.52,blending:THREE.AdditiveBlending,depthWrite:false});
  const galaxy=new THREE.Points(galaxyGeometry,galaxyMaterial);
  galaxy.name="NOVA_PROCEDURAL_GALAXY";
  galaxy.rotation.x=-.12;\n  galaxy.rotation.z=.18;
  galaxy.position.set(0,-10,-34);
  group.add(galaxy);
  return {group,dispose:()=>{starsGeometry.dispose();galaxyGeometry.dispose();stars.material.dispose();galaxyMaterial.dispose();}};
}