export interface TooltipModel{title:string;lines:string[];x:number;y:number;visible:boolean;}
export function clampTooltipPosition(x:number,y:number,width:number,height:number,tooltipWidth=240,tooltipHeight=120,padding=8):{x:number;y:number}{
 return{x:Math.max(padding,Math.min(x,width-tooltipWidth-padding)),y:Math.max(padding,Math.min(y,height-tooltipHeight-padding))};
}
