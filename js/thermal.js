export class ThermalStrip {
  constructor({temperature=20,target=65,neutral=20,k=.45,tolerance=3}={}) {
    Object.assign(this,{temperature,target,neutral,k,tolerance});
  }
  update(delta,heat=0){this.temperature+=(heat-this.temperature*.018)*delta;this.temperature=Math.max(0,Math.min(140,this.temperature));}
  get angle(){return this.k*(this.temperature-this.neutral);}
  get targetAngle(){return this.k*(this.target-this.neutral);}
  get inTolerance(){return Math.abs(this.temperature-this.target)<=this.tolerance;}
  get withinBend(){return Math.abs(this.angle-this.targetAngle)<=3;}
  render(context,x,y) {
    context.save(); context.translate(x,y); context.rotate(this.angle*Math.PI/180);
    context.fillStyle="#B76D43"; context.fillRect(-55,-7,55,14);
    context.fillStyle="#D3AD69"; context.fillRect(0,-7,55,14);
    context.restore();
    context.fillStyle=this.temperature>80?"#EF914B":"#74C9E5"; context.beginPath(); context.arc(x,y,7+Math.max(0,this.temperature-50)/20,0,Math.PI*2); context.fill();
  }
}
