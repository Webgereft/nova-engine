import type {CelestialObject}from"./CelestialObject";
export class ObjectCatalog{
 private objects=new Map<string,CelestialObject>();
 add(o:CelestialObject):void{if(this.objects.has(o.id))throw new Error("Duplicate catalog id: "+o.id);this.objects.set(o.id,{...o});}
 upsert(o:CelestialObject):void{this.objects.set(o.id,{...o});}
 get(id:string):CelestialObject|undefined{return this.objects.get(id);}
 remove(id:string):boolean{return this.objects.delete(id);}
 all():CelestialObject[]{return[...this.objects.values()];}
 byType(type:CelestialObject["type"]):CelestialObject[]{return this.all().filter(o=>o.type===type);}
 get size():number{return this.objects.size;}
}
