export function showEndScreen(layer,{victory=false,level=1,score=0,stars=1,reason=""}={}){
  const title=victory&&level===5?"THE GREAT CUCKOO CLOCK HAS AWAKENED!":victory?"LEVEL RESTORED":"THE CLOCKWORK HAS LOST ITS RHYTHM.";
  layer.innerHTML=`<section class="menu-screen screen-arrive"><div class="wood-panel main-panel"><h2>${title}</h2>${reason?`<p>${reason}</p>`:""}<p>Score ${score} · Stars ${"★".repeat(stars)}</p><nav class="menu-actions"><button class="wood-button" data-end="again">TRY AGAIN</button><button class="wood-button" data-end="menu">MAIN MENU</button></nav></div></section>`;
  return [...layer.querySelectorAll("[data-end]")];
}
