export interface MigrationState { current:"webgl"|"webgpu"; webgpuReady:boolean; sceneValidated:boolean; }
export function rendererMigrationTarget(s:MigrationState):"webgl"|"webgpu" { return s.webgpuReady&&s.sceneValidated?"webgpu":"webgl"; }
export function migrationAllowed(s:MigrationState):boolean { return s.webgpuReady&&s.sceneValidated; }