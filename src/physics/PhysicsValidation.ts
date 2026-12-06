import type { PhysicsBody } from "./PhysicsBody";

export interface ValidationIssue { bodyId: string; field: string; message: string; }
export function validatePhysicsState(bodies: readonly PhysicsBody[]): ValidationIssue[] {
  const issues: ValidationIssue[]=[];
  const ids=new Set<string>();
  for (const body of bodies) {
    if (!body.id.trim()) issues.push({bodyId:body.id,field:"id",message:"Empty body id."});
    if (ids.has(body.id)) issues.push({bodyId:body.id,field:"id",message:"Duplicate body id."});
    ids.add(body.id);
    if (!Number.isFinite(body.mass) || body.mass<=0) issues.push({bodyId:body.id,field:"mass",message:"Mass must be positive and finite."});
    for (const [field,v] of [["position",body.position],["velocity",body.velocity]] as const) {
      if (![v.x,v.y,v.z].every(Number.isFinite)) issues.push({bodyId:body.id,field,message:"Vector contains non-finite values."});
    }
  }
  return issues;
}
