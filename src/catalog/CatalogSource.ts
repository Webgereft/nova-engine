export interface CatalogSourceMetadata{id:string;name:string;url?:string;license?:string;attributionRequired:boolean;updatedAt?:string;}
/** Keep source/credit metadata alongside astronomy datasets for transparent attribution. */
export function validateCatalogSource(s:CatalogSourceMetadata):CatalogSourceMetadata{
 if(!s.id.trim()||!s.name.trim())throw new Error("Source id and name required.");
 if(s.url&& !/^https?:\/\//i.test(s.url))throw new Error("Source URL must use HTTP or HTTPS.");
 return{...s};
}
