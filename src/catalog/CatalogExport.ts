/** Export catalog records as portable JSON; caller chooses filename and download mechanism. */
export function catalogToJSON<T>(records:T[],pretty=true):string{return JSON.stringify(records,null,pretty?2:0);}
export function catalogToCSV(records:Record<string,unknown>[]):string{
 if(!records.length)return"";const keys=[...new Set(records.flatMap(r=>Object.keys(r)))];
 const cell=(v:unknown)=>{const s=typeof v==="object"&&v!==null?JSON.stringify(v):String(v??"");return/[",\n\r]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s;};
 return[keys.map(cell).join(","),...records.map(r=>keys.map(k=>cell(r[k])).join(","))].join("\r\n");
}
