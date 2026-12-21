const S=require('./simple.js');const {side,front,frame,ln,pl,rect,circ,floor,db,barH,cable,arrow,AMB,AMBD}=S;
const fs=require('fs');const out=process.argv[2];fs.mkdirSync(out,{recursive:true});
const seat=(x=58,y=164,w=48)=>rect(x,y,w,12)+rect(x+w/2-5,y+12,10,200-y-12,AMBD,0);
const back=(x=50,y=96,h=70)=>rect(x,y,10,h);
const sit=(o={})=>Object.assign({head:[84,92],sh:[84,110],hip:[82,160],kn:[126,160],an:[130,198]},o);
const stand=(o={})=>Object.assign({head:[110,58],sh:[110,76],hip:[110,124],kn:[112,160],an:[110,196]},o);
const E={};
function add(slug,p1,p2,x2){E[slug]=frame(p1,p2,x2);}
// ---------- ESPALDA ----------
const pullTop=(x)=>barH(x-40,x+40,58);
add('dominadas',
 floor()+pullTop(110)+side({head:[122,84],sh:[110,100],hip:[108,148],kn:[112,180],an:[104,196],toe:0,el:[104,80],ha:[106,60],el2:[114,80],ha2:[116,60]}),
 floor()+pullTop(110)+side({head:[120,46],sh:[108,70],hip:[106,118],kn:[112,152],an:[104,170],toe:0,el:[94,96],ha:[104,60]}),
 arrow([180,150],[180,110],['sube',180,100]));
const jalon=(bar1,bar2)=>[
 floor(214)+seat(56,172,48)+rect(122,148,24,12)+cable([112,34],[112,54])+barH(bar1[0],bar1[1],56)+side({head:[80,98],sh:[84,118],hip:[82,168],kn:[128,166],an:[132,210],el:[102,88],ha:[110,58]}),
 floor(214)+seat(56,172,48)+rect(122,148,24,12)+cable([112,34],[112,116])+barH(bar2[0],bar2[1],118)+side({head:[76,98],sh:[82,120],hip:[84,168],kn:[128,166],an:[132,210],el:[70,146],ha:[100,120]})];
let j=jalon([70,150],[72,140]);add('jalon-neutro-cerrado',j[0],j[1],arrow([170,60],[170,100],['al pecho',170,52]));
j=jalon([56,170],[60,160]);add('jalon-prono-abierto',j[0],j[1],arrow([170,60],[170,100],['al pecho',170,52]));
j=jalon([66,156],[70,146]);add('jalon-neutro-o-prono',j[0],j[1],arrow([170,60],[170,100],['al pecho',170,52]));
// remo chest supported
const rowM=(el,ha)=>floor()+seat()+rect(112,96,10,56)+side(sit({head:[96,90],sh:[98,108],el,ha}));
add('remo-chest-supported',rowM([126,120],[150,120])+rect(146,114,8,14,'#94a3b8',2),rowM([80,124],[110,120])+rect(106,114,8,14,'#94a3b8',2),arrow([190,120],[150,120],['codos atrás',140,70]));
// remo banco inclinado mancuernas (prono en banco inclinado)
const incl=`<polygon points="40,170 150,90 158,100 48,180" fill="${AMB}"/>`+rect(60,175,8,25,AMBD,0);
add('remo-banco-inclinado-mancuernas',floor()+incl+side({head:[156,84],sh:[140,100],hip:[78,140],kn:[66,170],an:[52,196],toe:-14,el:[140,126],ha:[140,150]})+db([140,154]),
 floor()+incl+side({head:[156,84],sh:[140,100],hip:[78,140],kn:[66,170],an:[52,196],toe:-14,el:[118,96],ha:[128,122]})+db([128,124]),arrow([40,90],[40,50],['codo arriba',70,40]));
// rear delt maquina (sentado mirando al respaldo, brazos de adelante hacia atrás)
const rd=(el,ha)=>floor()+seat()+rect(108,96,10,60)+side(sit({head:[92,90],sh:[94,108],el,ha}));
add('deltoides-posterior-maquina',rd([122,104],[146,104]),rd([72,104],[52,104]),arrow([150,70],[100,70],['brazos atrás',120,60]));
// pajaros inclinado
add('pajaros-banco-inclinado',floor()+incl+side({head:[156,84],sh:[140,100],hip:[78,140],kn:[66,170],an:[52,196],toe:-14,el:[142,126],ha:[146,148]})+db([146,152]),
 floor()+incl+side({head:[156,84],sh:[140,100],hip:[78,140],kn:[66,170],an:[52,196],toe:-14,el:[118,84],ha:[96,74]})+db([94,74]),arrow([40,90],[40,50],['abre los brazos',80,40]));
// ---------- PECHO ----------
const pressM=(el,ha,o={})=>floor()+seat()+back()+side(sit(Object.assign({head:[66,92],sh:[66,110],hip:[70,160]},o)))+'';
add('press-pecho-maquina',floor()+seat()+back()+side(sit({head:[66,92],sh:[68,110],hip:[70,160],el:[64,132],ha:[96,120]}))+rect(92,110,8,20,'#94a3b8',2),
 floor()+seat()+back()+side(sit({head:[66,92],sh:[68,110],hip:[70,160],el:[100,114],ha:[130,112]}))+rect(126,102,8,20,'#94a3b8',2),arrow([150,150],[190,150],['empuja',170,140]));
const inclSeat=`<polygon points="44,168 60,90 72,92 58,170" fill="${AMB}"/>`;
add('press-inclinado-maquina',floor()+seat()+inclSeat+side(sit({head:[56,84],sh:[64,104],hip:[72,160],el:[62,128],ha:[90,110]}))+rect(86,98,8,20,'#94a3b8',2),
 floor()+seat()+inclSeat+side(sit({head:[56,84],sh:[64,104],hip:[72,160],el:[94,96],ha:[118,78]}))+rect(114,66,8,20,'#94a3b8',2),arrow([150,130],[180,90],['arriba',180,80]));
// floor press
const fp=(el,ha)=>floor()+side({head:[40,186],sh:[58,190],hip:[110,190],kn:[140,162],an:[160,194],toe:12,el,ha})+db([ha[0],ha[1]-4]);
add('floor-press',fp([66,194],[70,168]),fp([60,150],[60,120]),arrow([110,150],[110,110],['empuja',110,100]));
// incline db press
const ib=`<polygon points="40,176 120,110 130,120 50,186" fill="${AMB}"/>`+rect(70,180,8,20,AMBD,0);
add('press-inclinado-mancuernas',floor()+ib+side({head:[118,96],sh:[106,116],hip:[62,160],kn:[96,166],an:[110,196],el:[118,140],ha:[124,114]})+db([124,110]),
 floor()+ib+side({head:[118,96],sh:[106,116],hip:[62,160],kn:[96,166],an:[110,196],el:[128,92],ha:[146,72]})+db([146,68]),arrow([180,130],[180,80],['arriba',180,70]));
// pec deck (vista superior simplificada lateral: brazos atrás → adelante)
add('pec-deck',floor()+seat()+back()+side(sit({head:[66,92],sh:[68,110],hip:[70,160],el:[54,104],ha:[40,98],el2:[52,108],ha2:[38,104]}))+rect(32,88,8,24,'#94a3b8',2),
 floor()+seat()+back()+side(sit({head:[66,92],sh:[68,110],hip:[70,160],el:[96,110],ha:[120,108],el2:[94,112],ha2:[118,112]}))+rect(116,98,8,24,'#94a3b8',2),arrow([60,60],[120,60],['abraza',90,50]));
// cruces en polea (frontal)
add('cruces-polea',floor()+ln([20,40],[20,200],6,'#64748b')+ln([200,40],[200,200],6,'#64748b')+cable([20,110],[54,110])+cable([200,110],[166,110])+front({cx:110,shy:84,hipy:132,armL:[[78,96],[56,110]],armR:[[142,96],[164,110]],legL:[[100,166],[98,198]],legR:[[120,166],[122,198]]}),
 floor()+ln([20,40],[20,200],6,'#64748b')+ln([200,40],[200,200],6,'#64748b')+cable([20,110],[104,118])+cable([200,110],[116,118])+front({cx:110,shy:84,hipy:132,armL:[[86,110],[106,120]],armR:[[134,110],[114,120]],legL:[[100,166],[98,198]],legR:[[120,166],[122,198]]}),
 arrow([40,60],[80,60],['junta',60,48]));
// ---------- BRAZOS ----------
const tri=(el,ha,cy)=>floor()+ln([150,30],[150,200],6,'#64748b')+cable([150,40],ha)+side(stand({head:[100,58],sh:[100,76],hip:[100,124],kn:[102,160],an:[100,196],el,ha}));
add('triceps-polea-cuerda',tri([104,110],[124,98]),tri([104,110],[112,140]),arrow([180,90],[180,140],['extiende',180,80]));
add('triceps-barra-recta',tri([104,110],[124,98])+barH(116,134,98),tri([104,110],[112,140])+barH(104,122,142),arrow([180,90],[180,140],['extiende',180,80]));
add('press-hombro-maquina',floor()+seat()+back()+side(sit({head:[66,92],sh:[68,110],hip:[70,160],el:[86,122],ha:[88,98]}))+rect(84,88,8,20,'#94a3b8',2),
 floor()+seat()+back()+side(sit({head:[66,92],sh:[68,110],hip:[70,160],el:[80,80],ha:[84,52]}))+rect(80,40,8,20,'#94a3b8',2),arrow([130,110],[130,60],['arriba',130,50]));
add('elevaciones-laterales',floor()+front({cx:110,shy:84,hipy:132,armL:[[90,112],[86,138]],armR:[[130,112],[134,138]],legL:[[102,166],[100,198]],legR:[[118,166],[120,198]]})+db([86,142],true)+db([134,142],true),
 floor()+front({cx:110,shy:84,hipy:132,armL:[[72,86],[50,88]],armR:[[148,86],[170,88]],legL:[[102,166],[100,198]],legR:[[118,166],[120,198]]})+db([46,88],true)+db([174,88],true),arrow([30,150],[30,100],['a la altura del hombro',110,224]));
add('curl-biceps-barra',floor()+side(stand({el:[112,102],ha:[116,128]}))+barH(104,132,128),floor()+side(stand({el:[112,102],ha:[128,80]}))+barH(116,144,80),arrow([170,130],[170,85],['sube',170,75]));
add('curl-martillo-sentado',floor()+seat()+back()+side(sit({head:[66,92],sh:[68,110],hip:[70,160],el:[70,134],ha:[76,158]}))+db([76,160],true),
 floor()+seat()+back()+side(sit({head:[66,92],sh:[68,110],hip:[70,160],el:[70,134],ha:[88,108]}))+db([90,106],true),arrow([130,150],[130,105],['sube',130,95]));
// ---------- PIERNAS ----------
const hipBench=rect(18,128,58,16)+rect(40,144,10,56,AMBD,0);
add('hip-thrust',floor()+hipBench+side({head:[64,116],sh:[80,132],hip:[118,170],kn:[158,140],an:[162,192],el:[96,150],ha:[112,158]})+rect(102,152,30,12,'#fbbf24',6),
 floor()+hipBench+side({head:[64,118],sh:[80,132],hip:[122,128],kn:[160,128],an:[164,192],el:[100,128],ha:[114,116]})+rect(106,110,30,12,'#fbbf24',6),arrow([190,180],[190,140],['aprieta glúteo',120,88]));
const sts=`<polygon points="44,150 108,150 108,162 44,162" fill="${AMB}"/><polygon points="40,150 52,150 34,90 22,92" fill="${AMB}"/>`+rect(70,162,10,38,AMBD,0);
add('hip-thrust-sentado',floor()+sts+side({head:[34,82],sh:[42,100],hip:[78,148],kn:[124,140],an:[130,196],el:[70,130],ha:[90,138]})+rect(80,130,30,12,'#fbbf24',6),
 floor()+sts+side({head:[34,82],sh:[42,100],hip:[86,122],kn:[126,124],an:[130,196],el:[70,112],ha:[96,112]})+rect(86,104,30,12,'#fbbf24',6),arrow([170,170],[170,130],['sube cadera',150,80]));
const wall=ln([62,40],[62,200],6,'#64748b');
add('sentadilla-goblet-pared',floor()+wall+side({head:[78,54],sh:[76,72],hip:[76,122],kn:[84,160],an:[80,196],el:[92,96],ha:[96,82]})+db([98,82],true),
 floor()+wall+side({head:[78,96],sh:[76,114],hip:[80,156],kn:[120,150],an:[118,196],el:[96,132],ha:[100,118]})+db([102,118],true),arrow([170,90],[170,140],['baja controlado',150,60]));
const hack=`<polygon points="40,196 70,60 80,62 52,198" fill="${AMB}"/>`;
add('sentadilla-hack',floor()+hack+side({head:[86,44],sh:[82,62],hip:[70,118],kn:[86,158],an:[96,196],el:[92,78],ha:[90,64]}),
 floor()+hack+side({head:[78,92],sh:[74,108],hip:[60,154],kn:[110,150],an:[104,196],el:[86,120],ha:[84,108]}),arrow([170,90],[170,140],['baja',170,80]));
const press45=`<polygon points="30,180 90,180 90,190 30,190" fill="${AMB}"/><polygon points="20,186 32,186 50,120 38,118" fill="${AMB}"/>`+`<polygon points="150,60 200,110 192,118 142,68" fill="#94a3b8"/>`;
add('prensa-45',floor()+press45+side({head:[38,112],sh:[46,128],hip:[80,176],kn:[110,112],an:[146,104],toeP:[154,94],el:[66,160],ha:[84,176]}),
 floor()+press45+side({head:[38,112],sh:[46,128],hip:[80,176],kn:[126,132],an:[164,94],toeP:[172,84],el:[66,160],ha:[84,176]}),arrow([110,70],[150,40],['empuja',100,60]));
const legExt=(kn,an,toe)=>floor()+seat()+back()+side(sit({head:[66,92],sh:[68,110],hip:[72,160],kn,an,toeP:toe,el:[66,140],ha:[80,166]}))+rect(an[0]-6,an[1]-14,12,12,'#94a3b8',3);
add('extension-rodilla',legExt([120,160],[126,198],[138,198]),legExt([120,160],[166,154],[168,140]),arrow([186,196],[186,150],['estira',180,130]));
add('superserie-extension-curl',legExt([120,160],[126,198],[138,198]),legExt([120,160],[166,154],[168,140]),arrow([186,196],[186,150],['estira y luego flexiona',110,224]));
const legCurl=(an,toe)=>floor()+seat()+back()+side(sit({head:[66,92],sh:[68,110],hip:[72,160],kn:[120,160],an,toeP:toe,el:[66,140],ha:[80,166]}))+rect(an[0]-6,an[1]+2,12,12,'#94a3b8',3);
add('curl-femoral',legCurl([166,154],[168,140]),legCurl([126,198],[138,198]),arrow([186,150],[186,196],['flexiona',180,130]));
// frontal abductor/aductor
const fseat=rect(80,150,60,12)+rect(105,162,10,38,AMBD,0);
const legsFront=(spread)=>front({cx:110,shy:94,hipy:142,armL:[[90,122],[88,150]],armR:[[130,122],[132,150]],legL:[[110-spread,150],[106-spread,196]],legR:[[110+spread,150],[114+spread,196]]});
add('abductor-cadera',floor()+fseat+legsFront(10),floor()+fseat+legsFront(40),arrow([70,180],[40,180])+arrow([150,180],[180,180],['abre',110,224]));
add('aductor-cadera',floor()+fseat+legsFront(40),floor()+fseat+legsFront(10),arrow([40,180],[70,180])+arrow([180,180],[150,180],['cierra',110,224]));
const calfS=(an,toe)=>floor()+seat()+side(sit({kn:[126,150],an,toeP:toe,el:[100,132],ha:[118,146]}))+rect(110,140,28,8,'#94a3b8',3)+rect(124,196,30,6,'#64748b',2);
add('talones-sentado',calfS([130,194],[148,198]),calfS([130,184],[146,198]),arrow([186,196],[186,166],['sube talones',150,120]));
add('talones-prensa',floor()+press45+side({head:[38,112],sh:[46,128],hip:[80,176],kn:[126,132],an:[164,94],toeP:[176,98],el:[66,160],ha:[84,176]}),
 floor()+press45+side({head:[38,112],sh:[46,128],hip:[80,176],kn:[126,132],an:[160,98],toeP:[178,84],el:[66,160],ha:[84,176]}),arrow([110,60],[150,40],['empuja con la punta',110,224]));
const chair=rect(60,60,10,110)+rect(70,70,40,10)+rect(30,190,60,8,'#64748b',2);
add('elevacion-rodillas',floor()+chair+side({head:[82,48],sh:[80,66],hip:[80,116],kn:[84,156],an:[82,190],toe:10,el:[94,74],ha:[104,72]}),
 floor()+chair+side({head:[82,48],sh:[80,66],hip:[80,116],kn:[124,108],an:[130,146],toe:10,el:[94,74],ha:[104,72]}),arrow([170,170],[170,120],['rodillas arriba',150,40]));
for(const k in E) fs.writeFileSync(`${out}/${k}.svg`,E[k]);
console.log(Object.keys(E).length);
// sentadilla con barra (agregada)
{const rack=ln([40,40],[40,200],5,'#64748b')+ln([180,40],[180,200],5,'#64748b');
 const a=floor()+rack+side({head:[114,58],sh:[106,78],hip:[106,126],kn:[110,162],an:[108,196],el:[92,92],ha:[96,80]})+barH(66,146,80);
 const b=floor()+rack+side({head:[128,104],sh:[118,122],hip:[82,154],kn:[130,158],an:[114,196],el:[104,136],ha:[108,124]})+barH(78,158,124);
 fs.writeFileSync(`${out}/sentadilla-barra.svg`,frame(a,b,arrow([196,80],[196,130],['baja',196,70])));}
// sentadilla en máquina de palanca (leverage squat) y talones de pie en la misma máquina
{const base=rect(40,194,150,8,'#64748b',2)+ln([40,198],[40,130],6,'#64748b');
 const lever=(sh)=>ln([40,130],[sh[0]+6,sh[1]-2],8,'#94a3b8')+rect(sh[0]-10,sh[1]-10,22,8,AMB,3)+ln([sh[0]+6,sh[1]-2],[sh[0]+24,sh[1]+14],5,'#94a3b8');
 const st={head:[112,58],sh:[108,78],hip:[106,126],kn:[110,162],an:[108,192],el:[124,98],ha:[132,92]};
 const sq={head:[126,104],sh:[118,122],hip:[82,154],kn:[130,158],an:[114,192],el:[136,140],ha:[142,136]};
 fs.writeFileSync(`${out}/sentadilla-palanca.svg`,frame(floor()+base+lever(st.sh)+side(st),floor()+base+lever(sq.sh)+side(sq),arrow([196,80],[196,130],['baja',196,70])));
 const c1={head:[112,58],sh:[108,78],hip:[106,126],kn:[108,162],an:[108,190],toeP:[124,192],el:[124,98],ha:[132,92]};
 const c2={head:[112,46],sh:[108,66],hip:[106,114],kn:[108,150],an:[110,176],toeP:[124,190],el:[124,86],ha:[132,80]};
 fs.writeFileSync(`${out}/talones-de-pie-palanca.svg`,frame(floor()+base+lever(c1.sh)+side(c1),floor()+base+lever(c2.sh)+side(c2),arrow([196,180],[196,140],['sube talones',170,120])));}
