export type NavigationMode="free"|"orbit"|"first-person";
export interface NavigationSettings{mode:NavigationMode;moveSpeed:number;rotateSpeed:number;invertY:boolean;damping:number;}
export const DEFAULT_NAVIGATION:Readonly<NavigationSettings>={mode:"orbit",moveSpeed:1,rotateSpeed:1,invertY:false,damping:.12};
export function validateNavigation(s:NavigationSettings):NavigationSettings{
 if(!(s.moveSpeed>0)||!(s.rotateSpeed>0)||s.damping<0||s.damping>1)throw new RangeError("Invalid navigation settings.");
 return{...s};
}
