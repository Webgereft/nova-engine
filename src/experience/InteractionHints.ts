export interface InteractionHint{id:string;text:string;input:"mouse"|"touch"|"keyboard"|"any";priority:number;}
export function hintsForInput(hints:InteractionHint[],input:InteractionHint["input"]):InteractionHint[]{
 return hints.filter(h=>h.input==="any"||h.input===input).slice().sort((a,b)=>b.priority-a.priority);
}
