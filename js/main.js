import { Game } from "./game.js";
import { WoodlandBackground } from "./background.js";
import { MainMenu } from "./menu.js";
import { Gameplay } from "./gameplay.js";
import { showEndScreen } from "./screens.js";

const canvas = document.querySelector("#game-canvas");
const interfaceLayer = document.querySelector("#interface-layer");
const game = new Game(canvas, interfaceLayer);
const background = new WoodlandBackground(1);
let menu;

game.states.add("menu", {
  enter() {
    document.title = "Cuckoo Bimetallic – The Clockmaker's Wildwood";
    menu = new MainMenu(interfaceLayer,{onStart:()=>game.states.enter("playing"),onLevels:()=>{},onHow:()=>{},onSettings:()=>{},onCredits:()=>{}});
    menu.show();
  },
  exit(){menu?.destroy();},
  update(delta){background.update(delta);},
  render(context) {
    background.render(context);
  }
});
let gameplay;
game.states.add("playing", {
  enter(){gameplay=new Gameplay(game,1);gameplay.enter();},
  exit(){gameplay?.destroy();},
  update(delta){gameplay?.update(delta);},
  render(context){gameplay?.render(context);}
});
game.states.add("paused",{
  enter(){if(gameplay)gameplay.paused=true;interfaceLayer.innerHTML='<section class="menu-screen"><div class="wood-panel main-panel screen-arrive"><h2>PAUSED</h2><nav class="menu-actions"><button class="wood-button" id="resume">RESUME</button><button class="wood-button" id="restart">RESTART LEVEL</button><button class="wood-button" id="menu">MAIN MENU</button></nav></div></section>';interfaceLayer.querySelector("#resume").onclick=()=>game.states.enter("playing");interfaceLayer.querySelector("#restart").onclick=()=>game.states.enter("playing");interfaceLayer.querySelector("#menu").onclick=()=>game.states.enter("menu");},
  exit(){if(gameplay)gameplay.paused=false;interfaceLayer.innerHTML="";}
});
for(let id=2;id<=5;id++){
  let board;
  game.states.add(`level${id}`,{
    enter(){board=new Gameplay(game,id);board.enter();},
    exit(){board?.destroy();},
    update(delta){board?.update(delta);},
    render(context){board?.render(context);}
  });
}
window.addEventListener("keydown",event=>{if(event.code==="Escape"&&["playing","level2","level3","level4","level5"].includes(game.states.currentName))game.states.enter("paused");});
game.states.add("levelComplete",{enter(){showEndScreen(interfaceLayer,{victory:true,level:1,score:1250,stars:3});interfaceLayer.querySelector('[data-end="again"]').onclick=()=>game.states.enter("playing");interfaceLayer.querySelector('[data-end="menu"]').onclick=()=>game.states.enter("menu");}});
game.states.add("gameOver",{enter(){showEndScreen(interfaceLayer,{victory:false,reason:"Pressure exceeded the redline.",score:400,stars:0});interfaceLayer.querySelector('[data-end="again"]').onclick=()=>game.states.enter("playing");interfaceLayer.querySelector('[data-end="menu"]').onclick=()=>game.states.enter("menu");}});
game.states.enter("menu");
game.start();
