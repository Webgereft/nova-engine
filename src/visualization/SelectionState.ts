export class SelectionState<T extends {id:string}>{
 private currentId:string|null=null;
 constructor(private readonly items:readonly T[]){}
 select(id:string|null):T|null{this.currentId=id;return this.current;}
 get current():T|null{return this.items.find(item=>item.id===this.currentId)??null;}
 get id():string|null{return this.currentId;}
 clear():void{this.currentId=null;}
}
