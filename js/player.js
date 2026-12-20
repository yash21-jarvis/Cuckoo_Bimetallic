export class Player {
  constructor(count=2){this.count=count;this.selected=0;}
  move(direction){this.selected=(this.selected+(direction==="down"||direction==="right"?1:-1)+this.count)%this.count;}
  select(index){if(index>=0&&index<this.count)this.selected=index;}
}
