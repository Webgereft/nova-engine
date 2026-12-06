/** Estimate orbital ring bounds from a body radius and Roche limit / outer ring radius. */
export function ringBounds(bodyRadius:number,innerRadius:number,outerRadius:number):{inner:number;outer:number}{
 if(!(bodyRadius>0)||innerRadius<bodyRadius||outerRadius<=innerRadius)throw new RangeError("Ring radii must be ordered outside body radius.");
 return{inner:innerRadius,outer:outerRadius};
}
export function ringParticleOrbitSpeed(mu:number,radius:number):number{
 if(!(mu>0)||!(radius>0))throw new RangeError("mu and radius must be positive.");
 return Math.sqrt(mu/radius);
}
