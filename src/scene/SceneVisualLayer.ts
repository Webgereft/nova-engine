import * as THREE from "three";
import { createGalaxyGeometry } from "./ProceduralGalaxy";
import { createStarfieldGeometry } from "./ProceduralStarfield";
import { DEFAULT_STARFIELD } from "./StarfieldConfig";
import type { GalaxyConfig } from "./GalaxyConfig";
import { createNebulaGeometry } from "./NebulaParticleGeometry";
import { createNebulaMaterial } from "./NebulaMaterial";
import type { NebulaConfig } from "./NebulaConfig";

export interface SceneVisualLayer { group:THREE.Group; update:(deltaSeconds:number)=>void; dispose:()=>void; }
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
  galaxy.rotation.x=-.12;
  galaxy.rotation.z=.18;
  galaxy.position.set(0,-10,-34);
  group.add(galaxy);

  // Nearby deep-space galaxies: independent 3D systems at different positions,
  // inclinations, sizes and star densities so the scene is not a single-galaxy backdrop.
  const galaxySystems: Array<{ name: string; config: GalaxyConfig; position: THREE.Vector3; tilt: THREE.Vector3; opacity: number }> = [
    { name: "NOVA_GALAXY_ANDROMEDA", config: { starCount: 9500, arms: 2, radius: 34, thickness: 4.8, rotation: .34, seed: 812 }, position: new THREE.Vector3(62, 16, -58), tilt: new THREE.Vector3(.58, .2, -.34), opacity: .8 },
    { name: "NOVA_GALAXY_TRIANGULUM", config: { starCount: 6200, arms: 3, radius: 25, thickness: 3.2, rotation: .5, seed: 173 }, position: new THREE.Vector3(-68, -12, -42), tilt: new THREE.Vector3(-.72, .6, .18), opacity: .72 },
    { name: "NOVA_GALAXY_SPIRAL_CLUSTER_A", config: { starCount: 5200, arms: 4, radius: 21, thickness: 2.8, rotation: .46, seed: 394 }, position: new THREE.Vector3(42, -30, 48), tilt: new THREE.Vector3(.3, -.8, .52), opacity: .68 },
    { name: "NOVA_GALAXY_ELLIPTICAL_CLUSTER_B", config: { starCount: 4800, arms: 1, radius: 18, thickness: 7.5, rotation: .08, seed: 624 }, position: new THREE.Vector3(-38, 35, 72), tilt: new THREE.Vector3(1.05, .35, -.15), opacity: .62 },
    { name: "NOVA_GALAXY_DISTANT_SPIRAL_C", config: { starCount: 7600, arms: 3, radius: 29, thickness: 3.6, rotation: .42, seed: 955 }, position: new THREE.Vector3(88, 8, 24), tilt: new THREE.Vector3(-.44, .7, .82), opacity: .7 }
  ];
  const galaxySystemsResources: Array<{ geometry: THREE.BufferGeometry; material: THREE.PointsMaterial; points: THREE.Points; baseRotation: THREE.Euler }> = [];
  for (const system of galaxySystems) {
    const geometry = createGalaxyGeometry(system.config);
    const material = new THREE.PointsMaterial({
      vertexColors: true, size: .72, sizeAttenuation: true, transparent: true,
      opacity: system.opacity, blending: THREE.AdditiveBlending, depthWrite: false
    });
    const points = new THREE.Points(geometry, material);
    points.name = system.name;
    points.position.copy(system.position);
    points.rotation.set(system.tilt.x, system.tilt.y, system.tilt.z);
    group.add(points);
    galaxySystemsResources.push({ geometry, material, points, baseRotation: points.rotation.clone() });
  }
  // Three-dimensional nebula clouds are layered in depth and tinted by region.
  const nebulaRegions: Array<{ name: string; config: NebulaConfig; position: THREE.Vector3; tint: THREE.Color }> = [
    { name: "NOVA_NEBULA_ORION", config: { particleCount: 7600, extent: 24, opacity: .14, scale: 1, seed: 33 }, position: new THREE.Vector3(-26, 12, -48), tint: new THREE.Color(0xff6a9a) },
    { name: "NOVA_NEBULA_EAGLE", config: { particleCount: 6800, extent: 30, opacity: .12, scale: 1, seed: 71 }, position: new THREE.Vector3(35, -18, -62), tint: new THREE.Color(0x5d9dff) },
    { name: "NOVA_NEBULA_CARINA", config: { particleCount: 8400, extent: 28, opacity: .13, scale: 1, seed: 109 }, position: new THREE.Vector3(8, 28, 54), tint: new THREE.Color(0xffa45d) },
    { name: "NOVA_NEBULA_DEEP_FIELD", config: { particleCount: 5200, extent: 36, opacity: .1, scale: 1, seed: 147 }, position: new THREE.Vector3(-52, -24, 35), tint: new THREE.Color(0x9875ff) }
  ];
  const nebulaResources: Array<{ geometry: THREE.BufferGeometry; material: THREE.PointsMaterial; points: THREE.Points; basePosition: THREE.Vector3; phase: number }> = [];
  for (const region of nebulaRegions) {
    const geometry = createNebulaGeometry(region.config);
    const material = createNebulaMaterial({ opacity: region.config.opacity, size: .9 });
    material.color.copy(region.tint);
    const cloud = new THREE.Points(geometry, material);
    cloud.name = region.name;
    cloud.position.copy(region.position);
    cloud.rotation.set(.22, region.config.seed * .01, -.16);
    group.add(cloud);
    nebulaResources.push({ geometry, material, points: cloud, basePosition: cloud.position.clone(), phase: region.config.seed });
  }
  let elapsed = 0;
  return {
    group,
    update: (deltaSeconds) => {
      if (!Number.isFinite(deltaSeconds) || deltaSeconds <= 0) return;
      elapsed += Math.min(deltaSeconds, .1);
      galaxy.rotation.y += deltaSeconds * .0012;
      for (let i = 0; i < galaxySystemsResources.length; i++) {
        const item = galaxySystemsResources[i];
        item.points.rotation.y = item.baseRotation.y + elapsed * (.0015 + i * .00025);
        item.points.rotation.z = item.baseRotation.z + Math.sin(elapsed * .018 + i) * .006;
      }
      for (const item of nebulaResources) {
        const t = elapsed * .025 + item.phase;
        item.points.position.x = item.basePosition.x + Math.sin(t) * .7;
        item.points.position.y = item.basePosition.y + Math.cos(t * .7) * .45;
        item.points.rotation.y += deltaSeconds * .0007;
      }
      stars.rotation.y += deltaSeconds * .00008;
    },
    dispose: () => {
      starsGeometry.dispose(); galaxyGeometry.dispose(); stars.material.dispose(); galaxyMaterial.dispose();
      for (const item of galaxySystemsResources) { item.geometry.dispose(); item.material.dispose(); }
      for (const item of nebulaResources) { item.geometry.dispose(); item.material.dispose(); }
    }
  };
}