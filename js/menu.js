export class MainMenu {
  constructor(layer,{onStart=()=>{},onLevels=()=>{},onHow=()=>{},onSettings=()=>{},onCredits=()=>{},storageKey="cuckoo-save"}={}) {
    this.layer=layer; this.storageKey=storageKey;
    this.actions={start:onStart,levels:onLevels,how:onHow,settings:onSettings,credits:onCredits};
  }
  show() {
    let save={}; try{save=JSON.parse(localStorage.getItem(this.storageKey)||"{}")}catch{}
    this.layer.innerHTML=`<section class="menu-screen screen-arrive"><div class="wood-panel main-panel">
      <h1>CUCKOO BIMETALLIC</h1><p class="subtitle">THE CLOCKMAKER'S WILDWOOD</p>
      <nav class="menu-actions">
        <button class="wood-button" data-action="start">START ADVENTURE</button>
        <button class="wood-button" data-action="levels">LEVEL SELECT</button>
        <button class="wood-button" data-action="how">HOW TO PLAY</button>
        <button class="wood-button" data-action="settings">SETTINGS</button>
        <button class="wood-button" data-action="credits">CREDITS</button>
      </nav>
      <div class="menu-stats"><span>Levels<br><b>${save.completed||0}/5</b></span><span>Stars<br><b>${save.stars||0}</b></span><span>Best time<br><b>${save.bestTime||"—"}</b></span></div>
    </div></section>`;
    this.layer.querySelectorAll("[data-action]").forEach(button=>button.addEventListener("click",()=>this.actions[button.dataset.action]?.()));
  }
  destroy(){this.layer.innerHTML="";}
}
