import * as THREE from "three";
/** Toggle named render layers using Three.js object visibility. */
export class SceneLayerManager{
 private layers=new Map<string,THREE.Object3D[]>();
 register(name:string,objects:THREE.Object3D[]):void{if(!name.trim())throw new Error("Layer name required.");this.layers.set(name,[...objects]);}
 setVisible(name:string,visible:boolean):void{const list=this.layers.get(name);if(!list)throw new Error("Unknown layer: "+name);for(const o of list)o.visible=visible;}
 isVisible(name:string):boolean{const list=this.layers.get(name);return!!list?.every(o=>o.visible);}
 names():string[]{return[...this.layers.keys()];}
}
