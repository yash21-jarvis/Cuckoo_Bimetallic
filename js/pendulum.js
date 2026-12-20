export class Pendulum {
  constructor(x,y,length=120,rhythm=1){Object.assign(this,{x,y,length,rhythm,time:0});}
  update(delta){this.time+=delta*this.rhythm;}
  get angle(){return Math.sin(this.time*1.8)*.55;}
  get inWindow(){return Math.abs(this.angle)<.16;}
  render(context){
    const angle=this.angle;context.save();context.translate(this.x,this.y);context.rotate(angle);
    context.strokeStyle="#D3AD69";context.lineWidth=5;context.beginPath();context.moveTo(0,0);context.lineTo(0,this.length);context.stroke();
    context.fillStyle="#B76D43";context.beginPath();context.arc(0,this.length,18,0,Math.PI*2);context.fill();context.restore();
  }
}
