export interface InfoField{label:string;value:string;unit?:string;source?:string;}
export interface InfoPanelModel{id:string;title:string;subtitle?:string;fields:InfoField[];description?:string;}
/** Normalize info-panel data and remove empty display fields. */
export function normalizeInfoPanel(model:InfoPanelModel):InfoPanelModel{
 if(!model.id||!model.title)throw new Error("Info panel needs id and title.");
 return{...model,fields:model.fields.filter(f=>f.label.trim()&&f.value.trim()).map(f=>({...f}))};
}
