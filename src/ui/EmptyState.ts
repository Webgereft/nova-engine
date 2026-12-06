export interface EmptyStateModel{title:string;message:string;actionLabel?:string;actionId?:string;}
export function emptySearchState(query:string):EmptyStateModel{
 return query.trim()?{title:"No results found",message:"Try a different name, category, or search term."}:{title:"Explore the cosmos",message:"Search for a planet, star, moon, or deep-space object."};
}
