/** Framework-agnostic single/multi selection model for catalogs and scene objects. */
export class SelectionModel<T extends string>{
 private selected=new Set<T>();
 select(id:T):void{this.selected.clear();this.selected.add(id);}
 toggle(id:T):void{this.selected.has(id)?this.selected.delete(id):this.selected.add(id);}
 clear():void{this.selected.clear();}
 has(id:T):boolean{return this.selected.has(id);}
 get values():readonly T[]{return[...this.selected];}
 get primary():T|null{return this.values[0]??null;}
}
