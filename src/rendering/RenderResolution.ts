export interface RenderResolutionConfig {
  maxPixelRatio: number;
  mobilePixelRatio: number;
  maxRenderPixels: number;
}

/** Framebuffer budget prevents high-DPI displays from exhausting GPU memory. */
export const DEFAULT_RENDER_RESOLUTION: RenderResolutionConfig = {
  maxPixelRatio: 2.5,
  mobilePixelRatio: 1.35,
  maxRenderPixels: 16_777_216
};

export function rendererPixelRatio(
  devicePixelRatio: number,
  mobile: boolean,
  config: RenderResolutionConfig = DEFAULT_RENDER_RESOLUTION
): number {
  const hardwareRatio = Number.isFinite(devicePixelRatio) ? Math.max(1, devicePixelRatio) : 1;
  return Math.min(hardwareRatio, mobile ? config.mobilePixelRatio : config.maxPixelRatio);
}

export function renderResolution(
  width: number,
  height: number,
  requestedPixelRatio: number,
  config: RenderResolutionConfig = DEFAULT_RENDER_RESOLUTION
): { width: number; height: number; pixelRatio: number; pixelCount: number } {
  const w = Math.max(1, Math.floor(width));
  const h = Math.max(1, Math.floor(height));
  const requested = Math.max(.5, Math.min(3, requestedPixelRatio));
  const budgetRatio = Math.sqrt(config.maxRenderPixels / (w * h));
  const ratio = Math.max(.5, Math.min(requested, budgetRatio));
  return { width: w, height: h, pixelRatio: ratio, pixelCount: Math.round(w * h * ratio * ratio) };
}
