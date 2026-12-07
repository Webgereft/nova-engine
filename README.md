# NOVA ENGINE

A modular browser-based 3D astronomy engine powering **COSMOS INFINITY**.

## Build 001 — 0.1.0

- Three.js renderer with orbit camera controls
- Procedural star field
- Sun and eight stylized planets
- Simplified orbital animation
- Object inspector, pause/resume, reset, and time-scale controls

> Educational visualization only: planet sizes, distances, lighting, and orbital rates are intentionally adjusted for visibility. This is not a scale-accurate or ephemeris-grade simulator.

## Requirements

Node.js 20.19+ or 22.12+, and npm.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## GitHub Pages

In repository settings, open **Pages → Build and deployment** and select **GitHub Actions** as the source. The workflow in `.github/workflows/deploy.yml` builds and deploys the `dist` directory.

## Physics module (Build 002)

The `src/physics` module provides Newtonian N-body gravity and a velocity-Verlet integrator. Its unit convention is AU, solar masses, and Julian years, with `G = 4π²`. It includes optional gravitational softening and a center-of-mass-frame Sun–Earth example:

```ts
import { createEarthSunDemo } from "./physics";

const simulation = createEarthSunDemo();
simulation.step(1 / 365.25); // advance one day
const bodies = simulation.getSnapshot();
console.log(simulation.totalEnergy(), bodies);
```

This physics module is currently a standalone simulation layer. The visual planets still use the simplified orbital animation in `SolarSystem`; coupling the physics state to the renderer is a later integration step.

## Planet rendering (Build 003)

The solar-system scene now uses high-detail equirectangular planetary surface maps from Solar System Scope (based on NASA imagery and elevation data) for the Sun, Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, and Neptune. The engine attempts to load them asynchronously from the Solar System Scope texture library; if a download fails, its procedural canvas texture remains as an offline fallback. The Sun now uses a mapped surface and a soft GPU-friendly corona bloom. Earth keeps its separate cloud shell and atmospheric rim; Saturn uses a high-resolution ring transparency map when available, with procedural banding as fallback.

**Texture attribution:** Solar System Scope / INOVE, https://www.solarsystemscope.com/textures/ — textures distributed under CC BY 4.0. Include attribution and the license link when redistributing these assets. These global maps are visual reconstructions based on spacecraft imagery and elevation data; some regions are interpolated or artistically enhanced, and they are not intended for scientific analysis. The external texture host must be reachable for the photorealistic maps to load.

## Project structure

- `src/core`: engine lifecycle
- `src/rendering`: Three.js renderer and camera
- `src/astronomy`: solar-system scene and orbital visualization
- `src/styles`: application styling
