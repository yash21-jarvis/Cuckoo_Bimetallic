export function botanicalHud(level,selected,strip,pressure){
  return `<section class="hud"><div class="hud-row">
    <div class="hud-panel">Level <strong>${level.id} · ${level.title}</strong><small>${level.difficulty}</small></div>
    <div class="hud-panel">Temperature <strong data-temperature>${Math.round(strip.temperature)}° / ${level.strips[selected].target}°</strong></div>
    <div class="hud-panel">Pressure <strong data-pressure>${Math.round(pressure.value)}% · redline ${pressure.redline}%</strong></div>
  </div><div class="hud-row"><div class="hud-panel">Selected strip <strong data-bending>${selected+1} · bend ${strip.angle.toFixed(1)}°</strong></div><div class="bottom-controls"><button class="wood-button" data-act="heat">HEAT</button><button class="wood-button" data-act="cool">COOL</button><button class="wood-button" data-act="latch">ACTIVATE</button><button class="wood-button" data-act="hint">HINT</button><button class="wood-button" data-act="restart">RESTART</button></div></div></section>`;
}
