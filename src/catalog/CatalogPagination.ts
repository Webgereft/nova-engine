export interface Page<T>{items:T[];page:number;pageSize:number;total:number;pageCount:number;}
export function paginate<T>(items:T[],page=0,pageSize=25):Page<T>{
 if(!Number.isInteger(page)||page<0||!Number.isInteger(pageSize)||pageSize<1)throw new RangeError("Page must be >=0 and page size >=1.");
 const pageCount=Math.ceil(items.length/pageSize),safePage=pageCount?Math.min(page,pageCount-1):0;
 return{items:items.slice(safePage*pageSize,(safePage+1)*pageSize),page:safePage,pageSize,total:items.length,pageCount};
}
