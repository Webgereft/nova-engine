export interface SearchDocument{id:string;title:string;description?:string;keywords?:string[];category?:string;}
/** Lightweight in-memory search index for catalog entries. */
export class SearchIndex{
 private docs=new Map<string,SearchDocument>();
 add(doc:SearchDocument):void{if(!doc.id||!doc.title)throw new Error("Document id and title required.");this.docs.set(doc.id,doc);}
 remove(id:string):boolean{return this.docs.delete(id);}
 search(query:string,limit=20):SearchDocument[]{const q=query.trim().toLowerCase();if(!q)return[];return[...this.docs.values()].map(d=>({d,score:[d.title,d.description??"",...(d.keywords??[]),d.category??""].join(" ").toLowerCase().includes(q)?1:0})).filter(x=>x.score).slice(0,Math.max(0,limit)).map(x=>x.d);}
 get size():number{return this.docs.size;}
}
