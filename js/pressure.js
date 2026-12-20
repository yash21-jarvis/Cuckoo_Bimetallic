export class PressureGauge {
  constructor(redline=90){this.value=18;this.redline=redline;this.warning=false;}
  update(delta,heatSources=0,cooling=0){this.value+=(heatSources*2.8-cooling*3.4)*delta;this.value=Math.max(0,Math.min(100,this.value));this.warning=this.value>=this.redline*.78;}
  render(context,x,y,r=72){
    context.save();context.translate(x,y);context.strokeStyle="#D3AD69";context.lineWidth=10;context.beginPath();context.arc(0,0,r,Math.PI*.9,Math.PI*2.1);context.stroke();
    context.strokeStyle=this.value>=this.redline?"#C94E43":"#78945A";context.lineWidth=5;context.beginPath();context.arc(0,0,r-8,Math.PI*.9,Math.PI*.9+(Math.PI*1.2*Math.min(this.value,100)/100));context.stroke();
    context.rotate(-Math.PI*.3+Math.PI*1.6*this.value/100);context.strokeStyle="#E9D8B5";context.lineWidth=4;context.beginPath();context.moveTo(0,0);context.lineTo(r-18,0);context.stroke();context.restore();
  }
}
