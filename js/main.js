import { Game } from "./game.js";
import { WoodlandBackground } from "./background.js";
import { MainMenu } from "./menu.js";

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
game.states.add("playing", {
  enter(){interfaceLayer.innerHTML='<section class="hud"><div class="hud-row"><div class="hud-panel">Level <strong>1 · The Sleeping Workshop</strong></div><div class="hud-panel">Pressure <strong id="pressure">18%</strong></div></div><div class="bottom-controls"><div class="hud-panel">Controls <strong>A/D Move · W/S Select · Space Activate · E Heat/Cool · Q Mode · ESC Pause · R Restart</strong></div></div></section>';},
  exit(){interfaceLayer.innerHTML="";},
  update(delta){background.update(delta);},
  render(context){background.render(context);}
});
game.states.enter("menu");
game.start();
