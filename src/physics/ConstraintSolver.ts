export interface ScalarConstraint {value:number;target:number;stiffness:number;}
/** Iterative relaxation for simple scalar constraints; returns residual history. */
export function solveScalarConstraints(constraints:ScalarConstraint[],iterations=12):number[]{
 if(iterations<1||constraints.some(c=>c.stiffness<0||c.stiffness>1))throw new RangeError("Iterations must be positive and stiffness in [0,1].");
 const history:number[]=[];
 for(let i=0;i<iterations;i++){let residual=0;for(const c of constraints){const error=c.target-c.value;c.value+=error*c.stiffness;residual=Math.max(residual,Math.abs(error));}history.push(residual);}
 return history;
}
