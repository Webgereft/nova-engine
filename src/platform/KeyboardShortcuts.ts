export interface Shortcut{key:string;ctrl?:boolean;alt?:boolean;shift?:boolean;description:string;}
/** Normalize shortcut definitions and detect duplicate key combinations. */
export function validateShortcuts(items:Shortcut[]):{valid:Shortcut[];duplicates:string[]}{
 const seen=new Set<string>(),valid:Shortcut[]=[],duplicates:string[]=[];
 for(const s of items){const id=[!!s.ctrl,!!s.alt,!!s.shift,s.key.toLowerCase()].join("+");if(seen.has(id))duplicates.push(id);else{seen.add(id);valid.push(s);}}
 return{valid,duplicates};
}
