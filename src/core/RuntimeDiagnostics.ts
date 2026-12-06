export interface RuntimeDiagnostics { renderer:string; qualityTier:string; fps:number; frameTimeMs:number; memoryEstimateBytes?:number; warnings:string[]; }
export function diagnosticsSummary(d:RuntimeDiagnostics):string {
 return [`Renderer: ${d.renderer}`,`Quality: ${d.qualityTier}`,`FPS: ${Math.round(d.fps)}`,`Frame: ${d.frameTimeMs.toFixed(1)} ms`,d.memoryEstimateBytes===undefined?"Memory: unavailable":`Memory estimate: ${Math.round(d.memoryEstimateBytes/1048576)} MB`,`Warnings: ${d.warnings.length}`].join("\n");
}