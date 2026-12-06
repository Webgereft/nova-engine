export interface SceneCullItem { id:string; distance:number; radius:number; maxDistance:number; }
export function visibleByDistance(i:SceneCullItem):boolean{return Number.isFinite(i.distance)&&i.distance>=0&&i.distance-i.radius<=i.maxDistance;}
export function cullSceneItems(items:readonly SceneCullItem[]):string[]{return items.filter(visibleByDistance).map(i=>i.id);}