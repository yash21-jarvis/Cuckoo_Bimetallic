export class Controls {
  constructor(onAction) {
    this.onAction=onAction;
    this.key=this.key.bind(this);
    this.click=this.click.bind(this);
    window.addEventListener("keydown",this.key);
  }
  key(event){
    const map={KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",KeyW:"up",ArrowUp:"up",KeyS:"down",ArrowDown:"down",Space:"activate",KeyE:"source",KeyQ:"mode",Escape:"pause",KeyR:"restart"};
    if(map[event.code]){event.preventDefault();this.onAction(map[event.code]);}
  }
  click(){/* board uses delegated pointer handlers */ }
  destroy(){window.removeEventListener("keydown",this.key);}
}
