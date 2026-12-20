export class StateManager {
  constructor() { this.states = new Map(); this.current = null; }
  add(name, state) { this.states.set(name, state); return this; }
  enter(name) {
    if (this.current?.exit) this.current.exit();
    this.current = this.states.get(name);
    this.currentName = name;
    if (!this.current) throw new RangeError(`Unknown state: ${name}`);
    if (this.current.enter) this.current.enter();
  }
  update(delta) { if (this.current?.update) this.current.update(delta); }
  render(context) { if (this.current?.render) this.current.render(context); }
}

export class Game {
  constructor(canvas, interfaceLayer) {
    this.canvas = canvas;
    this.context = canvas.getContext("2d");
    this.interfaceLayer = interfaceLayer;
    this.states = new StateManager();
    this.logicalWidth = 960;
    this.logicalHeight = 640;
    this.lastTime = 0;
    this.maxDelta = 0.05;
    this.resize = this.resize.bind(this);
    this.frame = this.frame.bind(this);
    window.addEventListener("resize", this.resize);
    this.resize();
  }
  resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(innerWidth * ratio);
    this.canvas.height = Math.round(innerHeight * ratio);
    this.scale = Math.min(this.canvas.width / this.logicalWidth, this.canvas.height / this.logicalHeight);
    this.offsetX = (this.canvas.width - this.logicalWidth * this.scale) / 2;
    this.offsetY = (this.canvas.height - this.logicalHeight * this.scale) / 2;
  }
  frame(timestamp) {
    const delta = this.lastTime ? Math.min(this.maxDelta, Math.max(0, (timestamp - this.lastTime) / 1000)) : 0;
    this.lastTime = timestamp;
    this.states.update(delta);
    this.context.setTransform(1,0,0,1,0,0);
    this.context.fillStyle = "#172E26";
    this.context.fillRect(0,0,this.canvas.width,this.canvas.height);
    this.context.save();
    this.context.translate(this.offsetX,this.offsetY);
    this.context.scale(this.scale,this.scale);
    this.states.render(this.context);
    this.context.restore();
    requestAnimationFrame(this.frame);
  }
  start() { requestAnimationFrame(this.frame); }
}

