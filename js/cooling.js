export class CoolingSource {
  constructor(x,y,power=22,affected=[]){Object.assign(this,{x,y,power,affected,active:false});this.phase=0;}
  update(delta,strips){this.phase+=delta;if(!this.active)return;strips.forEach((strip,i)=>{if(!this.affected.length||this.affected.includes(i))strip.temperature-=this.power*delta*(.8+(i%2)*.2);});}
  render(context){
    context.save();context.translate(this.x,this.y);context.fillStyle=this.active?"#74C9E5":"#78945A";context.beginPath();context.arc(0,0,18,0,Math.PI*2);context.fill();
    if(this.active){for(let i=0;i<6;i++){context.fillStyle="#74C9E5";context.globalAlpha=.5;context.beginPath();context.arc(Math.sin(this.phase+i)*15,20+(i*6-this.phase*20)%35,3,0,Math.PI*2);context.fill();}}context.restore();context.globalAlpha=1;
  }
}
