import { getLevel } from "./levels.js";
import { ThermalStrip } from "./thermal.js";
import { PressureGauge } from "./pressure.js";
import { Pendulum } from "./pendulum.js";
import { CuckooWeight } from "./cuckoo.js";
import { levelEffect } from "./level-effects.js";

export class Gameplay {
  constructor(game,levelId=1){
    this.game=game;this.level=getLevel(levelId);this.selected=0;this.heating=false;this.cooling=false;this.completed=false;
    this.strips=this.level.strips.map(s=>new ThermalStrip(s));this.pressure=new PressureGauge(this.level.redline);
    this.pendulums=this.level.id>1?[new Pendulum(480,220,.9+this.level.id*.08)]:[];
    this.weights=this.level.id>1?[new CuckooWeight([{x:120,y:500},{x:840,y:500}],25+this.level.id*3)]:[];
    this.latches=this.strips.map((s,i)=>({active:false,temp:this.level.latches[i].targetTemp,angle:this.level.latches[i].targetAngle}));
  }
  enter(){
    this.game.interfaceLayer.innerHTML=`<section class="hud"><div class="hud-row"><div class="hud-panel">LEVEL ${this.level.id}<strong>${this.level.title}</strong></div><div class="hud-panel">Objective<strong>Activate ${this.strips.length} latches</strong></div><div class="hud-panel">Pressure<strong class="pressure-read">18%</strong></div></div><div class="hud-row bottom-controls"><button class="wood-button" data-act="heat">HEAT</button><button class="wood-button" data-act="cool">COOL</button><button class="wood-button" data-act="latch">ACTIVATE LATCH</button></div></section>`;
    if(this.level.id===5)this.game.interfaceLayer.insertAdjacentHTML("beforeend",'<div class="hud-panel" style="position:absolute;left:40%;top:8%">THE GREAT CUCKOO CLOCK</div>');
    this.game.interfaceLayer.querySelectorAll("[data-act]").forEach(b=>b.addEventListener("click",()=>this.action(b.dataset.act)));
  }
  action(action){
    if(action==="heat")this.heating=!this.heating;
    if(action==="cool")this.cooling=!this.cooling;
    if(action==="latch"){const s=this.strips[this.selected];const l=this.latches[this.selected];if(Math.abs(s.temperature-l.temp)<=4&&Math.abs(s.angle-l.angle)<=5)l.active=true;}
  }
  update(delta){
    const heat=this.heating?1:0,cool=this.cooling?1:0;
    this.strips.forEach((s,i)=>{s.temperature+=heat*12*delta;s.temperature-=cool*15*delta;if(this.level.id===4)s.temperature+=Math.sin(performance.now()/900+i)*.08*delta;s.update(delta,0)});
    this.pendulums.forEach(p=>p.update(delta));this.weights.forEach(w=>w.update(delta));
    this.pressure.update(delta,heat,cool);this.completed=this.latches.every(l=>l.active);
  }
  render(context){
    context.fillStyle="#254C36";context.fillRect(0,0,960,640);context.fillStyle="#8A5A38";
    levelEffect(context,this.level.id,this.game.time || performance.now()/1000);
    this.strips.forEach((s,i)=>{const x=260+i*95,y=310-(i%2)*25;s.render(context,x,y);context.fillStyle=i===this.selected?"#EF914B":"#D3AD69";context.beginPath();context.arc(x,y,5,0,Math.PI*2);context.fill();context.fillStyle="#E9D8B5";context.font="16px Georgia";context.fillText(`${Math.round(s.temperature)}°`,x-15,y+55);});
    this.pendulums.forEach(p=>p.render(context));this.weights.forEach(w=>w.render(context));this.pressure.render(context,850,110);
  }
  destroy(){this.game.interfaceLayer.innerHTML="";}
}
