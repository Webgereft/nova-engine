import * as THREE from "three";
import { createStarfieldGeometry } from "./ProceduralStarfield";
import { DEFAULT_STARFIELD } from "./StarfieldConfig";

export interface SceneVisualLayer {
  group: THREE.Group;
  update: (deltaSeconds: number) => void;
  dispose: () => void;
}

/**
 * Restrained astronomical background: neutral star points only.
 * Colored synthetic nebula/galaxy particle clouds were removed because they
 * looked like fixed decorative specks rather than real distant objects.
 * Distant stars should remain almost stationary; camera motion creates the
 * natural perspective/parallax instead of arbitrarily animating the stars.
 */
export function createSceneVisualLayer(): SceneVisualLayer {
  const group = new THREE.Group();
  group.name = "NOVA_BACKGROUND_VISUALS";

  const geometry = createStarfieldGeometry({
    ...DEFAULT_STARFIELD,
    count: 2400,
    radius: 420,
    seed: 271
  });
  const material = new THREE.PointsMaterial({
    color: 0xe2e8f0,
    size: 0.72,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.82,
    depthWrite: false
  });
  const stars = new THREE.Points(geometry, material);
  stars.name = "NOVA_NEUTRAL_STARFIELD";
  group.add(stars);

  return {
    group,
    update: (_deltaSeconds) => {
      // No fake drift: background stars are effectively fixed at astronomical distance.
    },
    dispose: () => {
      geometry.dispose();
      material.dispose();
    }
  };
}
