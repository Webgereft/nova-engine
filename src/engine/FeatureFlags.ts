export type EngineFeature="nbody"|"starfield"|"orbitTrails"|"planetLabels"|"physicsDiagnostics"|"recording"|"exoplanets";
export class FeatureFlags{
 private flags=new Map<EngineFeature,boolean>();
 constructor(defaults:Partial<Record<EngineFeature,boolean>>={}){for(const k of ["nbody","starfield","orbitTrails","planetLabels","physicsDiagnostics","recording","exoplanets"] as EngineFeature[])this.flags.set(k,defaults[k]??true);}
 enabled(feature:EngineFeature):boolean{return this.flags.get(feature)??false;}
 set(feature:EngineFeature,enabled:boolean):void{this.flags.set(feature,enabled);}
 snapshot():Record<EngineFeature,boolean>{return Object.fromEntries(this.flags) as Record<EngineFeature,boolean>;}
}
