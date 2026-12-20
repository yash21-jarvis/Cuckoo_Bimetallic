import { Game } from "./game.js";

const canvas = document.querySelector("#game-canvas");
const interfaceLayer = document.querySelector("#interface-layer");
const game = new Game(canvas, interfaceLayer);

game.states.add("boot", {
  enter() {
    document.title = "Cuckoo Bimetallic – The Clockmaker's Wildwood";
  },
  render(context) {
    context.fillStyle = "#254C36";
    context.fillRect(0,0,960,640);
    context.fillStyle = "#8A5A38";
    for (let y=30;y<640;y+=70) context.fillRect(0,y,960,8);
    context.fillStyle = "#D3AD69";
    context.font = "700 34px Georgia";
    context.textAlign = "center";
    context.fillText("CUCKOO BIMETALLIC",480,300);
  }
});
game.states.enter("boot");
game.start();
