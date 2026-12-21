// Personaje "Nano" estilizado en vista lateral (mira a la derecha).
const C={cap:'#0E2A5C',capB:'#0056A3',top:'#1E4FA0',web:'#cfe0ff',gray:'#C9CDD3',hood:'#B8BDC4',pants:'#1F1F1F',skin:'#F2C9A5',hair:'#1A1A1A',shoeW:'#F4F4F4',shoeB:'#0056A3',shoeK:'#1F1F1F',patch:'#D45A2F',watch:'#111'};
const seg=(a,b,w,col)=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
function torso(sh,hip,w,id){
 const dx=hip[0]-sh[0],dy=hip[1]-sh[1],L=Math.hypot(dx,dy),nx=-dy/L*w/2,ny=dx/L*w/2;
 const p=[[sh[0]+nx,sh[1]+ny],[sh[0]-nx,sh[1]-ny],[hip[0]-nx*0.9,hip[1]-ny*0.9],[hip[0]+nx*0.9,hip[1]+ny*0.9]];
 const pts=p.map(q=>q.join(',')).join(' ');
 // web lines inside
 const lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
 const A=lerp(p[0],p[3],.3),B=lerp(p[1],p[2],.55),Cc=lerp(p[0],p[3],.75),D=lerp(p[1],p[2],.2),E=lerp(sh,hip,.5);
 return `<clipPath id="${id}"><polygon points="${pts}"/></clipPath><polygon points="${pts}" fill="${C.top}" stroke="${C.top}" stroke-width="6" stroke-linejoin="round"/>
 <g clip-path="url(#${id})" stroke="${C.web}" stroke-width="1.3" fill="none" opacity=".85"><path d="M${A} L${E} L${B} M${E} L${Cc} M${E} L${D} M${lerp(A,E,.5)} L${lerp(D,E,.5)}"/></g>
 <path d="M${lerp(p[0],p[1],.1)} L${lerp(sh,hip,.42)}" stroke="#d9302b" stroke-width="2.2"/><rect x="${lerp(sh,hip,.42)[0]-3.5}" y="${lerp(sh,hip,.42)[1]}" width="7" height="9" rx="1.5" fill="#f4e6d3" stroke="#999" stroke-width=".8"/>`;
}
function head(c,tilt=0){
 const [x,y]=c;return `<g transform="rotate(${tilt} ${x} ${y})">
  <rect x="${x-14}" y="${y-14}" width="7" height="10" rx="3" fill="${C.hood}"/>
  <circle cx="${x}" cy="${y}" r="15" fill="${C.skin}"/>
  <path d="M${x-15} ${y+2} Q${x-16} ${y-10} ${x-6} ${y-13} L${x+3} ${y-8} L${x-1} ${y-2} L${x-8} ${y+6} Z" fill="${C.hair}"/>
  <path d="M${x-16} ${y-6} Q${x-14} ${y-20} ${x} ${y-19} Q${x+14} ${y-18} ${x+15} ${y-7} Z" fill="${C.cap}"/>
  <path d="M${x-15} ${y-6} L${x-28} ${y-3} L${x-27} ${y} L${x-13} ${y-1} Z" fill="${C.cap}"/>
  <rect x="${x+4}" y="${y-3}" width="11" height="7" rx="2" fill="none" stroke="#111" stroke-width="2.2"/><line x1="${x-3}" y1="${y-1}" x2="${x+4}" y2="${y-1}" stroke="#111" stroke-width="1.8"/>
  <path d="M${x+8} ${y+8} Q${x+11} ${y+10} ${x+13} ${y+8}" stroke="#7a4a35" stroke-width="1.5" fill="none"/>
 </g>`;
}
function shoe(ankle,dir=1){const [x,y]=ankle;return `<g><path d="M${x-6} ${y-6} L${x+4} ${y-6} L${x+18*dir} ${y+1} Q${x+20*dir} ${y+6} ${x+15*dir} ${y+7} L${x-8} ${y+7} Q${x-9} ${y} ${x-6} ${y-6} Z" fill="${C.shoeW}" stroke="${C.shoeK}" stroke-width="1.5"/><path d="M${x-7} ${y-4} L${x+2} ${y-4} L${x+6} ${y+2} L${x-7} ${y+2} Z" fill="${C.shoeB}"/><path d="M${x+2} ${y+1} Q${x+10*dir} ${y-2} ${x+13*dir} ${y+3}" stroke="${C.shoeB}" stroke-width="2.5" fill="none"/><rect x="${x-8}" y="${y+5}" width="${26}" height="3" rx="1.5" fill="${C.shoeK}" transform="${dir<0?`translate(${-12} 0)`:''}"/></g>`;}
function figure(P,id){
 // P: head, sh, el, ha, hip, kn, an, (back arm optional: el2, ha2)
 let s='';
 if(P.el2) s+=seg(P.sh,P.el2,10,C.top)+seg(P.el2,P.ha2,9,'#aeb3ba')+`<circle cx="${P.ha2[0]}" cy="${P.ha2[1]}" r="4.5" fill="${C.skin}"/>`;
 if(P.kn2) s+=seg(P.hip,P.kn2,13,'#141414')+seg(P.kn2,P.an2,12,'#141414')+shoe(P.an2);
 s+=seg(P.hip,P.kn,13,C.pants)+seg(P.kn,P.an,12,C.pants)+shoe(P.an);
 s+=seg(P.sh,P.head,9,C.skin);
 s+=torso(P.sh,P.hip,26,id);
 s+=`<circle cx="${P.sh[0]}" cy="${P.sh[1]}" r="9" fill="${C.hood}"/>`;
 s+=head(P.head,P.tilt||0);
 s+=seg(P.sh,P.el,11,C.top)+seg(P.el,P.ha,10,C.gray)+`<circle cx="${(P.el[0]*0.25+P.ha[0]*0.75)}" cy="${(P.el[1]*0.25+P.ha[1]*0.75)}" r="4" fill="${C.watch}"/>`+`<circle cx="${P.ha[0]}" cy="${P.ha[1]}" r="5" fill="${C.skin}"/>`;
 // patch hexagon on shoulder
 const [px,py]=[P.sh[0]*0.8+P.el[0]*0.2,P.sh[1]*0.8+P.el[1]*0.2];
 s+=`<polygon points="${[0,1,2,3,4,5].map(i=>[px+5*Math.cos(Math.PI/3*i),py+5*Math.sin(Math.PI/3*i)].join(',')).join(' ')}" fill="${C.patch}" stroke="#fff" stroke-width=".8"/>`;
 return s;
}
module.exports={figure,C};
