export interface OnboardingStep{id:string;title:string;description:string;target?:string;}
export class OnboardingFlow{
 private index=0;constructor(private steps:OnboardingStep[]){if(!steps.length)throw new Error("Onboarding needs at least one step.");}
 get current():OnboardingStep{return this.steps[this.index];}get progress():number{return(this.index+1)/this.steps.length;}
 next():boolean{if(this.index>=this.steps.length-1)return false;this.index++;return true;}
 previous():boolean{if(this.index===0)return false;this.index--;return true;}
 skip():void{this.index=this.steps.length-1;}
 reset():void{this.index=0;}
}
