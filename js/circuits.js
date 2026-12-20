export class CircuitLatch {
  constructor(requiredTemperature,requiredAngle,tolerance=3){Object.assign(this,{requiredTemperature,requiredAngle,tolerance,active:false,sequenceIndex=0});}
  check(strip,pending=true){
    if(this.active)return true;
    if(!pending||!strip)return false;
    const temperatureOk=Math.abs(strip.temperature-this.requiredTemperature)<=this.tolerance;
    const angleOk=Math.abs(strip.angle-this.requiredAngle)<=this.tolerance;
    if(temperatureOk&&angleOk)this.active=true;
    return this.active;
  }
  render(context,x,y){
    context.fillStyle=this.active?"#78945A":"#C94E43";context.strokeStyle="#D3AD69";context.lineWidth=3;
    context.beginPath();context.arc(x,y,22,0,Math.PI*2);context.fill();context.stroke();
  }
}
