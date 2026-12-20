import { circleHit } from "./collision.js";
export class CuckooWeight {
  constructor(path,speed=35){this.path=path;this.speed=speed;this.progress=0;this.phase=0;this.radius=14;}
  update(delta){this.progress=(this.progress+delta*this.speed/(this.path.length*55))%1;this.phase+=delta;}
  get position(){const i=Math.floor(this.progress*this.path.length)%this.path.length;return this.path[i];}
  collides(entity){return circleHit({...this.position,radius:this.radius},entity);}
  render(context){const p=this.position;context.fillStyle="#B76D43";context.beginPath();context.arc(p.x,p.y,this.radius,0,Math.PI*2);context.fill();context.fillStyle="#D3AD69";context.beginPath();context.moveTo(p.x,p.y-22);context.lineTo(p.x-12,p.y-6);context.lineTo(p.x+12,p.y-6);context.closePath();context.fill();}
}
