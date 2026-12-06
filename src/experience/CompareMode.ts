export interface CompareState{leftObjectId:string|null;rightObjectId:string|null;metric:"size"|"mass"|"distance"|"temperature";}
export function validateCompareState(s:CompareState):CompareState{
 if(s.leftObjectId&&s.leftObjectId===s.rightObjectId)throw new Error("Choose two different objects to compare.");
 return{...s};
}
