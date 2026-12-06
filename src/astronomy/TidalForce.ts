/** Relative tidal acceleration scale across a small body: 2 G M r / d^3. */
export function tidalAcceleration(gravConstant:number,primaryMass:number,bodyRadius:number,distance:number):number{
 if(!(gravConstant>0)||!(primaryMass>0)||!(bodyRadius>=0)||!(distance>0))throw new RangeError("Invalid tidal parameters.");
 return 2*gravConstant*primaryMass*bodyRadius/(distance**3);
}
