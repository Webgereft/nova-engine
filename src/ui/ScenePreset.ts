export interface ScenePreset{id:string;name:string;camera:{x:number;y:number;z:number};target:{x:number;y:number;z:number};timeScale:number;visibleLayers:string[];}
/** Validate user-shareable view presets before applying them. */
export function validateScenePreset(p:ScenePreset):ScenePreset{
 if(!p.id||!p.name||!Number.isFinite(p.timeScale)||p.timeScale<0)throw new Error("Invalid scene preset metadata.");
 for(const v of [...Object.values(p.camera),...Object.values(p.target)])if(!Number.isFinite(v))throw new Error("Preset coordinates must be finite.");
 return{...p,camera:{...p.camera},target:{...p.target},visibleLayers:[...p.visibleLayers]};
}
