const canvas = document.querySelector("#game-canvas");
const context = canvas.getContext("2d");
const interfaceLayer = document.querySelector("#interface-layer");
const LOGICAL_WIDTH = 960;
const LOGICAL_HEIGHT = 640;

function resize() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(innerWidth * ratio);
  canvas.height = Math.round(innerHeight * ratio);
  const scale = Math.min(canvas.width / LOGICAL_WIDTH, canvas.height / LOGICAL_HEIGHT);
  canvas.scale = scale;
  canvas.offsetX = (canvas.width - LOGICAL_WIDTH * scale) / 2;
  canvas.offsetY = (canvas.height - LOGICAL_HEIGHT * scale) / 2;
}

function render(timestamp) {
  context.setTransform(1,0,0,1,0,0);
  context.fillStyle = "#172E26";
  context.fillRect(0,0,canvas.width,canvas.height);
  context.save();
  context.translate(canvas.offsetX || 0, canvas.offsetY || 0);
  context.scale(canvas.scale || 1, canvas.scale || 1);
  context.fillStyle = "#254C36";
  context.fillRect(0,0,LOGICAL_WIDTH,LOGICAL_HEIGHT);
  context.fillStyle = "#8A5A38";
  for (let y=30;y<LOGICAL_HEIGHT;y+=70) context.fillRect(0,y,LOGICAL_WIDTH,6);
  context.fillStyle = "#D3AD69";
  context.font = "32px Georgia";
  context.fillText("CUCKOO BIMETALLIC", 290, 310);
  context.restore();
  requestAnimationFrame(render);
}

window.addEventListener("resize", resize);
resize();
requestAnimationFrame(render);
