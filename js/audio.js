export class WildwoodAudio{
  constructor(){this.context=null;this.enabled=true;}
  ensure(){if(!this.context)this.context=new (window.AudioContext||window.webkitAudioContext)();}
  tone(freq=220,duration=.12,type="sine"){if(!this.enabled)return;this.ensure();const o=this.context.createOscillator(),g=this.context.createGain();o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(.08,this.context.currentTime);g.gain.exponentialRampToValueAtTime(.001,this.context.currentTime+duration);o.connect(g).connect(this.context.destination);o.start();o.stop(this.context.currentTime+duration);}
  effect(name){const tones={gear:110,pendulum:440,cuckoo:[880,660],heat:95,cool:520,activate:660,warning:150,collision:70,complete:880};const value=tones[name];if(Array.isArray(value))value.forEach((v,i)=>setTimeout(()=>this.tone(v,.18),i*180));else this.tone(value||220,.12,name==="steam"?"sawtooth":"triangle");}
}
