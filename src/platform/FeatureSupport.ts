export type SupportLevel="supported"|"limited"|"unsupported";
export interface FeatureSupport{feature:string;level:SupportLevel;reason?:string;}
/** Present a capability result in a consistent UI-friendly shape. */
export function supportResult(feature:string,supported:boolean,reason?:string):FeatureSupport{return{feature,level:supported?"supported":"unsupported",reason:supported?undefined:reason};}
