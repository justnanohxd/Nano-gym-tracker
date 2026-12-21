// Versión detallada del personaje (vista lateral, mira a la derecha).
const C={cap:'#16326B',capD:'#0E2350',top:'#2152A8',topD:'#173E85',web:'#d6e4ff',sleeve:'#C9CDD3',sleeveD:'#A9AEB6',cuff:'#2152A8',hood:'#BFC4CB',hoodD:'#9EA4AC',pants:'#1F1F1F',pantsL:'#33363b',skin:'#F3CBA8',skinD:'#E2AE88',hair:'#15151A',hairL:'#2b2b33',shoeW:'#F5F5F5',shoeB:'#2152A8',shoeK:'#1F1F1F',patch:'#D45A2F',watch:'#111'};
const L=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
const limb=(a,b,w,col,dark)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),nx=-dy/l,ny=dx/l;
 return `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${dark}" stroke-width="${w+2}" stroke-linecap="round"/><line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/><line x1="${a[0]+nx*w*.22}" y1="${a[1]+ny*w*.22}" x2="${b[0]+nx*w*.22}" y2="${b[1]+ny*w*.22}" stroke="#ffffff" stroke-opacity=".12" stroke-width="${w*.25}" stroke-linecap="round"/>`;};
function torso(sh,hip,w,id){
 const dx=hip[0]-sh[0],dy=hip[1]-sh[1],l=Math.hypot(dx,dy),nx=-dy/l*w/2,ny=dx/l*w/2;
 const p=[[sh[0]+nx,sh[1]+ny],[sh[0]-nx,sh[1]-ny],[hip[0]-nx*.92,hip[1]-ny*.92],[hip[0]+nx*.92,hip[1]+ny*.92]];
 const pts=p.map(q=>q.join(',')).join(' ');
 const web=[];const a=L(sh,hip,.45);
 for(let i=0;i<7;i++){const t=i/7*Math.PI*2;web.push(`M${a} L${a[0]+Math.cos(t)*40},${a[1]+Math.sin(t)*40}`);}
 const ring=r=>`M`+[0,1,2,3,4,5,6,7].map(i=>{const t=i/7*Math.PI*2;return `${a[0]+Math.cos(t)*r},${a[1]+Math.sin(t)*r}`}).join(' L');
 const hem1=L(p[3],p[2],.0),hem2=L(p[3],p[2],1);
 return `<clipPath id="${id}"><polygon points="${pts}"/></clipPath>
 <polygon points="${pts}" fill="${C.topD}" stroke="${C.topD}" stroke-width="8" stroke-linejoin="round"/>
 <polygon points="${pts}" fill="${C.top}" stroke="${C.top}" stroke-width="5" stroke-linejoin="round"/>
 <g clip-path="url(#${id})"><polygon points="${L(p[1],p[0],0)} ${L(p[1],p[0],.32)} ${L(p[2],p[3],.32)} ${p[2]}" fill="${C.topD}" opacity=".55"/>
 <path d="${web.join(' ')} ${ring(9)} ${ring(19)} ${ring(31)}" stroke="${C.web}" stroke-width="1.1" fill="none" opacity=".8"/></g>
 <line x1="${hem1[0]}" y1="${hem1[1]}" x2="${hem2[0]}" y2="${hem2[1]}" stroke="${C.hood}" stroke-width="5" stroke-linecap="round"/>`;
}
function lanyard(sh,hip,w){const dx=hip[0]-sh[0],dy=hip[1]-sh[1],l=Math.hypot(dx,dy),nx=-dy/l*w*.32,ny=dx/l*w*.32;
 const top=[sh[0]+nx,sh[1]+ny],end=[L(sh,hip,.5)[0]+nx,L(sh,hip,.5)[1]+ny];
 return `<path d="M${top} L${end}" stroke="#1b1b1b" stroke-width="3.2"/><path d="M${top} L${end}" stroke="#e23b3b" stroke-width="1.2" stroke-dasharray="2 3"/><g transform="translate(${end[0]-5},${end[1]})"><rect width="10" height="13" rx="2" fill="#f6ecdc" stroke="#8a8a8a" stroke-width=".8"/><rect x="2" y="2" width="6" height="4" fill="#e9b46a"/><rect x="2" y="8" width="6" height="1.5" fill="#999"/></g>`;}
function head(c,tilt=0){
 const [x,y]=c;return `<g transform="rotate(${tilt} ${x} ${y})">
  <path d="M${x-17} ${y+4} Q${x-22} ${y+16} ${x-10} ${y+20} L${x-4} ${y+12} Z" fill="${C.hood}" stroke="${C.hoodD}" stroke-width="1"/>
  <path d="M${x-15} ${y-4} Q${x-17} ${y+12} ${x-6} ${y+17} Q${x+8} ${y+21} ${x+14} ${y+11} Q${x+19} ${y+2} ${x+16} ${y-6} Z" fill="${C.skin}"/>
  <path d="M${x+2} ${y+15} Q${x+10} ${y+16} ${x+14} ${y+11}" stroke="${C.skinD}" stroke-width="1.4" fill="none"/>
  <ellipse cx="${x-6}" cy="${y+4}" rx="3.2" ry="4.4" fill="${C.skinD}"/>
  <path d="M${x-17} ${y+6} L${x-19} ${y-8} L${x-12} ${y-4} L${x-14} ${y-14} L${x-5} ${y-8} L${x+2} ${y-16} L${x+6} ${y-8} L${x+14} ${y-13} L${x+12} ${y-5} L${x+19} ${y-4} L${x+15} ${y+1} L${x+9} ${y-2} L${x+6} ${y+3} L${x-1} ${y-2} L${x-9} ${y+2} Z" fill="${C.hair}"/>
  <path d="M${x+2} ${y-12} L${x+5} ${y-6} M${x+10} ${y-9} L${x+11} ${y-4}" stroke="${C.hairL}" stroke-width="1.2"/>
  <path d="M${x-18} ${y-8} Q${x-16} ${y-25} ${x} ${y-24} Q${x+16} ${y-23} ${x+17} ${y-9} Q${x} ${y-13} ${x-18} ${y-8} Z" fill="${C.cap}"/>
  <path d="M${x-6} ${y-23} Q${x+6} ${y-22} ${x+14} ${y-12}" stroke="${C.capD}" stroke-width="1.2" fill="none"/>
  <circle cx="${x-1}" cy="${y-24}" r="1.8" fill="${C.capD}"/>
  <path d="M${x-17} ${y-9} Q${x-26} ${y-9} ${x-33} ${y-4} L${x-31} ${y-1} Q${x-24} ${y-4} ${x-15} ${y-4} Z" fill="${C.capD}"/>
  <path d="M${x+5} ${y-3} L${x+11} ${y-4} M${x+14} ${y-4} L${x+17} ${y-3}" stroke="${C.hair}" stroke-width="1.8" stroke-linecap="round"/>
  <rect x="${x+4}" y="${y-1.5}" width="10" height="7.5" rx="2" fill="#bcd7ff" fill-opacity=".35" stroke="#111" stroke-width="2"/>
  <line x1="${x-6}" y1="${y+1}" x2="${x+4}" y2="${y+1}" stroke="#111" stroke-width="1.8"/>
  <ellipse cx="${x+10.5}" cy="${y+2.6}" rx="1.6" ry="2.2" fill="#1a1a1a"/><circle cx="${x+11}" cy="${y+2}" r=".6" fill="#fff"/>
  <path d="M${x+17} ${y+4} L${x+19} ${y+8} L${x+16} ${y+9}" stroke="${C.skinD}" stroke-width="1.3" fill="none" stroke-linejoin="round"/>
  <path d="M${x+11} ${y+13} Q${x+14} ${y+14} ${x+16} ${y+12}" stroke="#8a4b38" stroke-width="1.4" fill="none" stroke-linecap="round"/>
 </g>`;}
function shoe(an,dir=1){const [x,y]=an;return `<g>
 <path d="M${x-7} ${y-9} L${x+4} ${y-9} L${x+6} ${y-2} L${x+19} ${y+1} Q${x+23} ${y+5} ${x+19} ${y+8} L${x-8} ${y+8} Q${x-10} ${y} ${x-7} ${y-9} Z" fill="${C.shoeW}" stroke="${C.shoeK}" stroke-width="1.4"/>
 <path d="M${x-7} ${y-9} L${x+4} ${y-9} L${x+5} ${y-4} L${x-8} ${y-3} Z" fill="${C.shoeB}"/>
 <path d="M${x+6} ${y-1} L${x+19} ${y+1} Q${x+22} ${y+4} ${x+19} ${y+5} L${x+8} ${y+4} Z" fill="${C.shoeK}"/>
 <path d="M${x-8} ${y+1} L${x+1} ${y} L${x+2} ${y+5} L${x-8} ${y+5} Z" fill="${C.shoeB}"/>
 <path d="M${x-3} ${y+2} Q${x+6} ${y-1} ${x+12} ${y+3}" stroke="${C.shoeB}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
 <rect x="${x-9}" y="${y+7}" width="31" height="3.4" rx="1.7" fill="${C.shoeK}"/><rect x="${x-9}" y="${y+5.5}" width="31" height="2" fill="#fff"/></g>`;}
function arm(sh,el,ha,front){
 const sl=L(sh,el,.55);const cuffA=L(el,ha,.78),cuffB=L(el,ha,.9);
 let s=limb(sh,sl,13,front?C.top:C.topD,C.topD)+limb(sl,el,10.5,C.sleeve,C.sleeveD)+limb(el,cuffA,10,C.sleeve,C.sleeveD)+limb(cuffA,cuffB,10.5,C.cuff,C.topD);
 if(front){const w=L(el,ha,.7);s+=`<circle cx="${w[0]}" cy="${w[1]}" r="4.2" fill="${C.watch}"/><circle cx="${w[0]}" cy="${w[1]}" r="2" fill="#2a3a55"/>`;}
 s+=`<circle cx="${ha[0]}" cy="${ha[1]}" r="5.6" fill="${C.skin}" stroke="${C.skinD}" stroke-width="1"/>`;return s;}
function patch(sh,el){const [px,py]=L(sh,el,.28);return `<polygon points="${[0,1,2,3,4,5].map(i=>[px+6*Math.cos(Math.PI/3*i+Math.PI/6),py+6*Math.sin(Math.PI/3*i+Math.PI/6)].join(',')).join(' ')}" fill="${C.patch}" stroke="#fff" stroke-width="1"/><path d="M${px-2.5} ${py+2} L${px} ${py-2.5} L${px+2.5} ${py+2}" stroke="#fff" stroke-width="1.2" fill="none"/>`;}
function figure(P,id){
 let s='';
 if(P.el2) s+=arm(P.sh,P.el2,P.ha2,false);
 if(P.kn2) s+=limb(P.hip,P.kn2,15,'#151517','#0b0b0c')+limb(P.kn2,P.an2,13,'#151517','#0b0b0c')+shoe(P.an2);
 s+=limb(P.hip,P.kn,15,C.pants,'#0b0b0c')+limb(P.kn,P.an,13,C.pants,'#0b0b0c')+shoe(P.an);
 s+=limb(P.sh,P.head,10,C.skin,C.skinD);
 s+=torso(P.sh,P.hip,30,id)+lanyard(P.sh,P.hip,30);
 s+=`<path d="M${P.sh[0]-9} ${P.sh[1]-2} Q${P.sh[0]} ${P.sh[1]-10} ${P.sh[0]+9} ${P.sh[1]-2} Q${P.sh[0]} ${P.sh[1]+5} ${P.sh[0]-9} ${P.sh[1]-2} Z" fill="${C.hood}" stroke="${C.hoodD}" stroke-width="1"/>`;
 s+=head(P.head,P.tilt||0);
 s+=arm(P.sh,P.el,P.ha,true)+patch(P.sh,P.el);
 return s;}
module.exports={figure,C};
