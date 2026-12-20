export class WoodlandBackground {
  constructor(quality=1) { this.quality=quality; this.time=0; this.gearAngle=0; }
  update(delta) { this.time+=delta; this.gearAngle+=delta*.12; }
  gear(context,x,y,r,angle,color="#D3AD69") {
    context.save(); context.translate(x,y); context.rotate(angle);
    context.strokeStyle=color; context.lineWidth=10;
    for(let i=0;i<12;i++){ context.rotate(Math.PI/6); context.beginPath(); context.moveTo(r*.55,0); context.lineTo(r*.95,0); context.stroke(); }
    context.beginPath(); context.arc(0,0,r*.58,0,Math.PI*2); context.stroke();
    context.beginPath(); context.arc(0,0,8,0,Math.PI*2); context.fillStyle=color; context.fill(); context.restore();
  }
  render(context) {
    context.fillStyle="#254C36"; context.fillRect(0,0,960,640);
    const gradient=context.createLinearGradient(0,0,960,640); gradient.addColorStop(0,"rgba(233,216,181,.28)"); gradient.addColorStop(.45,"rgba(23,46,38,0)"); context.fillStyle=gradient; context.fillRect(0,0,960,640);
    context.fillStyle="#8A5A38";
    for(let x=0;x<960;x+=95){ context.fillRect(x,0,18,640); context.beginPath(); context.moveTo(x+9,0); context.lineTo(x+38,-25); context.strokeStyle="#8A5A38"; context.lineWidth=12; context.stroke();}
    this.gear(context,170,150,72,this.gearAngle); this.gear(context,820,520,95,-this.gearAngle*.7,"#B76D43");
    context.fillStyle="#78945A";
    for(let i=0;i<18;i++){ const x=(i*137)%960,y=570+Math.sin(i)*18; context.beginPath(); context.arc(x,y,5+i%3,0,Math.PI*2); context.fill(); }
    const count=Math.round(28*this.quality);
    for(let i=0;i<count;i++){ const x=(i*83+this.time*8*(i%3+1))%960; const y=80+(i*47)%500+Math.sin(this.time+i)*8; context.fillStyle=i%4?"#D3AD69":"#74C9E5"; context.globalAlpha=.35+.35*Math.sin(this.time*2+i); context.beginPath(); context.arc(x,y,i%5===0?3:2,0,Math.PI*2); context.fill(); }
    context.globalAlpha=1;
  }
}
