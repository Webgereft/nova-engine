export interface ResourceBudget { maxTextures: number; maxGeometryBytes: number; maxParticles: number; maxDrawCalls: number; }
export const RESOURCE_BUDGETS: Record<"mobile"|"desktop"|"ultra", ResourceBudget> = {
 mobile:{maxTextures:32,maxGeometryBytes:48*1024*1024,maxParticles:12000,maxDrawCalls:120},
 desktop:{maxTextures:96,maxGeometryBytes:256*1024*1024,maxParticles:60000,maxDrawCalls:500},
 ultra:{maxTextures:192,maxGeometryBytes:768*1024*1024,maxParticles:180000,maxDrawCalls:1200}
};
export function withinBudget(used: ResourceBudget, budget: ResourceBudget): boolean {
 return used.maxTextures<=budget.maxTextures && used.maxGeometryBytes<=budget.maxGeometryBytes && used.maxParticles<=budget.maxParticles && used.maxDrawCalls<=budget.maxDrawCalls;
}