import * as THREE from "three";
import { Engine } from "./core/Engine";
import { Renderer } from "./rendering/Renderer";
import { SolarSystem, MOON_CATALOG } from "./astronomy/SolarSystem";
import { GooglePhotorealisticEarth } from "./earth/GooglePhotorealisticTiles";
import { PHYSICAL_CATALOG } from "./astronomy/PhysicalCatalog";
import { jplApproximatePosition, jplApproximateSemiMajorAxisAU, jplApproximateNominalError } from "./astronomy/JPLApproximatePositions";
import { EarthRoadOverlay } from "./astronomy/EarthRoadOverlay";
import { COSMIC_CATALOG } from "./astronomy/CosmicCatalog";
import { createEarthSunDemo } from "./physics/createEarthSunDemo";
import { PhysicsRenderBridge } from "./physics/PhysicsRenderBridge";
import { CosmicClock } from "./time/CosmicClock";
import "./styles/main.css";

const host = document.querySelector<HTMLElement>("#viewport");
const info = document.querySelector<HTMLElement>("#object-info");
const list = document.querySelector<HTMLElement>("#body-list");
const pauseButton = document.querySelector<HTMLButtonElement>("#pause-btn");
const resetButton = document.querySelector<HTMLButtonElement>("#reset-btn");
const speedInput = document.querySelector<HTMLInputElement>("#speed");
const speedValue = document.querySelector<HTMLElement>("#speed-value");
const simTime = document.querySelector<HTMLElement>("#sim-time");
const simState = document.querySelector<HTMLElement>("#sim-state");
const bodySearch = document.querySelector<HTMLInputElement>("#body-search");
const bodyEmpty = document.querySelector<HTMLElement>("#body-empty");
const zoomIn = document.querySelector<HTMLButtonElement>("#zoom-in");
const zoomOut = document.querySelector<HTMLButtonElement>("#zoom-out");
const zoomHome = document.querySelector<HTMLButtonElement>("#zoom-home");

if (!host || !info || !list || !pauseButton || !resetButton || !speedInput || !speedValue || !simTime || !simState || !bodySearch || !bodyEmpty || !zoomIn || !zoomOut || !zoomHome) {
  throw new Error("NOVA ENGINE: required application elements are missing.");
}

const engine = new Engine();
const view = new Renderer(host);

// Optional Google Maps Platform 3D Earth mode. Google content is rendered by
// Cesium directly under provider terms; it is never converted into local maps.
const googleEarthKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? "";
const sceneWrap = host.parentElement;
const googleEarthButton = document.createElement("button");
googleEarthButton.type = "button";
googleEarthButton.className = "control-btn";
googleEarthButton.textContent = "Google 3D Earth";
googleEarthButton.title = googleEarthKey
  ? "Open Google's photorealistic 3D Earth tiles"
  : "Set VITE_GOOGLE_MAPS_API_KEY to enable Google 3D Earth";
googleEarthButton.style.position = "absolute";
googleEarthButton.style.top = "14px";
googleEarthButton.style.right = "14px";
googleEarthButton.style.zIndex = "20";
googleEarthButton.style.background = "rgba(10,18,38,.92)";
googleEarthButton.style.color = "#dbeafe";
googleEarthButton.style.border = "1px solid rgba(120,160,230,.45)";
sceneWrap?.append(googleEarthButton);
const googleEarthContainer = document.createElement("div");
googleEarthContainer.id = "google-photorealistic-earth";
googleEarthContainer.style.position = "absolute";
googleEarthContainer.style.inset = "0";
googleEarthContainer.style.zIndex = "10";
googleEarthContainer.style.display = "none";
googleEarthContainer.style.background = "#020617";
sceneWrap?.append(googleEarthContainer);
const googleEarth = new GooglePhotorealisticEarth(googleEarthContainer, googleEarthKey);
let googleEarthMode = false;
googleEarthButton.addEventListener("click", async () => {
  if (googleEarthMode) {
    googleEarthMode = false;
    googleEarth.dispose();
    googleEarthContainer.style.display = "none";
    view.renderer.domElement.style.display = "";
    googleEarthButton.textContent = "Google 3D Earth";
    return;
  }
  googleEarthButton.disabled = true;
  googleEarthButton.textContent = "Loading Google Earth…";
  try {
    await googleEarth.start();
    googleEarthMode = true;
    view.renderer.domElement.style.display = "none";
    googleEarthContainer.style.display = "block";
    googleEarthButton.textContent = "Back to Solar System";
  } catch (error) {
    googleEarth.dispose();
    googleEarthButton.textContent = "Google 3D Earth";
    const message = error instanceof Error ? error.message : String(error);
    showBody("Google 3D Earth unavailable", "MAP TILE VIEWER", message, "🌍");
  } finally {
    googleEarthButton.disabled = false;
  }
});
const mobileGraphics = window.matchMedia("(max-width: 700px)").matches;
const solarSystem = new SolarSystem({
  // Keep the full 4K set for desktop; on mobile prioritize a 4K Earth map only
  // when the GPU supports it, limiting memory pressure from all other bodies.
  prefer4K: view.renderer.capabilities.maxTextureSize >= 4096,
  highResolutionBodies: mobileGraphics ? ["Earth"] : ["Mercury", "Venus", "Earth", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto", "Ceres"],
  maxAnisotropy: view.renderer.capabilities.getMaxAnisotropy(),
  maxTextureSize: view.renderer.capabilities.maxTextureSize
});
view.scene.add(solarSystem.group);
const physics = new PhysicsRenderBridge(createEarthSunDemo(), solarSystem);
const earthRoadOverlay = new EarthRoadOverlay();
const cosmicClock = new CosmicClock();
let timeScale = 1;
let paused = false;
let focusedObject: THREE.Object3D | null = null;
let earthRoadMode = false;
let earthRoadRefreshTimer: number | undefined;
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
view.controls.addEventListener("change", () => {
  if (!earthRoadMode) return;
  if (earthRoadRefreshTimer !== undefined) window.clearTimeout(earthRoadRefreshTimer);
  earthRoadRefreshTimer = window.setTimeout(() => {
    const earth = solarSystem.bodies.find((item) => item.definition.name === "Earth");
    if (!earth) return;
    const earthPosition = earth.mesh.getWorldPosition(new THREE.Vector3());
    if (view.controls.target.distanceTo(earthPosition) < earth.definition.radius * 0.45 && view.camera.position.distanceTo(earthPosition) < 3.2) {
      void loadEarthRoads();
    }
  }, 1100);
});

engine.add({
  update(delta) {
    cosmicClock.setSpeed(timeScale);
    if (!paused) {
      cosmicClock.update(delta);
      simTime.textContent = cosmicClock.format();
      solarSystem.update(delta, timeScale);
      physics.update(delta, timeScale);
    }
    if (focusedObject) {
      const currentFocus = focusedObject.getWorldPosition(new THREE.Vector3());
      const shift = currentFocus.sub(view.controls.target);
      if (shift.lengthSq() > 0) {
        view.controls.target.add(shift);
        view.camera.position.add(shift);
      }
    }
  }
});
engine.add(view);

let focusAnimationFrame = 0;
function focusBody(object: THREE.Object3D, radius = 1): void {
  focusedObject = object;
  cancelAnimationFrame(focusAnimationFrame);
  const target = object.getWorldPosition(new THREE.Vector3());
  const startPosition = view.camera.position.clone();
  const startTarget = view.controls.target.clone();
  const direction = startPosition.clone().sub(startTarget).normalize();
  if (direction.lengthSq() < 0.001) direction.set(0, 0.35, 1).normalize();
  const distance = object.name === "Earth"
    ? 1.65
    : Math.max(radius * 5.2, radius + view.controls.minDistance * 1.8);
  const endPosition = target.clone().addScaledVector(direction, distance);
  const duration = 1400;
  const startTime = performance.now();
  const animateFocus = (now: number): void => {
    const raw = Math.min(1, (now - startTime) / duration);
    const eased = raw * raw * (3 - 2 * raw);
    view.controls.target.lerpVectors(startTarget, target, eased);
    view.camera.position.lerpVectors(startPosition, endPosition, eased);
    view.controls.update();
    if (raw < 1) focusAnimationFrame = requestAnimationFrame(animateFocus);
  };
  focusAnimationFrame = requestAnimationFrame(animateFocus);
}

function catalogObjectName(object: THREE.Object3D): string | undefined {
  let current: THREE.Object3D | null = object;
  while (current) {
    if (entries.some((entry) => entry.name === current!.name)) return current.name;
    current = current.parent;
  }
  return undefined;
}
function selectBody(name: string): void {
  list!.querySelectorAll<HTMLButtonElement>(".body-item").forEach((button) => {
    const active = button.dataset.bodyName === name;
    button.classList.toggle("selected", active);
    button.setAttribute("aria-pressed", String(active));
  });
}
function showBody(name: string, type: string, description: string, symbol: string, stats = ""): void {
  const earthRoadStatus = name === "Earth" ? '<p class="earth-roads-status">Loading road vectors from OpenStreetMap…</p>' : "";
  info!.innerHTML = `<div class="object-symbol">${symbol}</div><h1>${name}</h1><div class="object-type">${type}</div><p>${description}</p>${stats}${earthRoadStatus}`;
}
function planetaryPositionStats(body: typeof solarSystem.bodies[number]): string {
  const name = body.definition.name;
  const axisAU = jplApproximateSemiMajorAxisAU(name);
  const position = jplApproximatePosition(name, solarSystem.ephemerisDate);
  const error = jplApproximateNominalError(name);
  const physical = PHYSICAL_CATALOG[name];
  const date = solarSystem.ephemerisDate.toISOString().replace("T", " ").slice(0, 19) + " UTC";
  const provenance = axisAU && position
    ? `<div><span>POSITION SOURCE</span><strong>JPL SSD · Approximate Kepler</strong></div><div><span>EPHEMERIS EPOCH</span><strong>${date}</strong></div><div><span>REFERENCE FRAME</span><strong>J2000 mean ecliptic</strong></div><div><span>SEMIMAJOR AXIS</span><strong>${axisAU.toFixed(6)} AU</strong></div><div><span>HELIOCENTRIC XYZ</span><strong>${position.x.toFixed(6)}, ${position.y.toFixed(6)}, ${position.z.toFixed(6)} AU</strong></div><div><span>RANGE</span><strong>${position.length().toFixed(6)} AU</strong></div><div><span>JPL NOMINAL ERRORS</span><strong>λ ${error?.longitudeArcsec}″ · φ ${error?.latitudeArcsec}″ · range ${error?.distance1000Km}×1000 km</strong></div><div><span>SCENE SCALE</span><strong>Uniform AU scaling</strong></div>`
    : `<div><span>POSITION SOURCE</span><strong>Legacy schematic orbit · not JPL</strong></div><div><span>VISUAL SCALE</span><strong>Not physically proportional</strong></div>`;
  const physicalInfo = physical
    ? `<div><span>MEAN RADIUS</span><strong>${physical.meanRadiusKm.toLocaleString()} km</strong></div><div><span>MASS</span><strong>${physical.massKg.toExponential(4)} kg</strong></div><div><span>MEAN DENSITY</span><strong>${physical.meanDensityKgM3.toLocaleString()} kg/m³</strong></div><div><span>SIDEREAL ROTATION</span><strong>${physical.siderealRotationDays} days</strong></div><div><span>AXIAL TILT</span><strong>${physical.axialTiltDeg ?? "n/a"}°</strong></div><div><span>EQUATORIAL GRAVITY</span><strong>${physical.equatorialGravityMS2 ?? "n/a"} m/s²</strong></div><div><span>MEAN TEMPERATURE</span><strong>${physical.meanTemperatureC ?? "n/a"} °C</strong></div>`
    : "";
  const earthNote = name === "Earth" ? '<p class="ephemeris-note">JPL Table 1 gives the Earth–Moon barycenter, not Earth geocenter. Earth’s offset around that barycenter is not modeled here.</p>' : "";
  const accuracyNote = axisAU
    ? '<p class="ephemeris-note">JPL approximate elements, fit valid 1800–2050; nominal errors are from JPL’s page. This is not a full Horizons/DE ephemeris. UTC uses a modern approximate TT/TDB offset. Scene body sizes are exaggerated; distances use one uniform AU scale.</p>'
    : '<p class="ephemeris-note">Pluto and Ceres are still shown on legacy schematic orbits; current position is not claimed to be a JPL ephemeris.</p>';
  return `<div class="object-stats"><div><span>ORBIT PERIOD</span><strong>${physical?.orbitalPeriodYears ?? body.definition.orbitPeriod} years</strong></div><div><span>MODEL RADIUS</span><strong>${body.definition.radius.toFixed(2)} scene units · exaggerated</strong></div>${provenance}${physicalInfo}</div>${earthNote}${accuracyNote}`;
}
function sunPositionStats(): string {
  return `<div class="object-stats"><div><span>CLASS</span><strong>G2V · main-sequence star</strong></div><div><span>MEAN RADIUS</span><strong>695,700 km</strong></div><div><span>MASS</span><strong>1.9885 × 10³⁰ kg</strong></div><div><span>EFFECTIVE TEMPERATURE</span><strong>5,772 K</strong></div><div><span>AGE</span><strong>~4.57 billion years</strong></div><div><span>LUMINOSITY</span><strong>~3.828 × 10²⁶ W</strong></div><div><span>ROTATION</span><strong>~25 days at equator; differential</strong></div><div><span>SCENE MODEL</span><strong>Fixed heliocentric origin</strong></div></div><p class="ephemeris-note">The Sun is fixed at scene origin in this heliocentric visualization; its real motion around the Solar System barycenter is not modeled. Visual radius and glow are not to scale.</p>`;
}
function cosmicPositionStats(name: string): string {
  const item = COSMIC_CATALOG.find((object) => object.name === name);
  if (!item) return "";
  return `<div class="object-stats"><div><span>OBJECT CLASS</span><strong>${item.type}</strong></div><div><span>CATALOG DISTANCE</span><strong>${item.distanceLy.toLocaleString()} light-years</strong></div><div><span>CATALOG RA</span><strong>${item.raDeg.toFixed(2)}°</strong></div><div><span>CATALOG DEC</span><strong>${item.decDeg.toFixed(2)}°</strong></div><div><span>MODEL SIZE</span><strong>${item.size} scene units · illustrative</strong></div><div><span>POSITION SOURCE</span><strong>Static catalog coordinates</strong></div></div><p class="ephemeris-note">Deep-space objects are placed with approximate catalog RA/Dec and distance; proper motion, parallax, exact coordinate epoch and live Gaia/JPL updates are not applied. Their distance is logarithmically compressed to fit the 3D view.</p>`;
}
function moonPositionStats(name: string): string {
  const moon = MOON_CATALOG.find((item) => item.name === name);
  if (!moon) return "";
  return `<div class="object-stats"><div><span>PARENT BODY</span><strong>${moon.parent}</strong></div><div><span>ORBIT PERIOD</span><strong>${moon.orbitPeriodDays} days</strong></div><div><span>MODEL ORBIT RADIUS</span><strong>${moon.orbitRadius} scene units · exaggerated</strong></div><div><span>MODEL RADIUS</span><strong>${moon.radius} scene units · exaggerated</strong></div><div><span>POSITION SOURCE</span><strong>Schematic circular satellite orbit</strong></div></div><p class="ephemeris-note">Current orbital phase, eccentricity, inclination, libration and barycentric motion are not fetched from JPL Horizons. Visual radii are exaggerated and Pluto–Charon barycentric motion is simplified.</p>`;
}
async function loadEarthRoads(): Promise<void> {
  const earth = solarSystem.bodies.find((item) => item.definition.name === "Earth");
  if (!earth) return;
  const status = await earthRoadOverlay.loadVisibleArea(earth.mesh, view.camera);
  const statusElement = info!.querySelector<HTMLElement>(".earth-roads-status");
  if (statusElement) statusElement.textContent = status;
}
const entries = [
  { name: "Sun", type: "Star · G2V", description: "The star at the center of our Solar System. Its gravity governs the orbits of the planets.", symbol: "☉" },
  ...solarSystem.bodies.map(({ definition }) => ({ name: definition.name, type: definition.type, description: definition.description, symbol: definition.type === "Dwarf planet" ? "◌" : "●" })),
  ...MOON_CATALOG.filter((moon) => solarSystem.bodies.some((body) => body.definition.name === moon.parent)).map((moon) => ({ name: moon.name, type: `Natural satellite · ${moon.parent}`, description: moon.description, symbol: "☾" })),
  ...COSMIC_CATALOG.map((object) => ({ name: object.name, type: object.type, description: object.description, symbol: object.type.toLowerCase().includes("galaxy") ? "✧" : "✦" }))
];
showBody("Solar System", "STELLAR SYSTEM", "Eight planets orbit our star. Select a planet in the scene or from the list to inspect it.", "☉");

for (const entry of entries) {
  const button = document.createElement("button");
  button.className = "body-item";
  button.dataset.bodyName = entry.name;
  button.setAttribute("aria-pressed", "false");
  button.innerHTML = `<span class="body-icon">${entry.symbol}</span><span>${entry.name}</span><span class="body-arrow">↗</span>`;
  button.addEventListener("click", () => {
    const body = solarSystem.bodies.find((item) => item.definition.name === entry.name);
    const stats = body ? planetaryPositionStats(body) : moonPositionStats(entry.name) || (entry.name === "Sun" ? sunPositionStats() : cosmicPositionStats(entry.name));
    selectBody(entry.name);
    showBody(entry.name, entry.type, entry.description, entry.symbol, stats);
    const moon = solarSystem.moons.find((item) => item.name === entry.name);
    const cosmic = view.cosmicCatalog.objects.find((item) => item.name === entry.name);
    if (body) focusBody(body.mesh, body.definition.radius);
    else if (moon) focusBody(moon, 0.25);
    else if (cosmic) focusBody(cosmic, 1);
    else focusBody(solarSystem.sun, 2.8);
    if (entry.name === "Earth") { earthRoadMode = true; void loadEarthRoads(); }
    else { earthRoadMode = false; earthRoadOverlay.clear(); }
  });
  list.appendChild(button);
}
bodySearch.addEventListener("input", () => {
  const query = bodySearch.value.trim().toLowerCase();
  let visibleCount = 0;
  list.querySelectorAll<HTMLButtonElement>(".body-item").forEach((button) => {
    const matches = (button.dataset.bodyName ?? "").toLowerCase().includes(query);
    button.hidden = !matches;
    if (matches) visibleCount++;
  });
  bodyEmpty.hidden = visibleCount > 0;
});

view.renderer.domElement.addEventListener("pointerdown", (event) => {
  const rect = view.renderer.domElement.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointer, view.camera);
  const hits = raycaster.intersectObjects([solarSystem.sun, ...solarSystem.bodies.map((body) => body.mesh), ...solarSystem.moons, ...view.cosmicCatalog.objects], true);
  if (!hits.length) return;
  const hitName = hits.map((hit) => catalogObjectName(hit.object)).find((name) => name !== undefined);
  const entry = entries.find((item) => item.name === hitName);
  if (entry) {
    selectBody(entry.name);
    const body = solarSystem.bodies.find((item) => item.definition.name === entry.name);
    const stats = body ? planetaryPositionStats(body) : moonPositionStats(entry.name);
    showBody(entry.name, entry.type, entry.description, entry.symbol, stats);
    const moon = solarSystem.moons.find((item) => item.name === entry.name);
    const cosmic = view.cosmicCatalog.objects.find((item) => item.name === entry.name);
    if (body) focusBody(body.mesh, body.definition.radius);
    else if (moon) focusBody(moon, 0.25);
    else if (cosmic) focusBody(cosmic, 1);
    else focusBody(solarSystem.sun, 2.8);
    if (entry.name === "Earth") void loadEarthRoads();
  }
});

pauseButton.addEventListener("click", () => {
  paused = !paused;
  simState.textContent = paused ? "PAUSED" : "RUNNING";
  pauseButton.textContent = paused ? "▶ Resume" : "Ⅱ Pause";
  pauseButton.classList.toggle("primary", !paused);
});
resetButton.addEventListener("click", () => {
  solarSystem.reset();
  physics.reset();
  cosmicClock.reset();
  simTime.textContent = cosmicClock.format();
  simState.textContent = paused ? "PAUSED" : "RUNNING";
  view.controls.target.set(0, 0, 0);
  view.camera.position.set(0, 48, 88);
  view.controls.update();
});
speedInput.addEventListener("input", () => {
  timeScale = Number(speedInput.value);
  speedValue.textContent = `${timeScale.toFixed(1)}×`;
});
const zoomCamera = (factor: number): void => {
  const offset = view.camera.position.clone().sub(view.controls.target);
  offset.multiplyScalar(factor);
  const distance = offset.length();
  if (distance < view.controls.minDistance || distance > view.controls.maxDistance) return;
  view.camera.position.copy(view.controls.target).add(offset);
  view.controls.update();
};
zoomIn.addEventListener("click", () => zoomCamera(0.8));
zoomOut.addEventListener("click", () => zoomCamera(1.25));
zoomHome.addEventListener("click", () => {
  focusedObject = null;
  view.controls.target.set(0, 0, 0);
  view.camera.position.set(0, 48, 88);
  view.controls.update();
});
window.addEventListener("keydown", (event) => {
  const target = event.target as HTMLElement | null;
  if (target && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT", "BUTTON"].includes(target.tagName))) return;
  if (event.code === "Space") {
    event.preventDefault();
    pauseButton.click();
  } else if (event.key.toLowerCase() === "r") {
    resetButton.click();
  } else if (event.key === "+" || event.key === "=") {
    zoomIn.click();
  } else if (event.key === "-") {
    zoomOut.click();
  }
});
engine.start();
// Keep the startup overlay until the first animation frame has had a chance to
// render. If WebGL fails during the first frame, index.html can still display
// the startup error instead of leaving a blank viewport.
const startupOverlay = document.querySelector<HTMLElement>("#startup-overlay");
requestAnimationFrame(() => {
  if (startupOverlay && startupOverlay.isConnected) {
    startupOverlay.dataset.ready = "true";
    startupOverlay.remove();
  }
});
window.addEventListener("beforeunload", () => { cancelAnimationFrame(focusAnimationFrame); googleEarth.dispose(); engine.dispose(); earthRoadOverlay.dispose(); solarSystem.dispose(); }, { once: true });
