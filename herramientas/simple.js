// Generador de ilustraciones simples (figura genérica) para la enciclopedia.
const B='#38bdf8',AMB='#f59e0b',AMBD='#b45309',BAR='#fbbf24',CAB='#94a3b8',G='#10b981',FLOOR='#334155';
const ln=(a,b,w=11,c=B)=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const pl=(pts,w=11,c=B)=>`<polyline points="${pts.map(p=>p.join(',')).join(' ')}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
const rect=(x,y,w,h,c=AMB,r=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const circ=(c,r,col=B)=>`<circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="${col}"/>`;
const floor=(y=200)=>ln([12,y],[208,y],3,FLOOR);
const db=(c,v=false)=>v?`${rect(c[0]-3,c[1]-9,6,18,'#94a3b8',2)}${rect(c[0]-6,c[1]-12,12,5,'#64748b',2)}${rect(c[0]-6,c[1]+7,12,5,'#64748b',2)}`:`${rect(c[0]-9,c[1]-3,18,6,'#94a3b8',2)}${rect(c[0]-12,c[1]-6,5,12,'#64748b',2)}${rect(c[0]+7,c[1]-6,5,12,'#64748b',2)}`;
const barH=(x1,x2,y)=>ln([x1,y],[x2,y],6,BAR);
const cable=(a,b)=>ln(a,b,2,CAB);
const arrow=(a,b,label)=>`<path d="M${a[0]} ${a[1]} L${b[0]} ${b[1]}" stroke="${G}" stroke-width="4" marker-end="url(#a)"/>`+(label?`<text x="${label[1]}" y="${label[2]}" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="700" fill="${G}">${label[0]}</text>`:'');
// figura lateral: P={head,sh,hip,kn,an,toe?,el,ha,el2?,ha2?,kn2?,an2?}
function side(P){let s='';
 if(P.el2) s+=pl([P.sh,P.el2,P.ha2],10,'#2b8fc4');
 if(P.kn2) s+=pl([P.hip,P.kn2,P.an2],11,'#2b8fc4')+ln(P.an2,[P.an2[0]+(P.toe2||14),P.an2[1]],11,'#2b8fc4');
 s+=pl([P.hip,P.kn,P.an],11)+ln(P.an,P.toeP||[P.an[0]+(P.toe||14),P.an[1]],11);
 s+=ln(P.sh,P.hip,12);
 s+=circ(P.head,13);
 s+=pl([P.sh,P.el,P.ha],10);
 return s;}
// figura frontal: P={head,sh(y),hip(y),cx, armL:[el,ha], armR, legL:[kn,an], legR}
function front(P){const cx=P.cx;let s='';
 const shL=[cx-14,P.shy],shR=[cx+14,P.shy],hL=[cx-8,P.hipy],hR=[cx+8,P.hipy];
 s+=pl([hL,...P.legL],11)+pl([hR,...P.legR],11);
 s+=`<polygon points="${shL} ${shR} ${hR} ${hL}" fill="${B}" stroke="${B}" stroke-width="8" stroke-linejoin="round"/>`;
 s+=circ([cx,P.shy-20],13);
 s+=pl([shL,...P.armL],10)+pl([shR,...P.armR],10);
 return s;}
function frame(p1,p2,extra2){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 240">
<rect width="440" height="240" rx="14" fill="#0e172a"/>
<defs><marker id="a" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="${G}"/></marker></defs>
<g font-family="sans-serif" font-size="13" font-weight="700" fill="#94a3b8"><text x="110" y="24" text-anchor="middle">1 · INICIO</text><text x="330" y="24" text-anchor="middle">2 · FINAL</text></g>
<line x1="220" y1="36" x2="220" y2="222" stroke="#1e293b" stroke-width="2"/>
<g>${p1}</g><g transform="translate(220,0)">${p2}${extra2||''}</g></svg>`;}
module.exports={side,front,frame,ln,pl,rect,circ,floor,db,barH,cable,arrow,AMB,AMBD};
