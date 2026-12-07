import * as THREE from "three";
import { Engine } from "./core/Engine";
import { Renderer } from "./rendering/Renderer";
import { SolarSystem } from "./astronomy/SolarSystem";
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
const nasaModeButton = document.querySelector<HTMLButtonElement>("#nasa-mode-toggle");
const nasaEyesFrame = document.querySelector<HTMLIFrameElement>("#nasa-eyes-frame");
if (!host || !info || !list || !pauseButton || !resetButton || !speedInput || !speedValue || !simTime || !simState || !bodySearch || !bodyEmpty || !zoomIn || !zoomOut || !zoomHome || !nasaModeButton || !nasaEyesFrame) {
  throw new Error("NOVA ENGINE: required application elements are missing.");
}

const engine = new Engine();
const view = new Renderer(host);
const solarSystem = new SolarSystem();
view.scene.add(solarSystem.group);
const physics = new PhysicsRenderBridge(createEarthSunDemo(), solarSystem);
const cosmicClock = new CosmicClock();
let timeScale = 1;
let paused = false;
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

engine.add({
  update(delta) {
    cosmicClock.setSpeed(timeScale);
    if (!paused) {
      cosmicClock.update(delta);
      simTime.textContent = cosmicClock.format();
      solarSystem.update(delta, timeScale);
      physics.update(delta, timeScale);
    }
  }
});
engine.add(view);

function focusBody(object: THREE.Object3D, radius = 1): void {
  const target = object.getWorldPosition(new THREE.Vector3());
  const direction = view.camera.position.clone().sub(view.controls.target).normalize();
  const distance = Math.max(radius * 5, 8);
  view.controls.target.copy(target);
  view.camera.position.copy(target).addScaledVector(direction, distance);
  view.controls.update();
}

function selectBody(name: string): void {
  list!.querySelectorAll<HTMLButtonElement>(".body-item").forEach((button) => {
    const active = button.dataset.bodyName === name;
    button.classList.toggle("selected", active);
    button.setAttribute("aria-pressed", String(active));
  });
}
function showBody(name: string, type: string, description: string, symbol: string, stats = ""): void {
  info!.innerHTML = `<div class="object-symbol">${symbol}</div><h1>${name}</h1><div class="object-type">${type}</div><p>${description}</p>${stats}`;
}
const entries = [
  { name: "Sun", type: "Star · G2V", description: "The star at the center of our Solar System. Its gravity governs the orbits of the planets.", symbol: "☉" },
  ...solarSystem.bodies.map(({ definition }) => ({ name: definition.name, type: definition.type, description: definition.description, symbol: "●" }))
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
    const stats = body ? `<div class="object-stats"><div><span>SCENE ORBIT</span><strong>${body.definition.orbitRadius.toFixed(1)} units</strong></div><div><span>ORBIT PERIOD</span><strong>${body.definition.orbitPeriod} years</strong></div><div><span>MODEL RADIUS</span><strong>${body.definition.radius.toFixed(2)} units</strong></div></div>` : "";
    selectBody(entry.name);
    showBody(entry.name, entry.type, entry.description, entry.symbol, stats);
    if (body) focusBody(body.mesh, body.definition.radius);
    else focusBody(solarSystem.sun, 2.8);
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
  const hits = raycaster.intersectObjects([solarSystem.sun, ...solarSystem.bodies.map((body) => body.mesh)], false);
  if (!hits.length) return;
  const entry = entries.find((item) => item.name === hits[0].object.name);
  if (entry) {
    selectBody(entry.name);
    const body = solarSystem.bodies.find((item) => item.definition.name === entry.name);
    const stats = body ? `<div class="object-stats"><div><span>SCENE ORBIT</span><strong>${body.definition.orbitRadius.toFixed(1)} units</strong></div><div><span>ORBIT PERIOD</span><strong>${body.definition.orbitPeriod} years</strong></div><div><span>MODEL RADIUS</span><strong>${body.definition.radius.toFixed(2)} units</strong></div></div>` : "";
    showBody(entry.name, entry.type, entry.description, entry.symbol, stats);
    if (body) focusBody(body.mesh, body.definition.radius);
    else focusBody(solarSystem.sun, 2.8);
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
nasaModeButton.addEventListener("click", () => {
  const enabled = nasaEyesFrame.hidden;
  nasaEyesFrame.hidden = !enabled;
  host.hidden = enabled;
  document.querySelector(".legend")?.toggleAttribute("hidden", enabled);
  document.querySelector(".scene-zoom")?.toggleAttribute("hidden", enabled);
  nasaModeButton.textContent = enabled ? "← RETURN TO NOVA ENGINE" : "↗ SWITCH TO NASA EYES · REAL DATA";
  const sceneLabel = document.querySelector(".scene-label");
  if (sceneLabel) sceneLabel.querySelector("span")!.textContent = enabled ? "NASA JPL REAL-DATA SIMULATION" : "LIVE SIMULATION";
});
zoomHome.addEventListener("click", () => {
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
const startupOverlay = document.querySelector<HTMLElement>("#startup-overlay");
if (startupOverlay) { startupOverlay.dataset.ready = "true"; startupOverlay.remove(); }
window.addEventListener("beforeunload", () => { engine.dispose(); solarSystem.dispose(); }, { once: true });
