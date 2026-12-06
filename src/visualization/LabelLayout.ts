export interface LabelPoint {id:string;x:number;y:number;priority:number;}
/** Greedy screen-space label placement to reduce overlaps; coordinates are pixels. */
export function placeLabels(points:LabelPoint[],width:number,height:number,labelWidth=90,labelHeight=22,padding=5):LabelPoint[]{
 const accepted:LabelPoint[]=[];
 for(const p of [...points].sort((a,b)=>b.priority-a.priority)){
  const x=Math.max(0,Math.min(width-labelWidth,p.x)),y=Math.max(0,Math.min(height-labelHeight,p.y));
  const overlaps=accepted.some(q=>x<q.x+labelWidth+padding&&x+labelWidth+padding>q.x&&y<q.y+labelHeight+padding&&y+labelHeight+padding>q.y);
  if(!overlaps)accepted.push({...p,x,y});
 }
 return accepted;
}
