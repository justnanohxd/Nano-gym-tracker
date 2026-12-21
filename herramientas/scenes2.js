const {figure}=require('./fig2.js');const fs=require('fs');
const frame=(title1,title2,p1,p2,tag2,arrow)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 240" width="880" height="480">
<rect width="440" height="240" rx="14" fill="#0e172a"/>
<defs><marker id="a" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#10b981"/></marker></defs>
<g font-family="sans-serif" font-size="13" font-weight="700" fill="#94a3b8"><text x="110" y="24" text-anchor="middle">${title1}</text><text x="330" y="24" text-anchor="middle">${title2}</text></g>
<line x1="220" y1="36" x2="220" y2="222" stroke="#1e293b" stroke-width="2"/>
<g>${p1}</g><g transform="translate(220,0)">${p2}${tag2}</g>${arrow||''}</svg>`;
// HIP THRUST
const bench=`<line x1="10" y1="200" x2="210" y2="200" stroke="#334155" stroke-width="3"/><rect x="14" y="128" width="58" height="16" rx="4" fill="#f59e0b"/><rect x="36" y="144" width="10" height="56" fill="#b45309"/>`;
const h1=bench+figure({head:[60,112],tilt:-10,sh:[78,134],hip:[118,170],kn:[158,140],an:[160,190],el:[92,150],ha:[112,160],kn2:[150,142],an2:[150,190]},'t1')+`<rect x="100" y="154" width="34" height="12" rx="6" fill="#fbbf24"/>`;
const h2=bench+figure({head:[58,114],tilt:-20,sh:[78,134],hip:[124,128],kn:[162,130],an:[162,190],el:[96,128],ha:[114,118],kn2:[154,132],an2:[152,190]},'t2')+`<rect x="106" y="110" width="34" height="12" rx="6" fill="#fbbf24"/>`;
fs.writeFileSync('/tmp/enc3/hip.svg',frame('1 · INICIO','2 · FINAL',h1,h2,'<text x="118" y="80" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="700" fill="#10b981">aprieta glúteo</text>','<path d="M150 186 L150 150" stroke="#10b981" stroke-width="4" marker-end="url(#a)"/>'));
// JALÓN
const mach=(barY)=>`<line x1="10" y1="214" x2="210" y2="214" stroke="#334155" stroke-width="3"/><rect x="56" y="172" width="48" height="12" rx="4" fill="#f59e0b"/><rect x="74" y="184" width="10" height="30" fill="#b45309"/><rect x="124" y="148" width="24" height="12" rx="5" fill="#f59e0b"/><line x1="112" y1="34" x2="112" y2="${barY}" stroke="#94a3b8" stroke-width="2"/>`;
const bar=(y)=>`<line x1="74" y1="${y}" x2="150" y2="${y}" stroke="#fbbf24" stroke-width="6" stroke-linecap="round"/>`;
const j1=mach(52)+figure({head:[82,94],sh:[84,120],hip:[82,168],kn:[128,166],an:[132,206],el:[106,94],ha:[114,58],el2:[100,96],ha2:[108,60]},'t3')+bar(54);
const j2=mach(118)+figure({head:[76,96],tilt:-6,sh:[82,122],hip:[84,168],kn:[128,166],an:[132,206],el:[70,146],ha:[102,122],el2:[76,148],ha2:[104,124]},'t4')+bar(120);
fs.writeFileSync('/tmp/enc3/jalon.svg',frame('1 · INICIO','2 · FINAL',j1,j2,'<text x="160" y="52" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="700" fill="#10b981">barra al pecho</text><path d="M160 62 L160 100" stroke="#10b981" stroke-width="4" marker-end="url(#a)"/>'));
