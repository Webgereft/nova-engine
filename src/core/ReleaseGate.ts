export interface ReleaseGate { typecheck:boolean; build:boolean; tests:boolean; assetsValidated:boolean; renderSmokeTest:boolean; accessibility:boolean; }
export function releaseGatePassed(g:ReleaseGate):boolean { return Object.values(g).every(Boolean); }
export function releaseGateFailures(g:ReleaseGate):string[] { return Object.entries(g).filter(([,ok])=>!ok).map(([name])=>name); }