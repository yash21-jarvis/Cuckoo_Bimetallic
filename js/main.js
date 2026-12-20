import { Game } from "./game.js";
import { WoodlandBackground } from "./background.js";
import { MainMenu } from "./menu.js";
import { Gameplay } from "./gameplay.js";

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
for(let id=2;id<=5;id++){
  let board;
  game.states.add(`level${id}`,{
    enter(){board=new Gameplay(game,id);board.enter();},
    exit(){board?.destroy();},
    update(delta){board?.update(delta);},
    render(context){board?.render(context);}
  });
}
game.states.enter("menu");
game.start();
