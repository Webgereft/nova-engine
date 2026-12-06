export type BootStep="host"|"renderer"|"scene"|"camera"|"assets"|"controls"|"loop";
export const SCENE_BOOT_ORDER:readonly BootStep[]=["host","renderer","scene","camera","assets","controls","loop"];
export function nextBootStep(completed:readonly BootStep[]):BootStep|null{return SCENE_BOOT_ORDER.find(s=>!completed.includes(s))??null;}
export function bootSequenceComplete(completed:readonly BootStep[]):boolean{return SCENE_BOOT_ORDER.every(s=>completed.includes(s));}