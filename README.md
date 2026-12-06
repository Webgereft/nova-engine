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

## Project structure

- `src/core`: engine lifecycle
- `src/rendering`: Three.js renderer and camera
- `src/astronomy`: solar-system scene and orbital visualization
- `src/styles`: application styling
