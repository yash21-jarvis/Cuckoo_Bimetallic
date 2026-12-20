export function circleHit(a,b,padding=0){return Math.hypot(a.x-b.x,a.y-b.y)<=a.radius+b.radius+padding;}
export function pointInRect(point,rect){return point.x>=rect.x&&point.x<=rect.x+rect.w&&point.y>=rect.y&&point.y<=rect.y+rect.h;}
