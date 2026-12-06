/** Convert proper motion (mas/year) to angular displacement in radians over elapsed years. */
export function properMotionRadians(masPerYear:number,years:number):number{
 if(!Number.isFinite(masPerYear)||!Number.isFinite(years))throw new RangeError("Inputs must be finite.");
 return masPerYear*years*Math.PI/(180*3600*1000);
}
