/**
 * Google Maps Platform Photorealistic 3D Tiles viewer.
 *
 * Google imagery is rendered directly through Google's supported Map Tiles API.
 * This module deliberately does not download, extract, cache, or convert Google
 * imagery into a Three.js texture. A restricted API key and billing-enabled
 * Google Cloud project are required by the provider.
 */
type CesiumViewer = {
  scene: { primitives: { add: (tileset: unknown) => unknown }; globe: { show: boolean } };
  destroy: () => void;
};
type CesiumNamespace = {
  Viewer: new (container: HTMLElement, options: Record<string, unknown>) => CesiumViewer;
  Cesium3DTileset: { fromUrl: (url: string, options?: Record<string, unknown>) => Promise<unknown> };
};
declare global {
  interface Window { Cesium?: CesiumNamespace; }
}

const CESIUM_SCRIPT = "https://cesium.com/downloads/cesiumjs/releases/1.130/Build/Cesium/Cesium.js";
const CESIUM_CSS = "https://cesium.com/downloads/cesiumjs/releases/1.130/Build/Cesium/Widgets/widgets.css";

function loadCesium(): Promise<CesiumNamespace> {
  if (window.Cesium) return Promise.resolve(window.Cesium);
  return new Promise((resolve, reject) => {
    if (!document.querySelector<HTMLLinkElement>('link[data-nova-cesium-css]')) {
      const css = document.createElement("link");
      css.rel = "stylesheet";
      css.href = CESIUM_CSS;
      css.dataset.novaCesiumCss = "true";
      document.head.append(css);
    }
    const existing = document.querySelector<HTMLScriptElement>('script[data-nova-cesium-script]');
    if (existing) {
      existing.addEventListener("load", () => window.Cesium ? resolve(window.Cesium) : reject(new Error("CesiumJS loaded but its global API is unavailable.")), { once: true });
      existing.addEventListener("error", () => reject(new Error("CesiumJS CDN could not be loaded.")), { once: true });
      return;
    }
    const script = document.createElement("script");
    script.src = CESIUM_SCRIPT;
    script.async = true;
    script.dataset.novaCesiumScript = "true";
    script.onload = () => window.Cesium ? resolve(window.Cesium) : reject(new Error("CesiumJS loaded but its global API is unavailable."));
    script.onerror = () => reject(new Error("CesiumJS CDN could not be loaded."));
    document.head.append(script);
  });
}

export class GooglePhotorealisticEarth {
  private viewer?: CesiumViewer;
  constructor(private readonly container: HTMLElement, private readonly apiKey: string) {}

  async start(): Promise<void> {
    if (!this.apiKey.trim()) throw new Error("Google Maps Platform API key is missing. Configure VITE_GOOGLE_MAPS_API_KEY.");
    const Cesium = await loadCesium();
    this.viewer = new Cesium.Viewer(this.container, {
      animation: false,
      timeline: false,
      baseLayerPicker: false,
      geocoder: false,
      homeButton: true,
      sceneModePicker: false,
      navigationHelpButton: false,
      fullscreenButton: false,
      infoBox: false,
      selectionIndicator: false,
      globe: false,
      requestRenderMode: true,
      showCreditsOnScreen: true
    });
    this.viewer.scene.globe.show = false;
    const tiles = await Cesium.Cesium3DTileset.fromUrl(
      `https://tile.googleapis.com/v1/3dtiles/root.json?key=${encodeURIComponent(this.apiKey)}`,
      { showCreditsOnScreen: true }
    );
    this.viewer.scene.primitives.add(tiles);
  }

  dispose(): void {
    this.viewer?.destroy();
    this.viewer = undefined;
  }
}
