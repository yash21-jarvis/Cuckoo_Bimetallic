export function levelEffect(context,levelId,time){
  context.save();
  if(levelId===3){for(let i=0;i<8;i++){context.fillStyle="#74C9E5";context.globalAlpha=.25;context.beginPath();context.arc(120+i*110,400+Math.sin(time+i)*18,5,0,Math.PI*2);context.fill();}}
  if(levelId===4){context.strokeStyle="#E9D8B5";context.lineWidth=2;context.globalAlpha=.35;for(let i=0;i<3;i++){const x=(i*310+time*80)%960;context.beginPath();context.moveTo(x,0);context.lineTo(x-35,120);context.stroke();}}
  if(levelId===5){context.fillStyle="#D3AD69";context.globalAlpha=.12;for(let r=80;r<260;r+=55){context.beginPath();context.arc(480,320,r+Math.sin(time)*8,0,Math.PI*2);context.stroke();}}
  context.restore();
}
