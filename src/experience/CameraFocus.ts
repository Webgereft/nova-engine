export interface FocusTarget{id:string;position:{x:number;y:number;z:number};radius:number;}
export function cameraFocusDistance(target:FocusTarget,fovDegrees=50,margin=1.6):number{
 if(!(target.radius>0)||!(fovDegrees>0&&fovDegrees<179)||!(margin>=1))throw new RangeError("Invalid focus target or camera settings.");
 return target.radius*margin/Math.sin(fovDegrees*Math.PI/360);
}
