/** Track disposable Three.js-like resources without depending on renderer implementation. */
export interface DisposableResource{dispose():void;}
export class ResourceTracker{
 private resources=new Set<DisposableResource>();
 track<T extends DisposableResource>(resource:T):T{this.resources.add(resource);return resource;}
 release(resource:DisposableResource):void{if(this.resources.delete(resource))resource.dispose();}
 disposeAll():void{for(const r of this.resources)r.dispose();this.resources.clear();}
 get size():number{return this.resources.size;}
}
