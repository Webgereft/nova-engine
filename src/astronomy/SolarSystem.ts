import * as THREE from "three";
import { PHYSICAL_CATALOG } from "./PhysicalCatalog";
import { jplApproximatePosition, jplApproximateSemiMajorAxisAU, JPL_APPROXIMATE_SCENE_SCALE } from "./JPLApproximatePositions";

export interface BodyDefinition {
  name: string; type: string; radius: number; orbitRadius: number;
  orbitPeriod: number; rotationPeriod: number; eccentricity: number; inclination: number; color: number; description: string;
}

const DEFINITIONS: BodyDefinition[] = [
  { name: "Mercury", eccentricity: 0.206, inclination: 0.034, type: "Terrestrial planet", radius: .38, orbitRadius: 8, orbitPeriod: .24, rotationPeriod: 58.6, color: 0x9b938b, description: "The smallest planet, with a heavily cratered rocky surface." },
  { name: "Venus", eccentricity: 0.007, inclination: 0.059, type: "Terrestrial planet", radius: .62, orbitRadius: 11, orbitPeriod: .62, rotationPeriod: -243, color: 0xd7ae76, description: "A dense atmosphere and an intense greenhouse effect define Venus." },
  { name: "Earth", eccentricity: 0.017, inclination: 0, type: "Terrestrial planet", radius: .66, orbitRadius: 15, orbitPeriod: 1, rotationPeriod: 1, color: 0x438de0, description: "Our home world, with liquid water on its surface." },
  { name: "Mars", eccentricity: 0.093, inclination: 0.032, type: "Terrestrial planet", radius: .5, orbitRadius: 19, orbitPeriod: 1.88, rotationPeriod: 1.03, color: 0xc96d4b, description: "A cold desert world with the largest volcano in the Solar System." },
  { name: "Jupiter", eccentricity: 0.049, inclination: 0.023, type: "Gas giant", radius: 1.8, orbitRadius: 27, orbitPeriod: 11.86, rotationPeriod: .41, color: 0xc9a47e, description: "The largest planet, known for its powerful storms." },
  { name: "Saturn", eccentricity: 0.057, inclination: 0.043, type: "Gas giant", radius: 1.5, orbitRadius: 35, orbitPeriod: 29.4, rotationPeriod: .45, color: 0xd8c18d, description: "A gas giant surrounded by a broad system of icy rings." },
  { name: "Uranus", eccentricity: 0.046, inclination: 0.013, type: "Ice giant", radius: 1.05, orbitRadius: 43, orbitPeriod: 84, rotationPeriod: -.72, color: 0x8acfd2, description: "An ice giant that rotates with an extreme axial tilt." },
  { name: "Neptune", eccentricity: 0.01, inclination: 0.03, type: "Ice giant", radius: 1.02, orbitRadius: 51, orbitPeriod: 164.8, rotationPeriod: .67, color: 0x416ed1, description: "A distant, cold world with very fast winds." },
  { name: "Pluto", eccentricity: 0.249, inclination: 0.299, type: "Dwarf planet", radius: .18, orbitRadius: 58, orbitPeriod: 248, rotationPeriod: -.26, color: 0xb9a18b, description: "An icy dwarf planet in the Kuiper Belt, accompanied by Charon and four smaller known moons." },
  { name: "Ceres", eccentricity: 0.076, inclination: 0.184, type: "Dwarf planet", radius: .13, orbitRadius: 23, orbitPeriod: 4.6, rotationPeriod: .38, color: 0x9a958e, description: "The largest object in the asteroid belt and a dwarf planet with bright salt deposits." }
];

export interface MoonDefinition {
  name: string;
  parent: string;
  radius: number;
  orbitRadius: number;
  orbitPeriodDays: number;
  color: number;
  description: string;
}

/** Selected major natural satellites; distances and sizes are visually exaggerated for browser visibility. */
export const MOON_CATALOG: MoonDefinition[] = [
  { name: "Moon", parent: "Earth", radius: .18, orbitRadius: 1.45, orbitPeriodDays: 27.3, color: 0xb9b8b2, description: "Earth's natural satellite, with ancient impact basins and a heavily cratered surface." },
  { name: "Phobos", parent: "Mars", radius: .075, orbitRadius: .78, orbitPeriodDays: .32, color: 0x8e8278, description: "The larger and closer of Mars's two small irregular moons." },
  { name: "Deimos", parent: "Mars", radius: .055, orbitRadius: 1.05, orbitPeriodDays: 1.26, color: 0xa59a8b, description: "A small, distant, irregular moon of Mars." },
  { name: "Io", parent: "Jupiter", radius: .16, orbitRadius: 2.45, orbitPeriodDays: 1.77, color: 0xd8bd62, description: "Jupiter's volcanic moon, shaped by intense tidal heating." },
  { name: "Europa", parent: "Jupiter", radius: .14, orbitRadius: 3.05, orbitPeriodDays: 3.55, color: 0xc9c3ad, description: "An icy moon with a fractured surface and a likely subsurface ocean." },
  { name: "Ganymede", parent: "Jupiter", radius: .22, orbitRadius: 3.8, orbitPeriodDays: 7.15, color: 0x9c9587, description: "The largest moon in the Solar System, with its own magnetic field." },
  { name: "Callisto", parent: "Jupiter", radius: .19, orbitRadius: 4.65, orbitPeriodDays: 16.69, color: 0x77736c, description: "A heavily cratered icy moon orbiting Jupiter." },
  { name: "Mimas", parent: "Saturn", radius: .075, orbitRadius: 1.95, orbitPeriodDays: .94, color: 0xaaa79c, description: "A small icy Saturnian moon marked by a large impact crater." },
  { name: "Enceladus", parent: "Saturn", radius: .095, orbitRadius: 2.35, orbitPeriodDays: 1.37, color: 0xe4e4df, description: "An icy moon that ejects water-rich plumes from its south polar region." },
  { name: "Titan", parent: "Saturn", radius: .21, orbitRadius: 3.1, orbitPeriodDays: 15.95, color: 0xc99454, description: "Saturn's largest moon, with a thick nitrogen-rich atmosphere and surface lakes." },
  { name: "Rhea", parent: "Saturn", radius: .12, orbitRadius: 3.8, orbitPeriodDays: 4.52, color: 0xbab8b1, description: "An icy, cratered moon of Saturn." },
  { name: "Titania", parent: "Uranus", radius: .12, orbitRadius: 1.8, orbitPeriodDays: 8.71, color: 0xaaa8a1, description: "The largest moon of Uranus, with large canyons and impact craters." },
  { name: "Oberon", parent: "Uranus", radius: .11, orbitRadius: 2.35, orbitPeriodDays: 13.46, color: 0x8f8c85, description: "A distant icy moon of Uranus with a cratered surface." },
  { name: "Triton", parent: "Neptune", radius: .16, orbitRadius: 1.9, orbitPeriodDays: 5.88, color: 0xc2bdb2, description: "Neptune's large retrograde moon, with a cold icy surface and nitrogen geysers." },
  { name: "Charon", parent: "Pluto", radius: .13, orbitRadius: 1.0, orbitPeriodDays: 6.39, color: 0xaaa49a, description: "Pluto's largest companion; Pluto and Charon orbit a shared barycenter." }
];

export interface CelestialBody {
  definition: BodyDefinition;
  mesh: THREE.Mesh;
  pivot: THREE.Group;
  clouds?: THREE.Mesh;
  atmosphere?: THREE.Mesh;
}

function hash(x: number, y: number): number {
  const value = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return value - Math.floor(value);
}

function smoothNoise(x: number, y: number): number {
  const ix = Math.floor(x), iy = Math.floor(y);
  const fx = x - ix, fy = y - iy;
  const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
  const a = THREE.MathUtils.lerp(hash(ix, iy), hash(ix + 1, iy), sx);
  const b = THREE.MathUtils.lerp(hash(ix, iy + 1), hash(ix + 1, iy + 1), sx);
  return THREE.MathUtils.lerp(a, b, sy);
}

const REAL_TEXTURES: Record<string, string> = {
  Sun: "2k_sun.jpg",
  Mercury: "2k_mercury.jpg",
  Venus: "2k_venus_surface.jpg",
  Earth: "2k_earth_daymap.jpg",
  Mars: "2k_mars.jpg",
  Jupiter: "2k_jupiter.jpg",
  Saturn: "2k_saturn.jpg",
  Uranus: "2k_uranus.jpg",
  Neptune: "2k_neptune.jpg",
  Pluto: "2k_pluto.jpg",
  Ceres: "2k_ceres.jpg",
  Moon: "2k_moon.jpg",
  Phobos: "2k_phobos.jpg",
  Deimos: "2k_deimos.jpg",
  Io: "2k_io.jpg",
  Europa: "2k_europa.jpg",
  Ganymede: "2k_ganymede.jpg",
  Callisto: "2k_callisto.jpg",
  Mimas: "2k_mimas.jpg",
  Enceladus: "2k_enceladus.jpg",
  Titan: "2k_titan.jpg",
  Rhea: "2k_rhea.jpg",
  Titania: "2k_titania.jpg",
  Oberon: "2k_oberon.jpg",
  Triton: "2k_triton.jpg",
  Charon: "2k_charon.jpg"
};

export interface SolarTextureQuality {
  /** Names with priority for 4K maps, limiting peak VRAM use on large systems. */
  prefer4K: boolean;
  maxAnisotropy: number;
  maxTextureSize: number;
  highResolutionBodies: string[];
}

const DEFAULT_TEXTURE_QUALITY: SolarTextureQuality = {
  prefer4K: true, maxAnisotropy: 16, maxTextureSize: 4096, highResolutionBodies: ["Mercury", "Venus", "Earth", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto", "Ceres"]
};

function loadRealPlanetTexture(name: string, fallback: THREE.Texture, quality: SolarTextureQuality): THREE.Texture {
  const file = REAL_TEXTURES[name];
  // Mobile GPUs have a much smaller texture budget. Keep real maps for the
  // planets, Moon and Charon; use the local procedural fallback for tiny moons.
  const mobile = window.matchMedia("(max-width: 700px)").matches;
  const mobileHeroBodies = ["Mercury", "Venus", "Earth", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto", "Ceres", "Moon", "Charon"];
  if (mobile && !mobileHeroBodies.includes(name)) return fallback;
  if (!file) return fallback;
  // 4K equirectangular maps use roughly 32 MiB each after GPU upload (RGBA8).
  // Prioritize a few hero worlds instead of blindly loading 4K for every body.
  // 8K maps are memory-heavy (about 256 MiB uncompressed each). Reserve them
  // for Earth and the Moon on capable desktop GPUs; use 4K for other hero bodies.
  const use8K = quality.prefer4K && quality.maxTextureSize >= 8192 && ["Mercury", "Venus", "Earth", "Mars", "Moon"].includes(name);
  const use4K = quality.prefer4K && quality.highResolutionBodies.includes(name);
  const candidates = use8K
    ? [file.replace(/^2k_/, "8k_"), file.replace(/^2k_/, "4k_"), file]
    : use4K ? [file.replace(/^2k_/, "4k_"), file] : [file];
  const loader = new THREE.TextureLoader();
  loader.setCrossOrigin("anonymous");
  const hosts = ["cloud.solarsystemscope.com", "www.solarsystemscope.com"];
  const loadCandidate = (index: number, hostIndex = 0): void => {
    if (index >= candidates.length) {
      if (name === "Earth") {
        // NASA Blue Marble Next Generation global January composite (5400×2700).
        // Keep the 8K Solar System Scope map as first choice; use this public
        // scientific global image as a genuine imagery fallback, not generated art.
        loader.load(
          "https://assets.science.nasa.gov/content/dam/science/esd/eo/images/bmng/bmng-base/january/world.200401.3x5400x2700.jpg",
          (texture) => {
            texture.colorSpace = THREE.SRGBColorSpace;
            texture.wrapS = THREE.RepeatWrapping;
            texture.anisotropy = Math.min(quality.maxAnisotropy, 8);
            const mesh = solarTextureTargets.get(name);
            if (mesh) {
              const material = mesh.material as THREE.MeshStandardMaterial;
              const previous = material.map;
              material.map = texture;
              material.needsUpdate = true;
              previous?.dispose();
            } else texture.dispose();
          },
          undefined,
          () => console.warn(`NOVA ENGINE: no Earth imagery source responded; procedural fallback retained.`)
        );
      } else {
        console.warn(`NOVA ENGINE: texture unavailable for ${name} from both image hosts; procedural fallback retained.`);
      }
      return;
    }
    if (hostIndex >= hosts.length) {
      loadCandidate(index + 1, 0);
      return;
    }
    loader.load(
      `https://${hosts[hostIndex]}/textures/download/${candidates[index]}`,
      (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.wrapS = THREE.RepeatWrapping;
        texture.anisotropy = Math.min(quality.maxAnisotropy, 16);
        const mesh = solarTextureTargets.get(name);
        if (mesh) {
          const material = mesh.material as THREE.MeshStandardMaterial;
          const previous = material.map;
          material.map = texture;
          material.needsUpdate = true;
          previous?.dispose();
        } else texture.dispose();
      },
      undefined,
      () => loadCandidate(index, hostIndex + 1)
    );
  };
  loadCandidate(0);
  return fallback;
}

const solarTextureTargets = new Map<string, THREE.Mesh>();

function makePlanetTexture(name: string, tint: number): THREE.CanvasTexture {
  // Procedural maps are temporary fallbacks while detailed remote maps load.
  // Lower their CPU/GPU footprint, especially on phones and tablets.
  const mobile = window.matchMedia("(max-width: 700px)").matches;
  const width = mobile ? 512 : 1024, height = mobile ? 256 : 512;
  const canvas = document.createElement("canvas");
  canvas.width = width; canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas 2D is unavailable; cannot create procedural planet maps.");
  const image = context.createImageData(width, height);
  const base = new THREE.Color(tint);
  const gas = ["Jupiter", "Saturn", "Uranus", "Neptune"].includes(name);
  for (let y = 0; y < height; y++) {
    const latitude = y / height;
    for (let x = 0; x < width; x++) {
      const u = x / width;
      const broad = smoothNoise(u * 7, latitude * 5);
      const medium = smoothNoise(u * 19, latitude * 13);
      const fine = smoothNoise(u * 47, latitude * 31);
      const n = broad * .52 + medium * .31 + fine * .17;
      let r = base.r, g = base.g, b = base.b;
      if (name === "Earth") {
        const polar = Math.abs(latitude - .5);
        const warped = n + (smoothNoise(u * 11 + 4, latitude * 8 + 2) - .5) * .22;
        const land = warped > .51;
        if (polar > .43) { r = .82; g = .88; b = .94; }
        else if (land) { r = .18 + n * .12; g = .28 + n * .24; b = .12 + n * .08; }
        else { r = .025; g = .13 + n * .13; b = .34 + n * .22; }
      } else if (gas) {
        const bandWarp = (smoothNoise(u * 12, latitude * 35) - .5) * .12;
        const bands = .68 + .32 * Math.sin((latitude + bandWarp) * Math.PI * 2 * (name === "Jupiter" ? 25 : 17) + n * 4);
        const storm = name === "Jupiter" && Math.pow((u - .72) / .075, 2) + Math.pow((latitude - .56) / .035, 2) < 1;
        r *= bands; g *= bands; b *= bands;
        if (storm) { r *= 1.25; g *= .72; b *= .55; }
      } else {
        const crater = .82 + .18 * n;
        r *= crater; g *= crater; b *= crater;
      }
      const i = (y * width + x) * 4;
      image.data[i] = Math.round(THREE.MathUtils.clamp(r, 0, 1) * 255);
      image.data[i + 1] = Math.round(THREE.MathUtils.clamp(g, 0, 1) * 255);
      image.data[i + 2] = Math.round(THREE.MathUtils.clamp(b, 0, 1) * 255);
      image.data[i + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.anisotropy = 16;
  return texture;
}

function makeSurfaceReliefTexture(name: string): THREE.CanvasTexture {
  // A subtle grayscale height map adds lighting relief without changing the sourced color imagery.
  const mobile = window.matchMedia("(max-width: 700px)").matches;
  const width = mobile ? 384 : 768, height = mobile ? 192 : 384;
  const canvas = document.createElement("canvas");
  canvas.width = width; canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas 2D is unavailable; cannot create surface relief map.");
  const image = context.createImageData(width, height);
  const rocky = ["Mercury", "Earth", "Mars"].includes(name);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const u = x / width, v = y / height;
    const broad = smoothNoise(u * 18, v * 12);
    const medium = smoothNoise(u * 55, v * 36);
    const fine = smoothNoise(u * 130, v * 90);
    let relief = rocky ? broad * .42 + medium * .38 + fine * .20 : .5 + (broad - .5) * .28 + (medium - .5) * .12;
    if (name === "Mercury" || name === "Mars") {
      const craterField = smoothNoise(u * 90 + 8, v * 62 + 3);
      relief = relief * .72 + craterField * .28;
    }
    const value = Math.round(THREE.MathUtils.clamp(relief, 0, 1) * 255);
    const i = (y * width + x) * 4;
    image.data[i] = value; image.data[i + 1] = value; image.data[i + 2] = value; image.data[i + 3] = 255;
  }
  context.putImageData(image, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.NoColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.anisotropy = 4;
  return texture;
}

function makeEarthCloudTexture(): THREE.CanvasTexture {
  const width = 1024, height = 512;
  const canvas = document.createElement("canvas");
  canvas.width = width; canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas 2D is unavailable; cannot create cloud map.");
  const image = context.createImageData(width, height);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const n = smoothNoise(x / 13, y / 9) * .7 + smoothNoise(x / 31, y / 21) * .3;
    const threshold = .55 + smoothNoise(x / 39, y / 28) * .08;
    const alpha = n > threshold ? Math.round(THREE.MathUtils.clamp((n - threshold) * 520, 0, 190)) : 0;
    const i = (y * width + x) * 4;
    image.data[i] = 245; image.data[i + 1] = 249; image.data[i + 2] = 255; image.data[i + 3] = alpha;
  }
  context.putImageData(image, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  return texture;
}

function loadEarthBathymetryMap(material: THREE.MeshStandardMaterial, quality: SolarTextureQuality): void {
  // Blue Marble topography/bathymetry relief is used as a broad global fallback.
  // This layer is intentionally subtle: it supplements, not replaces, scientific DEMs.
  const maps = quality.prefer4K
    ? ["4k_earth_bathymetry.jpg", "2k_earth_bathymetry.jpg"]
    : ["2k_earth_bathymetry.jpg"];
  const hosts = ["cloud.solarsystemscope.com", "www.solarsystemscope.com"];
  const loader = new THREE.TextureLoader();
  loader.setCrossOrigin("anonymous");
  const load = (mapIndex: number, hostIndex = 0): void => {
    if (mapIndex >= maps.length) {
      console.warn("NOVA ENGINE: global Earth bathymetry map unavailable; existing surface relief retained.");
      return;
    }
    if (hostIndex >= hosts.length) {
      load(mapIndex + 1, 0);
      return;
    }
    loader.load(
      `https://${hosts[hostIndex]}/textures/download/${maps[mapIndex]}`,
      (texture) => {
        texture.colorSpace = THREE.NoColorSpace;
        texture.wrapS = THREE.RepeatWrapping;
        texture.anisotropy = Math.min(quality.maxAnisotropy, 8);
        const previous = material.bumpMap;
        material.bumpMap = texture;
        material.bumpScale = .012;
        material.needsUpdate = true;
        previous?.dispose();
      },
      undefined,
      () => load(mapIndex, hostIndex + 1)
    );
  };
  load(0);
}

function loadEarthNormalMap(material: THREE.MeshStandardMaterial, quality: SolarTextureQuality): void {
  // Real Earth normal imagery encodes terrain and coastline detail far beyond
  // the synthetic fallback relief map. Prefer 8K only on GPUs that support it.
  const maps = quality.prefer4K && quality.maxTextureSize >= 8192
    ? ["8k_earth_normal_map.jpg", "4k_earth_normal_map.jpg", "2k_earth_normal_map.jpg"]
    : quality.prefer4K
      ? ["4k_earth_normal_map.jpg", "2k_earth_normal_map.jpg"]
      : ["2k_earth_normal_map.jpg"];
  const hosts = ["cloud.solarsystemscope.com", "www.solarsystemscope.com"];
  const loader = new THREE.TextureLoader();
  loader.setCrossOrigin("anonymous");
  const load = (mapIndex: number, hostIndex = 0): void => {
    if (mapIndex >= maps.length) {
      console.warn("NOVA ENGINE: real Earth normal map unavailable; procedural relief retained.");
      return;
    }
    if (hostIndex >= hosts.length) {
      load(mapIndex + 1, 0);
      return;
    }
    loader.load(
      `https://${hosts[hostIndex]}/textures/download/${maps[mapIndex]}`,
      (texture) => {
        texture.colorSpace = THREE.NoColorSpace;
        texture.wrapS = THREE.RepeatWrapping;
        texture.anisotropy = Math.min(quality.maxAnisotropy, 8);
        const previous = material.normalMap;
        material.normalMap = texture;
        material.normalScale.set(.55, .55);
        material.needsUpdate = true;
        previous?.dispose();
      },
      undefined,
      () => load(mapIndex, hostIndex + 1)
    );
  };
  load(0);
}

function makeAtmosphere(radius: number, color: number): THREE.Mesh {
  const material = new THREE.ShaderMaterial({
    uniforms: { glowColor: { value: new THREE.Color(color) } },
    vertexShader: `varying vec3 vNormal; varying vec3 vViewPosition;
      void main(){ vec4 mvPosition=modelViewMatrix*vec4(position,1.0); vNormal=normalize(normalMatrix*normal); vViewPosition=-mvPosition.xyz; gl_Position=projectionMatrix*mvPosition; }`,
    fragmentShader: `uniform vec3 glowColor; varying vec3 vNormal; varying vec3 vViewPosition;
      void main(){ float fresnel=pow(1.0-max(dot(normalize(vNormal),normalize(vViewPosition)),0.0),2.6); gl_FragColor=vec4(glowColor, fresnel*0.52); }`,
    transparent: true, blending: THREE.AdditiveBlending, side: THREE.BackSide, depthWrite: false
  });
  return new THREE.Mesh(new THREE.SphereGeometry(radius * 1.13, 40, 28), material);
}

function makeSaturnRings(): THREE.Mesh {
  const geometry = new THREE.RingGeometry(1.25, 2.45, 128);
  const positions = geometry.attributes.position;
  const colors: number[] = [];
  const color = new THREE.Color();
  for (let i = 0; i < positions.count; i++) {
    const radius = Math.sqrt(positions.getX(i) ** 2 + positions.getY(i) ** 2);
    const band = .55 + .35 * Math.sin(radius * 95) + .1 * Math.sin(radius * 230);
    color.setRGB(.72 * band, .64 * band, .48 * band);
    colors.push(color.r, color.g, color.b);
  }
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  const material = new THREE.MeshStandardMaterial({
    vertexColors: true, side: THREE.DoubleSide, roughness: .92,
    transparent: true, opacity: .9, depthWrite: false
  });
  // High-resolution Saturn ring transparency map; retain procedural banding if it fails.
  const ringLoader = new THREE.TextureLoader();
  ringLoader.setCrossOrigin("anonymous");
  const ringMaps = ["8k_saturn_ring_alpha.png", "4k_saturn_ring_alpha.png", "2k_saturn_ring_alpha.png"];
  const ringHosts = ["cloud.solarsystemscope.com", "www.solarsystemscope.com"];
  const loadRingMap = (mapIndex: number, hostIndex = 0): void => {
    if (mapIndex >= ringMaps.length) {
      console.warn("NOVA ENGINE: Saturn ring map unavailable; procedural rings retained.");
      return;
    }
    if (hostIndex >= ringHosts.length) {
      loadRingMap(mapIndex + 1, 0);
      return;
    }
    ringLoader.load(
      `https://${ringHosts[hostIndex]}/textures/download/${ringMaps[mapIndex]}`,
      (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace;
        material.map = texture;
        material.alphaMap = texture;
        material.transparent = true;
        material.needsUpdate = true;
      },
      undefined,
      () => loadRingMap(mapIndex, hostIndex + 1)
    );
  };
  loadRingMap(0);
  const ring = new THREE.Mesh(geometry, material);
  ring.receiveShadow = true;
  ring.rotation.x = -Math.PI / 2.35;
  return ring;
}

export class SolarSystem {
  readonly group = new THREE.Group();
  readonly bodies: CelestialBody[] = [];
  readonly moons: THREE.Mesh[] = [];
  private readonly moonOrbits: Array<{ mesh: THREE.Group; body: THREE.Mesh; angle: number; speed: number }> = [];
  readonly sun: THREE.Mesh;
  private simulationDays = 0;
  private ephemerisEpochMs = Date.now();
  private readonly textureQuality: SolarTextureQuality;

  constructor(textureQuality: Partial<SolarTextureQuality> = {}) {
    this.textureQuality = { ...DEFAULT_TEXTURE_QUALITY, ...textureQuality };
    const sunMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });
    this.sun = new THREE.Mesh(new THREE.SphereGeometry(2.8, 192, 144), sunMaterial);
    this.sun.name = "Sun";
    const sunLoader = new THREE.TextureLoader();
    sunLoader.setCrossOrigin("anonymous");
    const sunHosts = ["cloud.solarsystemscope.com", "www.solarsystemscope.com"];
    const loadSunMap = (hostIndex: number): void => {
      if (hostIndex >= sunHosts.length) {
        console.warn("NOVA ENGINE: real Sun map unavailable from both image hosts; luminous fallback retained.");
        return;
      }
      sunLoader.load(
        `https://${sunHosts[hostIndex]}/textures/download/4k_sun.jpg`,
        (texture) => {
          texture.colorSpace = THREE.SRGBColorSpace;
          texture.wrapS = THREE.RepeatWrapping;
          texture.anisotropy = Math.min(this.textureQuality.maxAnisotropy, 8);
          sunMaterial.map = texture;
          sunMaterial.needsUpdate = true;
        },
        undefined,
        () => loadSunMap(hostIndex + 1)
      );
    };
    loadSunMap(0);
    this.group.add(this.sun);
    const sunlight = new THREE.PointLight(0xffe1ad, 1800, 260, 1.35);
    this.group.add(sunlight);
    const glow = new THREE.Mesh(
      new THREE.SphereGeometry(3.35, 40, 32),
      new THREE.MeshBasicMaterial({ color: 0xff9f43, transparent: true, opacity: .12, side: THREE.BackSide, depthWrite: false })
    );
    this.sun.add(glow);

    // Soft radial corona adds a photographic bloom without expensive post-processing.
    const coronaCanvas = document.createElement("canvas");
    coronaCanvas.width = 256;
    coronaCanvas.height = 256;
    const coronaContext = coronaCanvas.getContext("2d");
    if (coronaContext) {
      const gradient = coronaContext.createRadialGradient(128, 128, 26, 128, 128, 128);
      gradient.addColorStop(0, "rgba(255,235,180,0.42)");
      gradient.addColorStop(.28, "rgba(255,170,75,0.22)");
      gradient.addColorStop(.62, "rgba(255,105,30,0.08)");
      gradient.addColorStop(1, "rgba(255,80,20,0)");
      coronaContext.fillStyle = gradient;
      coronaContext.fillRect(0, 0, 256, 256);
      const corona = new THREE.Sprite(new THREE.SpriteMaterial({
        map: new THREE.CanvasTexture(coronaCanvas),
        color: 0xffc078,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      }));
      corona.scale.set(12.5, 12.5, 1);
      corona.name = "SolarCoronaBloom";
      this.sun.add(corona);
    }
    // Dense but lightweight asteroid and Kuiper belts add small-body context to the system.
    const addSmallBodyBelt = (count: number, inner: number, outer: number, color: number, ySpread: number, size: number, name: string) => {
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const radius = inner + Math.random() * (outer - inner);
        positions[i * 3] = Math.cos(angle) * radius;
        positions[i * 3 + 1] = (Math.random() - .5) * ySpread;
        positions[i * 3 + 2] = Math.sin(angle) * radius;
      }
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const belt = new THREE.Points(geometry, new THREE.PointsMaterial({
        color, size, sizeAttenuation: true, transparent: true, opacity: .62, depthWrite: false
      }));
      belt.name = name;
      this.group.add(belt);
    };
    addSmallBodyBelt(2400, 20.5, 25.2, 0xaaa18d, 1.1, .055, "AsteroidBelt");
    addSmallBodyBelt(1800, 56, 76, 0x7d91b5, 2.8, .075, "KuiperBelt");

    DEFINITIONS.forEach((definition) => this.addPlanet(definition));
    for (const moon of MOON_CATALOG) {
      const parent = this.bodies.find((body) => body.definition.name === moon.parent);
      if (!parent) continue;
      const orbit = new THREE.Group();
      orbit.name = moon.name + "_ORBIT";
      // Visible satellite track, centered on its parent. Distances are visually
      // enlarged, but the angular rate uses the catalog orbital period.
      const orbitPoints: THREE.Vector3[] = [];
      for (let step = 0; step < 128; step++) {
        const angle = step / 128 * Math.PI * 2;
        orbitPoints.push(new THREE.Vector3(Math.cos(angle) * moon.orbitRadius, 0, Math.sin(angle) * moon.orbitRadius));
      }
      const orbitLine = new THREE.LineLoop(
        new THREE.BufferGeometry().setFromPoints(orbitPoints),
        new THREE.LineBasicMaterial({ color: 0x7897c9, transparent: true, opacity: .38, depthWrite: false })
      );
      orbitLine.name = moon.name + "_ORBIT_PATH";
      orbit.add(orbitLine);
      const moonMaterial = new THREE.MeshStandardMaterial({ color: moon.color, roughness: .96, metalness: 0 });
      const moonMesh = new THREE.Mesh(new THREE.SphereGeometry(moon.radius, 128, 96), moonMaterial);
      solarTextureTargets.set(moon.name, moonMesh);
      loadRealPlanetTexture(moon.name, makePlanetTexture(moon.name, moon.color), this.textureQuality);
      moonMesh.name = moon.name;
      moonMesh.position.x = moon.orbitRadius;
      moonMesh.castShadow = true;
      moonMesh.receiveShadow = true;
      orbit.add(moonMesh);
      parent.mesh.add(orbit);
      this.moons.push(moonMesh);
      const physicalPeriod = PHYSICAL_CATALOG[moon.name]?.orbitalPeriodDays ?? moon.orbitPeriodDays;
      const direction = moon.name === "Triton" ? -1 : 1;
      this.moonOrbits.push({ mesh: orbit, body: moonMesh, angle: 0, speed: direction * (Math.PI * 2) / Math.max(.1, physicalPeriod) });
    }
  }

  private addPlanet(definition: BodyDefinition): void {
    const pivot = new THREE.Group();
    this.group.add(pivot);
    const material = new THREE.MeshStandardMaterial({
      map: loadRealPlanetTexture(definition.name, makePlanetTexture(definition.name, definition.color), this.textureQuality),
      bumpMap: ["Mercury", "Earth", "Mars", "Jupiter", "Saturn"].includes(definition.name)
        ? makeSurfaceReliefTexture(definition.name) : undefined,
      bumpScale: definition.name === "Earth" ? .018 : definition.name === "Mercury" || definition.name === "Mars" ? .035 : .012,
      color: 0xffffff,
      roughness: definition.name === "Venus" ? .94 : definition.name === "Earth" ? .88 : .82,
      metalness: 0
    });
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(definition.radius, 256, 192), material);
    if (definition.name === "Earth") loadEarthNormalMap(material, this.textureQuality);
    if (definition.name === "Earth") loadEarthBathymetryMap(material, this.textureQuality);
    // Earth's city lights are loaded as real imagery and shown as an emissive overlay.
    // Keep the map 4K-first to limit GPU memory; use 2K if the high-res map is unavailable.
    if (definition.name === "Earth") {
      // City lights are composited only on the night side in the custom shader below.
      // A white emissive base makes the entire day map glow pale/white, washing out continents.
      material.emissive.set(0x000000);
      material.emissiveIntensity = 0;
      const nightLoader = new THREE.TextureLoader();
      nightLoader.setCrossOrigin("anonymous");
      const nightMaps = ["4k_earth_nightmap.jpg", "2k_earth_nightmap.jpg"];
      const nightHosts = ["cloud.solarsystemscope.com", "www.solarsystemscope.com"];
      const loadNightMap = (mapIndex: number, hostIndex = 0): void => {
        if (mapIndex >= nightMaps.length) {
          console.warn("NOVA ENGINE: Earth night-light map unavailable; day map stays active.");
          return;
        }
        if (hostIndex >= nightHosts.length) {
          loadNightMap(mapIndex + 1, 0);
          return;
        }
        nightLoader.load(
          `https://${nightHosts[hostIndex]}/textures/download/${nightMaps[mapIndex]}`,
          (texture) => {
            texture.colorSpace = THREE.SRGBColorSpace;
            texture.wrapS = THREE.RepeatWrapping;
            texture.anisotropy = Math.min(this.textureQuality.maxAnisotropy, 8);
            material.userData.novaNightMap = texture;
            material.onBeforeCompile = (shader) => {
              shader.uniforms.novaNightMap = { value: texture };
              shader.uniforms.novaSunDirection = { value: new THREE.Vector3(1, 0, 0) };
              material.userData.novaNightShader = shader;
              shader.fragmentShader = shader.fragmentShader.replace(
                "#include <common>",
                "#include <common>\
 uniform sampler2D novaNightMap;"
              ).replace(
                "#include <map_fragment>",
                `#include <map_fragment>
                vec3 novaCityLights = texture2D(novaNightMap, vMapUv).rgb;
                float novaSunDot = dot(normalize(normal), normalize(mat3(viewMatrix) * novaSunDirection));
                float novaNightMask = 1.0 - smoothstep(-0.15, 0.35, novaSunDot);
                diffuseColor.rgb = mix(diffuseColor.rgb, novaCityLights * 2.0, novaNightMask);`
              );
            };
            material.needsUpdate = true;
          },
          undefined,
          () => loadNightMap(mapIndex, hostIndex + 1)
        );
      };
      loadNightMap(0);
    }
    // Register the mesh so the asynchronously loaded real-world surface map replaces its procedural fallback.
    solarTextureTargets.set(definition.name, mesh);
    mesh.userData.radius = definition.radius;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.position.x = definition.orbitRadius;
    mesh.name = definition.name;
    pivot.add(mesh);

    let clouds: THREE.Mesh | undefined;
    let atmosphere: THREE.Mesh | undefined;
    if (definition.name === "Earth") {
      const cloudMaterial = new THREE.MeshStandardMaterial({
        map: makeEarthCloudTexture(), transparent: true, opacity: .72,
        depthWrite: false, roughness: 1, color: 0xffffff
      });
      clouds = new THREE.Mesh(
        new THREE.SphereGeometry(definition.radius * 1.012, 64, 48),
        cloudMaterial
      );
      // Replace the generated cloud layer with Solar System Scope's real Earth cloud map.
      // Keep the procedural map visible while the remote image loads or if it fails.
      const cloudLoader = new THREE.TextureLoader();
      cloudLoader.setCrossOrigin("anonymous");
      const cloudMaps = this.textureQuality.maxTextureSize >= 8192 && this.textureQuality.prefer4K
        ? ["8k_earth_clouds.jpg", "4k_earth_clouds.jpg", "2k_earth_clouds.jpg"]
        : ["4k_earth_clouds.jpg", "2k_earth_clouds.jpg"];
      const cloudHosts = ["cloud.solarsystemscope.com", "www.solarsystemscope.com"];
      const loadCloudMap = (mapIndex: number, hostIndex = 0): void => {
        if (mapIndex >= cloudMaps.length) {
          console.warn("NOVA ENGINE: real Earth cloud map unavailable; procedural cloud layer retained.");
          return;
        }
        if (hostIndex >= cloudHosts.length) {
          loadCloudMap(mapIndex + 1, 0);
          return;
        }
        cloudLoader.load(
          `https://${cloudHosts[hostIndex]}/textures/download/${cloudMaps[mapIndex]}`,
          (texture) => {
            texture.colorSpace = THREE.SRGBColorSpace;
            texture.wrapS = THREE.RepeatWrapping;
            texture.anisotropy = Math.min(this.textureQuality.maxAnisotropy, 8);
            const previous = cloudMaterial.map;
            cloudMaterial.map = texture;
            cloudMaterial.needsUpdate = true;
            previous?.dispose();
          },
          undefined,
          () => loadCloudMap(mapIndex, hostIndex + 1)
        );
      };
      loadCloudMap(0);
      mesh.add(clouds);
      atmosphere = makeAtmosphere(definition.radius, 0x4d9dff);
      mesh.add(atmosphere);
    } else if (definition.name === "Venus") {
      atmosphere = makeAtmosphere(definition.radius, 0xe9b77d);
      mesh.add(atmosphere);
    } else if (definition.name === "Mars") {
      atmosphere = makeAtmosphere(definition.radius, 0xd87955);
      mesh.add(atmosphere);
    } else if (definition.name === "Saturn") {
      mesh.add(makeSaturnRings());
    } else if (definition.name === "Uranus" || definition.name === "Neptune") {
      atmosphere = makeAtmosphere(definition.radius, definition.color);
      mesh.add(atmosphere);
    }

    if (definition.name === "Uranus") mesh.rotation.z = Math.PI * .48;

    const points: THREE.Vector3[] = [];
    const jplAxis = jplApproximateSemiMajorAxisAU(definition.name);
    if (jplAxis) {
      // Draw the same JPL Kepler solution used to place the body, rather than a made-up circular track.
      const epoch = new Date();
      const visualScale = JPL_APPROXIMATE_SCENE_SCALE;
      for (let i = 0; i <= 256; i++) {
        const sampleDate = new Date(epoch.getTime() + i / 256 * definition.orbitPeriod * 365.25 * 86400000);
        const positionAU = jplApproximatePosition(definition.name, sampleDate);
        if (positionAU) points.push(new THREE.Vector3(positionAU.x, positionAU.z, positionAU.y).multiplyScalar(visualScale));
      }
    } else {
      // Pluto/Ceres currently have no JPL table-1 fit in this lightweight module.
      // Keep their legacy orbit visibly separate from the JPL-calculated eight planets.
      for (let i = 0; i <= 256; i++) {
        const anomaly = i / 256 * Math.PI * 2;
        const radius = definition.orbitRadius * (1 - definition.eccentricity ** 2) / (1 + definition.eccentricity * Math.cos(anomaly));
        points.push(new THREE.Vector3(Math.cos(anomaly) * radius, 0, Math.sin(anomaly) * radius));
      }
    }
    const orbit = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(points),
      new THREE.LineBasicMaterial({ color: jplAxis ? 0x83aaff : 0x62789f, transparent: true, opacity: .9, depthWrite: false })
    );
    if (!jplAxis) orbit.rotation.x = definition.inclination;
    orbit.name = jplAxis ? definition.name + "_JPL_APPROX_ORBIT" : definition.name + "_LEGACY_ORBIT";
    this.group.add(orbit);
    this.bodies.push({ definition, mesh, pivot, clouds, atmosphere });
  }

  /** Simulation epoch: wall-clock UTC plus the currently simulated day offset. */
  get ephemerisDate(): Date { return new Date(this.ephemerisEpochMs + this.simulationDays * 86400000); }

  update(deltaSeconds: number, timeScale: number): void {
    // 1.0× means one simulated second per real second. Convert to days only here;
    // all orbital and spin rates below then follow their catalog periods consistently.
    const simulatedDays = deltaSeconds * timeScale / 86400;
    this.simulationDays += simulatedDays;
    this.sun.rotation.y += simulatedDays * (Math.PI * 2) / 25.05;
    const ephemerisDate = this.ephemerisDate;
    const earth = this.bodies.find((body) => body.definition.name === "Earth");
    if (earth) {
      const sunDirection = earth.mesh.position.clone().negate().normalize();
      const nightShader = (earth.mesh.material as THREE.MeshStandardMaterial).userData.novaNightShader as
        { uniforms: { novaSunDirection?: { value: THREE.Vector3 } } } | undefined;
      nightShader?.uniforms.novaSunDirection?.value.copy(sunDirection);
    }
    for (const body of this.bodies) {
      const d = body.definition;
      const jplPosition = jplApproximatePosition(d.name, ephemerisDate);
      const jplAxis = jplApproximateSemiMajorAxisAU(d.name);
      if (jplPosition && jplAxis) {
        // Planet coordinates come from JPL's time-dependent elements in AU.
        // Scene distances are compressed/exaggerated for navigation, but the
        // direction, orbital phase, eccentricity and inclination are preserved.
        const visualScale = JPL_APPROXIMATE_SCENE_SCALE;
        body.mesh.position.set(jplPosition.x, jplPosition.z, jplPosition.y).multiplyScalar(visualScale);
        body.pivot.rotation.set(0, 0, 0);
      } else {
        const meanAnomaly = (this.simulationDays / (d.orbitPeriod * 365.25)) * Math.PI * 2;
        let eccentricAnomaly = meanAnomaly;
        for (let iteration = 0; iteration < 5; iteration++) {
          eccentricAnomaly -= (eccentricAnomaly - d.eccentricity * Math.sin(eccentricAnomaly) - meanAnomaly) /
            (1 - d.eccentricity * Math.cos(eccentricAnomaly));
        }
        const trueAnomaly = 2 * Math.atan2(
          Math.sqrt(1 + d.eccentricity) * Math.sin(eccentricAnomaly / 2),
          Math.sqrt(1 - d.eccentricity) * Math.cos(eccentricAnomaly / 2)
        );
        const orbitalDistance = d.orbitRadius * (1 - d.eccentricity * Math.cos(eccentricAnomaly));
        body.mesh.position.x = orbitalDistance;
        body.pivot.rotation.y = -trueAnomaly;
        body.pivot.rotation.x = d.inclination;
      }
      // Spin follows the simulation clock and catalog rotation period (days).
      body.mesh.rotation.y += simulatedDays * (Math.PI * 2) / d.rotationPeriod;
      if (body.clouds) {
        const earthSiderealDays = Math.abs(d.rotationPeriod);
        const cloudPeriodDays = .97;
        body.clouds.rotation.y += simulatedDays * (Math.PI * 2) * (1 / cloudPeriodDays - 1 / earthSiderealDays);
      }
    }
    for (const moon of this.moonOrbits) {
      // Advance moon orbital phase in simulated days. Orbital sizes and planes
      // remain visibly exaggerated schematic models, not Horizons states.
      moon.angle += simulatedDays * moon.speed;
      moon.mesh.rotation.y = moon.angle;
      moon.body.rotation.y = moon.angle;
    }
  }

  reset(): void {
    this.simulationDays = 0;
    this.ephemerisEpochMs = Date.now();
    this.sun.rotation.y = 0;
    for (const body of this.bodies) {
      body.pivot.rotation.y = 0;
      body.pivot.rotation.x = body.definition.inclination;
      body.mesh.position.x = body.definition.orbitRadius;
      body.mesh.rotation.y = 0;
      if (body.clouds) body.clouds.rotation.y = 0;
    }
    for (const moon of this.moonOrbits) { moon.angle = 0; moon.mesh.rotation.y = 0; moon.body.rotation.y = 0; }
  }

  dispose(): void {
    const geometries = new Set<THREE.BufferGeometry>();
    const materials = new Set<THREE.Material>();
    const textures = new Set<THREE.Texture>();
    this.group.traverse((object) => {
      const mesh = object as THREE.Mesh;
      if (!mesh.isMesh) return;
      geometries.add(mesh.geometry);
      for (const material of (Array.isArray(mesh.material) ? mesh.material : [mesh.material])) {
        materials.add(material);
        for (const value of Object.values(material)) {
          if (value && typeof value === "object" && (value as THREE.Texture).isTexture) textures.add(value as THREE.Texture);
        }
      }
    });
    solarTextureTargets.clear();
    geometries.forEach((geometry) => geometry.dispose());
    materials.forEach((material) => material.dispose());
    textures.forEach((texture) => texture.dispose());
  }
}