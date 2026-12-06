/** In-memory TTL cache; storage and network policy remain with the app. */
export class CatalogCache<T>{
 private values=new Map<string,{value:T;expires:number}>();
 constructor(private ttlMs=300000){if(ttlMs<0)throw new RangeError("TTL must be nonnegative.");}
 set(key:string,value:T,now=Date.now()):void{this.values.set(key,{value,expires:now+this.ttlMs});}
 get(key:string,now=Date.now()):T|undefined{const x=this.values.get(key);if(!x)return undefined;if(now>x.expires){this.values.delete(key);return undefined;}return x.value;}
 clear():void{this.values.clear();}
}
