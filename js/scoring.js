export class ScoreKeeper {
  constructor(){this.score=0;this.mistakes=0;this.accuracy=1;this.latches=0;}
  activate(safe=true){this.latches++;this.score+=safe?250:100;this.accuracy=(this.accuracy*(this.latches-1)+(safe?1:.5))/this.latches;}
  mistake(points=75){this.mistakes++;this.score=Math.max(0,this.score-points);}
  stars(timeLimit,timeRemaining){if(timeRemaining>timeLimit*.5)return 3;if(timeRemaining>timeLimit*.2)return 2;return 1;}
}
