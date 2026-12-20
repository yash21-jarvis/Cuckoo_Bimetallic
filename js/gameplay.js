import { getLevel } from "./levels.js";
import { ThermalStrip } from "./thermal.js";
import { PressureGauge } from "./pressure.js";
import { Pendulum } from "./pendulum.js";
import { CuckooWeight } from "./cuckoo.js";
import { levelEffect } from "./level-effects.js";
import { botanicalHud } from "./interface.js";
import { Controls } from "./controls.js";

export class Gameplay {
  constructor(game,levelId=1){
    this.game=game;this.level=getLevel(levelId);this.selected=0;this.heating=false;this.cooling=false;this.completed=false;this.paused=false;this.completionSent=false;
    this.strips=this.level.strips.map(s=>new ThermalStrip(s));this.pressure=new PressureGauge(this.level.redline);
    this.pendulums=this.level.id>1?[new Pendulum(480,220,.9+this.level.id*.08)]:[];
    this.weights=this.level.id>1?[new CuckooWeight([{x:120,y:500},{x:840,y:500}],25+this.level.id*3)]:[];
    this.latches=this.strips.map((s,i)=>({active:false,temp:this.level.latches[i].targetTemp,angle:this.level.latches[i].targetAngle}));
  }
  enter(){
    this.game.interfaceLayer.innerHTML=botanicalHud(this.level,this.selected,this.strips[this.selected],this.pressure);
    if(this.level.id===5)this.game.interfaceLayer.insertAdjacentHTML("beforeend",'<div class="hud-panel" style="position:absolute;left:40%;top:8%">THE GREAT CUCKOO CLOCK</div>');
    this.game.interfaceLayer.querySelectorAll("[data-act]").forEach(b=>b.addEventListener("click",()=>this.action(b.dataset.act)));
    this.updateSourceButtons();
    this.controls=new Controls(action=>this.controlAction(action));
    this.pointerDown=this.pointerDown.bind(this);
    this.game.canvas.addEventListener("pointerdown",this.pointerDown);
  }
  controlAction(action){
    if(this.paused)return;
    if(action==="left")this.select(this.selected-1);
    else if(action==="right")this.select(this.selected+1);
    else if(action==="up")this.select(this.selected-1);
    else if(action==="down")this.select(this.selected+1);
    else if(action==="activate")this.action("latch");
    else if(action==="heat")this.action("heat");
    else if(action==="cool")this.action("cool");
    else if(action==="restart")this.action("restart");
  }
  select(index){
    this.selected=(index+this.strips.length)%this.strips.length;
    this.refreshHud();
  }
  pointerDown(event){
    if(this.paused)return;
    const rect=this.game.canvas.getBoundingClientRect();
    const x=(event.clientX-rect.left)/rect.width*960;
    const y=(event.clientY-rect.top)/rect.height*640;
    let nearest=0,distance=Infinity;
    this.strips.forEach((_,i)=>{
      const sx=260+i*95,sy=310-(i%2)*25,d=Math.hypot(x-sx,y-sy);
      if(d<distance){distance=d;nearest=i;}
    });
    if(distance<90)this.select(nearest);
  }
  refreshHud(){
    const strip=this.strips[this.selected];
    const temp=this.game.interfaceLayer.querySelector("[data-temperature]");
    const bend=this.game.interfaceLayer.querySelector("[data-bending]");
    if(temp)temp.textContent=`${Math.round(strip.temperature)}° / ${this.level.strips[this.selected].target}°`;
    if(bend)bend.textContent=`${this.selected+1} · bend ${strip.angle.toFixed(1)}°`;
  }
  action(action){
    if(action==="heat"){
      this.heating=!this.heating;
      if(this.heating)this.cooling=false;
    }
    if(action==="cool"){
      this.cooling=!this.cooling;
      if(this.cooling)this.heating=false;
    }
    if(action==="latch"){const s=this.strips[this.selected];const l=this.latches[this.selected];if(Math.abs(s.temperature-l.temp)<=4&&Math.abs(s.angle-l.angle)<=5){l.active=true;if(this.latches.every(v=>v.active)&&!this.completionSent){this.completionSent=true;setTimeout(()=>this.game.states.enter("levelComplete"),250);}}else{this.pressure.value=Math.min(100,this.pressure.value+2);}}
    if(action==="hint")this.game.interfaceLayer.querySelector(".hud").insertAdjacentHTML("beforeend",`<div class="hud-panel">${this.level.hints[0]}</div>`);
    if(action==="restart"){this.strips.forEach(s=>{s.temperature=20;s.update(0,0)});this.latches.forEach(l=>l.active=false);this.pressure.value=18;this.heating=false;this.cooling=false;this.completed=false;this.completionSent=false;}
    this.updateSourceButtons();
    this.refreshHud();
  }
  updateSourceButtons(){
    const heatButton=this.game.interfaceLayer.querySelector('[data-act="heat"]');
    const coolButton=this.game.interfaceLayer.querySelector('[data-act="cool"]');
    if(heatButton){
      heatButton.classList.toggle("source-active",this.heating);
      heatButton.setAttribute("aria-pressed",String(this.heating));
      heatButton.textContent=this.heating?"HEAT ON":"HEAT";
    }
    if(coolButton){
      coolButton.classList.toggle("source-active",this.cooling);
      coolButton.setAttribute("aria-pressed",String(this.cooling));
      coolButton.textContent=this.cooling?"COOL ON":"COOL";
    }
  }
  update(delta){
    if(this.paused)return;
    const heat=this.heating?1:0,cool=this.cooling?1:0;
    this.strips.forEach((s,i)=>{
      if(i===this.selected){
        s.temperature+=heat*12*delta;
        s.temperature-=cool*15*delta;
      }
      if(this.level.id===4)s.temperature+=Math.sin(performance.now()/900+i)*.08*delta;
      s.update(delta,0);
    });
    this.pendulums.forEach(p=>p.update(delta));this.weights.forEach(w=>w.update(delta));
    this.pressure.update(delta,heat,cool);this.completed=this.latches.every(l=>l.active);
    this.refreshHud();
    const pressure=this.game.interfaceLayer.querySelector("[data-pressure]");
    if(pressure)pressure.textContent=`${Math.round(this.pressure.value)}% · redline ${this.pressure.redline}%`;
    if(this.completed&&!this.completionSent){this.completionSent=true;setTimeout(()=>this.game.states.enter("levelComplete"),250);}
    if(this.pressure.value>=this.pressure.redline&&!this.completionSent){this.completionSent=true;setTimeout(()=>this.game.states.enter("gameOver"),250);}
  }
  render(context){
    context.fillStyle="#254C36";context.fillRect(0,0,960,640);context.fillStyle="#8A5A38";
    levelEffect(context,this.level.id,this.game.time || performance.now()/1000);
    this.strips.forEach((s,i)=>{const x=260+i*95,y=310-(i%2)*25;s.render(context,x,y);context.fillStyle=i===this.selected?"#EF914B":"#D3AD69";context.beginPath();context.arc(x,y,5,0,Math.PI*2);context.fill();context.fillStyle="#E9D8B5";context.font="16px Georgia";context.fillText(`${Math.round(s.temperature)}°`,x-15,y+55);});
    this.pendulums.forEach(p=>p.render(context));this.weights.forEach(w=>w.render(context));this.pressure.render(context,850,110);
  }
  destroy(){this.controls?.destroy();this.game.canvas.removeEventListener("pointerdown",this.pointerDown);this.game.interfaceLayer.innerHTML="";}
}
