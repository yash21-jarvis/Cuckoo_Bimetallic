export class HeatSource {
  constructor(x,y,power=18,type="ember"){Object.assign(this,{x,y,power,type,active:false});this.phase=0;}
  update(delta,strips){this.phase+=delta;if(this.active)strips.forEach((strip,i)=>strip.temperature+=this.power*delta*(.7+(i%2)*.3));}
  render(context){
    context.save();context.translate(this.x,this.y);
    context.fillStyle=this.active?"#EF914B":"#8A5A38";context.beginPath();context.arc(0,0,18,0,Math.PI*2);context.fill();
    if(this.active){for(let i=0;i<5;i++){context.fillStyle=i%2?"#EF914B":"#D3AD69";context.globalAlpha=.7;context.beginPath();context.arc(Math.sin(this.phase*3+i)*12,-25-(i*5+this.phase*18)%28,3,0,Math.PI*2);context.fill();}}
    context.restore();context.globalAlpha=1;
  }
}
