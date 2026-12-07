import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import type { EngineModule } from "../core/Engine";
import { CosmicCatalogLayer } from "../astronomy/CosmicCatalog";
import { rendererPixelRatio, renderResolution } from "./RenderResolution";
import { DEFAULT_SOLAR_SYSTEM_FRAME, applyCameraFrame } from "./SceneCameraFraming";

export class Renderer implements EngineModule {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(48, 1, .05, 5000);
  readonly renderer: THREE.WebGLRenderer;
  readonly controls: OrbitControls;
  private readonly host: HTMLElement;
  private readonly observer: ResizeObserver;
  private frames = 0;
  private readonly pressedKeys = new Set<string>();
  private readonly keyDown = (event: KeyboardEvent): void => {
    const key = event.key.toLowerCase();
    if (key === "b") {
      this.backgroundImageEnabled = !this.backgroundImageEnabled;
      this.scene.background = this.backgroundImageEnabled && this.deepFieldTexture
        ? this.deepFieldTexture
        : new THREE.Color(0x050816);
    }
    if (["w", "a", "s", "d", "q", "e"].includes(key)) this.pressedKeys.add(key);
  };
  private readonly keyUp = (event: KeyboardEvent): void => { this.pressedKeys.delete(event.key.toLowerCase()); };
  private readonly clearKeys = (): void => { this.pressedKeys.clear(); };
  private fpsElapsed = 0;
  private readonly fpsElement = document.querySelector<HTMLElement>("#fps");
  readonly cosmicCatalog = new CosmicCatalogLayer();
  private deepFieldTexture?: THREE.Texture;
  private backgroundImageEnabled = true;
  private firstFrameRendered = false;

  constructor(host: HTMLElement) {
    this.host = host;
    this.scene.background = new THREE.Color(0x050816);
    // Pure black space background: no starfield texture, image, or procedural backdrop.
    this.scene.background = new THREE.Color(0x000000);
    this.loadDeepSpaceBackground();
    this.camera.position.copy(DEFAULT_SOLAR_SYSTEM_FRAME.position);
    this.camera.fov = DEFAULT_SOLAR_SYSTEM_FRAME.fov;
    this.camera.updateProjectionMatrix();
    try {
      this.renderer = new THREE.WebGLRenderer({
        antialias: window.matchMedia("(max-width: 700px)").matches ? false : true,
        powerPreference: "high-performance"
      });
    } catch (error) {
      host.innerHTML = '<div class="engine-error" role="alert"><strong>3D rendering unavailable</strong><p>Your browser or device could not start WebGL. Try enabling hardware acceleration or opening NOVA ENGINE in a modern browser.</p></div>';
      throw new Error("NOVA ENGINE could not initialize WebGL.", { cause: error });
    }
    const mobile = window.matchMedia("(max-width: 700px)").matches;
    this.applyResolution(host.clientWidth, host.clientHeight, mobile);
    console.info(`NOVA ENGINE GPU limits: max texture ${this.renderer.capabilities.maxTextureSize}px, max anisotropy ${this.renderer.capabilities.getMaxAnisotropy()}x`);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.addStarfield();
    const mobileDevice = window.matchMedia("(max-width: 700px)").matches;
    this.renderer.shadowMap.enabled = !mobileDevice;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    host.appendChild(this.renderer.domElement);
    this.renderer.domElement.setAttribute("aria-label", "Interactive 3D solar system. Drag to rotate and pinch or scroll to zoom.");
    this.renderer.domElement.setAttribute("role", "img");
    this.renderer.domElement.addEventListener("webglcontextlost", (event) => {
      event.preventDefault();
      const notice = document.createElement("div");
      notice.className = "engine-error";
      notice.setAttribute("role", "alert");
      notice.innerHTML = "<strong>Graphics context paused</strong><p>Switch back to this tab or reload the page to restore the 3D scene.</p>";
      this.host.appendChild(notice);
    });
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    applyCameraFrame(this.camera, this.controls, DEFAULT_SOLAR_SYSTEM_FRAME);
    this.renderer.domElement.tabIndex = 0;
    this.renderer.domElement.addEventListener("keydown", this.keyDown);
    window.addEventListener("keyup", this.keyUp);
    window.addEventListener("blur", this.clearKeys);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = .06;
    // Continuous exploration scale: close planetary views through distant galaxy fields.
    this.controls.minDistance = .75;
    this.controls.maxDistance = 1400;
    this.controls.zoomSpeed = 1.15;
    this.controls.enableZoom = true;
    this.controls.maxPolarAngle = Math.PI * .49;
    this.scene.add(new THREE.HemisphereLight(0x9abaff, 0x080b16, .42));
    const keyLight = new THREE.DirectionalLight(0xffe6c1, 2.2);
    keyLight.position.set(-35, 55, 25);
    keyLight.castShadow = !mobileDevice;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 180;
    keyLight.shadow.camera.left = -70;
    keyLight.shadow.camera.right = 70;
    keyLight.shadow.camera.top = 70;
    keyLight.shadow.camera.bottom = -70;
    keyLight.shadow.bias = -0.00015;
    this.scene.add(keyLight);
    this.scene.add(this.cosmicCatalog.group);
    this.observer = new ResizeObserver(() => this.resize());
    this.observer.observe(host);
  }

  private loadDeepSpaceBackground(): void {
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");
    const hosts = ["ssi.solarsystemscope.com", "cloud.solarsystemscope.com"];
    const maps = ["8k_stars_milky_way.jpg", "2k_stars_milky_way.jpg"];
    const load = (mapIndex: number, hostIndex = 0): void => {
      if (mapIndex >= maps.length) {
        console.warn("NOVA ENGINE: Milky Way panorama unavailable; procedural starfield remains active.");
        return;
      }
      if (hostIndex >= hosts.length) {
        load(mapIndex + 1, 0);
        return;
      }
      loader.load(
        `https://${hosts[hostIndex]}/textures/download/${maps[mapIndex]}`,
        (texture) => {
          texture.colorSpace = THREE.SRGBColorSpace;
          texture.mapping = THREE.EquirectangularReflectionMapping;
          texture.anisotropy = Math.min(this.renderer.capabilities.getMaxAnisotropy(), 8);
          this.deepFieldTexture = texture;
          if (this.backgroundImageEnabled) this.scene.background = texture;
        },
        undefined,
        () => load(mapIndex, hostIndex + 1)
      );
    };
    load(0);
  }

  private addStarfield(): void {
    // A broad, spherical deep-space star layer: one draw call, varied star colors,
    // and enough radius to remain visible during long camera zooms.
    const count = 6200;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [
      new THREE.Color(0xc7d8ff),
      new THREE.Color(0xffffff),
      new THREE.Color(0xffdfb0),
      new THREE.Color(0x9fc8ff),
      new THREE.Color(0xffb7a0)
    ];
    for (let i = 0; i < count; i++) {
      const radius = 850 + Math.random() * 650;
      const theta = Math.random() * Math.PI * 2;
      const u = Math.random() * 2 - 1;
      const radial = Math.sqrt(1 - u * u);
      positions[i * 3] = radius * radial * Math.cos(theta);
      positions[i * 3 + 1] = radius * u;
      positions[i * 3 + 2] = radius * radial * Math.sin(theta);
      const starColor = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3] = starColor.r;
      colors[i * 3 + 1] = starColor.g;
      colors[i * 3 + 2] = starColor.b;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const stars = new THREE.Points(geometry, new THREE.PointsMaterial({
      color: 0xffffff, vertexColors: true, size: .9, sizeAttenuation: true,
      transparent: true, opacity: .9, depthWrite: false
    }));
    stars.name = "NOVA_DEEP_SPACE_STARFIELD";
    this.scene.add(stars);
  }

  private applyResolution(width: number, height: number, mobile: boolean): void {
    const requestedRatio = rendererPixelRatio(window.devicePixelRatio || 1, mobile);
    const resolution = renderResolution(width, height, requestedRatio);
    this.renderer.setPixelRatio(resolution.pixelRatio);
    this.renderer.setSize(resolution.width, resolution.height);
  }

  private resize(): void {
    const width = Math.max(1, this.host.clientWidth);
    const height = Math.max(1, this.host.clientHeight);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.applyResolution(width, height, window.matchMedia("(max-width: 700px)").matches);
  }

  update(deltaSeconds: number): void {
    const direction = new THREE.Vector3(
      (this.pressedKeys.has("d") ? 1 : 0) - (this.pressedKeys.has("a") ? 1 : 0),
      (this.pressedKeys.has("e") ? 1 : 0) - (this.pressedKeys.has("q") ? 1 : 0),
      (this.pressedKeys.has("s") ? 1 : 0) - (this.pressedKeys.has("w") ? 1 : 0)
    );
    if (direction.lengthSq() > 0) {
      direction.normalize().applyQuaternion(this.camera.quaternion);
      const speed = Math.max(.5, this.camera.position.distanceTo(this.controls.target) * .55) * Math.min(deltaSeconds, .05);
      direction.multiplyScalar(speed);
      this.camera.position.add(direction);
      this.controls.target.add(direction);
    }
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
    if (!this.firstFrameRendered) {
      this.firstFrameRendered = true;
      this.host.dispatchEvent(new Event("nova:first-frame"));
    }
    this.frames++;
    this.fpsElapsed += deltaSeconds;
    if (this.fpsElapsed >= .5) {
      if (this.fpsElement) {
        const fps = Math.round(this.frames / this.fpsElapsed);
        this.fpsElement.textContent = `FPS ${fps}`;
        this.fpsElement.classList.toggle("fps-low", fps < 30);
        this.fpsElement.classList.toggle("fps-good", fps >= 50);
      }
      this.frames = 0;
      this.fpsElapsed = 0;
    }
  }

  dispose(): void {
    this.observer.disconnect();
    this.controls.dispose();
    this.renderer.domElement.removeEventListener("keydown", this.keyDown);
    window.removeEventListener("keyup", this.keyUp);
    window.removeEventListener("blur", this.clearKeys);
    this.pressedKeys.clear();
    this.cosmicCatalog.dispose();
    this.deepFieldTexture?.dispose();
    this.scene.traverse((object) => {
      const mesh = object as THREE.Mesh;
      if (mesh.geometry) mesh.geometry.dispose();
      if (mesh.material) (Array.isArray(mesh.material) ? mesh.material : [mesh.material]).forEach((m) => m.dispose());
    });
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}