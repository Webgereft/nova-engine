export type SceneLayer="stars"|"planets"|"moons"|"orbits"|"labels"|"atmospheres"|"rings"|"deepSky"|"grid";
export class SceneLayers{
 private visible=new Set<SceneLayer>(["stars","planets","moons","orbits","labels","atmospheres","rings","deepSky"]);
 set(layer:SceneLayer,visible:boolean):void{visible?this.visible.add(layer):this.visible.delete(layer);}
 isVisible(layer:SceneLayer):boolean{return this.visible.has(layer);}
 snapshot():SceneLayer[]{return[...this.visible];}
 reset():void{this.visible=new Set(["stars","planets","moons","orbits","labels","atmospheres","rings","deepSky"]);}
}
