import { Game } from "./game.js";
import { WoodlandBackground } from "./background.js";
import { MainMenu } from "./menu.js";
import { Gameplay } from "./gameplay.js";
import { showEndScreen } from "./screens.js";
import { Storage } from "./storage.js";

const canvas = document.querySelector("#game-canvas");
const interfaceLayer = document.querySelector("#interface-layer");
const game = new Game(canvas, interfaceLayer);
const background = new WoodlandBackground(1);
let menu;

game.states.add("menu", {
  enter() {
    document.title = "Cuckoo Bimetallic – The Clockmaker's Wildwood";
    menu = new MainMenu(interfaceLayer,{onStart:()=>game.states.enter("playing"),onLevels:()=>game.states.enter("levelSelect"),onHow:()=>game.states.enter("howTo"),onSettings:()=>game.states.enter("settings"),onCredits:()=>game.states.enter("credits")});
    menu.show();
  },
  exit(){menu?.destroy();},
  update(delta){background.update(delta);},
  render(context) {
    background.render(context);
  }
});
let gameplay;
let pausedState="playing";
game.states.add("playing", {
  enter(){gameplay=new Gameplay(game,1);gameplay.enter();},
  exit(){gameplay?.destroy();},
  update(delta){gameplay?.update(delta);},
  render(context){gameplay?.render(context);}
});
game.states.add("paused",{
  enter(){if(gameplay)gameplay.paused=true;interfaceLayer.innerHTML='<section class="menu-screen"><div class="wood-panel main-panel screen-arrive"><h2>PAUSED</h2><nav class="menu-actions"><button class="wood-button" id="resume">RESUME</button><button class="wood-button" id="restart">RESTART LEVEL</button><button class="wood-button" id="menu">MAIN MENU</button></nav></div></section>';interfaceLayer.querySelector("#resume").onclick=()=>game.states.enter(pausedState);interfaceLayer.querySelector("#restart").onclick=()=>game.states.enter(pausedState);interfaceLayer.querySelector("#menu").onclick=()=>game.states.enter("menu");},
  exit(){if(gameplay)gameplay.paused=false;interfaceLayer.innerHTML="";}
});
for(let id=2;id<=5;id++){
  let board;
  game.states.add(`level${id}`,{
    enter(){board=new Gameplay(game,id);gameplay=board;board.enter();},
    exit(){board?.destroy();},
    update(delta){board?.update(delta);},
    render(context){board?.render(context);}
  });
}
window.addEventListener("keydown",event=>{if(event.code==="Escape"&&["playing","level2","level3","level4","level5"].includes(game.states.currentName)){pausedState=game.states.currentName;game.states.enter("paused");}});
game.states.add("levelComplete",{enter(){
  const level=gameplay?.level?.id || 1;
  showEndScreen(interfaceLayer,{victory:true,level,score:1250,stars:3});
  const again=interfaceLayer.querySelector('[data-end="again"]');
  const menuButton=interfaceLayer.querySelector('[data-end="menu"]');
  if(again)again.onclick=()=>game.states.enter(level===1?"playing":`level${level}`);
  if(menuButton)menuButton.onclick=()=>game.states.enter("menu");
}});
game.states.add("gameOver",{enter(){showEndScreen(interfaceLayer,{victory:false,reason:"Pressure exceeded the redline.",score:400,stars:0});interfaceLayer.querySelector('[data-end="again"]').onclick=()=>game.states.enter("playing");interfaceLayer.querySelector('[data-end="menu"]').onclick=()=>game.states.enter("menu");}});
game.states.add("levelSelect",{enter(){const progress=Storage.read("cuckoo-save",{unlocked:1});const titles=["The Sleeping Workshop","The Cuckoo Passage","The Botanical Furnace","The Wildwood Tempest","The Great Cuckoo Awakening"];interfaceLayer.innerHTML=`<section class="menu-screen"><div class="wood-panel main-panel"><h2>LEVEL SELECT</h2><div class="menu-actions">${titles.map((t,i)=>`<button class="wood-button" data-level="${i+1}" ${i+1<=progress.unlocked?"":"disabled"}>${i+1} · ${t}</button>`).join("")}<button class="wood-button" data-level="back">BACK</button></div></div></section>`;interfaceLayer.querySelectorAll("[data-level]").forEach(b=>b.onclick=()=>b.dataset.level==="back"?game.states.enter("menu"):game.states.enter(b.dataset.level==="1"?"playing":`level${b.dataset.level}`));}});
game.states.add("howTo",{enter(){interfaceLayer.innerHTML=`<section class="menu-screen"><div class="wood-panel main-panel" style="max-height:88vh;overflow:auto"><h2>HOW TO PLAY / எப்படி விளையாடுவது</h2>
<p><b>English:</b> Select a strip with W/S or A/D or tap/click it. Press E to toggle HEAT and Q to toggle COOL. The HEAT and COOL buttons also toggle sources. Bring the strip to the shown target temperature and angle, then press Space or ACTIVATE LATCH. Use R to restart and Escape to pause.</p>
<p><b>தமிழ்:</b> கம்பியை W/S அல்லது A/D விசைகள் அல்லது தொடுவதன் மூலம் தேர்ந்தெடுக்கவும். HEAT மாற்ற **E**, COOL மாற்ற **Q** அழுத்தவும். HEAT மற்றும் COOL பட்டன்களும் source toggle செய்கின்றன. காட்டப்பட்ட வெப்பநிலை மற்றும் வளைவு மதிப்பை அடைந்த பிறகு Space அல்லது ACTIVATE LATCH அழுத்தவும். R restart; Escape pause.</p>
<p><b>Controls / கட்டுப்பாடுகள்:</b> A/Left, D/Right or W/Up, S/Down select · E heat/cooling · Q cooling · Space activate · R restart · Escape pause · touch/click buttons.</p>
<button class="wood-button" id="back">BACK / பின்</button></div></section>`;interfaceLayer.querySelector("#back").onclick=()=>game.states.enter("menu");}});
game.states.add("settings",{enter(){const s=Storage.read("cuckoo-settings",{music:true,effects:true,quality:1});interfaceLayer.innerHTML='<section class="menu-screen"><div class="wood-panel main-panel"><h2>SETTINGS</h2><label>Music <input id="music" type="checkbox" '+(s.music?"checked":"")+'></label><label>Effects <input id="effects" type="checkbox" '+(s.effects?"checked":"")+'></label><label>Quality <input id="quality" type="range" min="0.5" max="1" step="0.25" value="'+s.quality+'"></label><button class="wood-button" id="save">SAVE</button><button class="wood-button" id="back">BACK</button></div></section>';interfaceLayer.querySelector("#save").onclick=()=>Storage.write("cuckoo-settings",{music:interfaceLayer.querySelector("#music").checked,effects:interfaceLayer.querySelector("#effects").checked,quality:Number(interfaceLayer.querySelector("#quality").value)});interfaceLayer.querySelector("#back").onclick=()=>game.states.enter("menu");}});
game.states.add("credits",{enter(){interfaceLayer.innerHTML='<section class="menu-screen"><div class="wood-panel main-panel"><h2>CREDITS</h2><p>Cuckoo Bimetallic · The Clockmaker\'s Wildwood</p><p>Original vector and procedural artwork.</p><button class="wood-button" id="back">BACK</button></div></section>';interfaceLayer.querySelector("#back").onclick=()=>game.states.enter("menu");}});
game.states.enter("menu");
game.start();
