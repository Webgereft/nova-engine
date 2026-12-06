export type SceneLayer="background"|"deep-space"|"celestial-bodies"|"orbits"|"labels"|"ui";
export const DEFAULT_LAYER_ORDER:readonly SceneLayer[]=["background","deep-space","celestial-bodies","orbits","labels","ui"];
export function layerEnabled(layer:SceneLayer,enabled:readonly SceneLayer[]):boolean{return enabled.includes(layer);}
export function layerOrder(layer:SceneLayer,order:readonly SceneLayer[]=DEFAULT_LAYER_ORDER):number{return order.indexOf(layer);}