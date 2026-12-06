export interface RenderBudget{maxDrawCalls:number;maxParticles:number;maxTextureBytes:number;targetFrameMs:number;}
export const RENDER_BUDGETS:Readonly<Record<"mobile"|"desktop"|"highEnd",RenderBudget>>={
 mobile:{maxDrawCalls:500,maxParticles:12000,maxTextureBytes:256*1024*1024,targetFrameMs:33.3},
 desktop:{maxDrawCalls:1800,maxParticles:50000,maxTextureBytes:1024*1024*1024,targetFrameMs:16.67},
 highEnd:{maxDrawCalls:3000,maxParticles:100000,maxTextureBytes:2*1024*1024*1024,targetFrameMs:16.67}
};
