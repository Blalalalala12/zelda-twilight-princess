/* app.js - Logik und Zeichnung der App. Inhalte stehen in daten.js, Aussehen in style.css */
const FR='<svg class="c tl"><use href="#corner"/></svg><svg class="c tr"><use href="#corner"/></svg><svg class="c bl"><use href="#corner"/></svg><svg class="c br"><use href="#corner"/></svg>';


const TABS=[['fort','Fortschritt'],['karte','Karte'],['notiz','Notizen']];

const BUGS=BG.map(b=>b[0]);
const bugRow=b=>`<div class="note"><div class="row"><b>${b[0]}</b><label style="flex:none"><input type="checkbox" data-b="${b[0]}m" ${S.bugs[b[0]+'m']?'checked':''}> ♂</label><label style="flex:none"><input type="checkbox" data-b="${b[0]}w" ${S.bugs[b[0]+'w']?'checked':''}> ♀</label><button class="btn" data-bm="${b[1]}">Karte</button></div><small>${b[2]}</small></div>`;
const SKILLS=['Schlussschlag','Schildschlag','Rückenhieb','Helmspalter','Todesstoß','Sprungangriff','Große Drehung'];
let S={tab:'fort',heart:0,poe:0,bugs:{},skills:{},regs:{},notes:[],pins:[],mirror:true,sel:null,filter:'alle',regPos:{},calOn:false,calSel:null,flt:{},fog:false,sheet:false,addMode:false,area:null,item:null,zv:{},items:{},inv:{},rdy:false};
try{Object.assign(S,JSON.parse(localStorage.getItem('tpnb')||'{}'));S.tab='fort';S.calOn=false;S.area=null;S.item=null}catch(e){}
const save=()=>{try{localStorage.setItem('tpnb',JSON.stringify(S))}catch(e){}};
const $=s=>document.querySelector(s),esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const rn=id=>(REG.find(r=>r.id===id)||{n:'Überall'}).n;
function nav(){$('#tabs').innerHTML=TABS.map(t=>`<button role="tab" aria-selected="${S.tab===t[0]}" data-t="${t[0]}">${t[1]}</button>`).join('');}
$('#tabs').onclick=e=>{const t=e.target.dataset.t;if(t){S.tab=t;render()}};
function ctr(k,label,max){return `<div class="ctr"><b>${S[k]}<small style="font-size:16px;color:var(--mut)"> / ${max}</small></b><span>${label}</span><div class="bar"><i style="width:${S[k]/max*100}%"></i></div><div class="pm"><button data-d="${k}:-1" aria-label="${label} weniger">−</button><button data-d="${k}:1" aria-label="${label} mehr">+</button></div></div>`}
function fort0(){
const nb=Object.values(S.bugs).filter(Boolean).length,ns=Object.values(S.skills).filter(Boolean).length;
return `<section class="panel">${FR}<h2>Sammelstand</h2><p class="sub">Tippe + und −, sobald du etwas gefunden hast.</p>
<div class="cnt">${ctr('heart','Herzteile',45)}${ctr('poe','Seelen der Irrlichter',60)}</div></section>
<section class="panel">${FR}<h2>Goldene Käfer <small style="color:var(--mut);font-family:inherit;font-size:16px">${nb} / 24</small></h2>
<div class="bar" style="margin:6px 0"><i style="width:${nb/24*100}%"></i></div>
<div class="bugs">${BG.map(bugRow).join('')}</div><p class="sub">Richtungen nach der Wii-Version. Goldene Käfer glühen nachts.</p></section>
<section class="panel">${FR}<h2>Verborgene Fähigkeiten <small style="color:var(--mut);font-family:inherit;font-size:16px">${ns} / 7</small></h2>
<ul class="chk">${SKILLS.map(k=>`<li><label><input type="checkbox" data-s="${k}" ${S.skills[k]?'checked':''}><span>${k}</span></label></li>`).join('')}</ul></section>
<section class="panel">${FR}<h2>Besuchte Gebiete</h2>
<ul class="chk">${REG.map(r=>`<li><label><input type="checkbox" data-r="${r.id}" ${S.regs[r.id]?'checked':''}><span>${r.n}</span></label></li>`).join('')}</ul></section>`}
function noteList(reg){const l=S.notes.filter(n=>!reg||reg==='alle'||n.reg===reg);
return l.length?l.map(n=>`<article class="note"><h4>${esc(n.title||'Ohne Titel')}</h4><small>${rn(n.reg)} · ${n.d}</small><p>${esc(n.text)}</p><button class="btn" data-dn="${n.id}">Löschen</button></article>`).join(''):'<p class="empty">Noch nichts notiert. Schreib auf, was du dir merken willst.</p>'}
function notiz(){return `<section class="panel">${FR}<h2>Neue Notiz</h2>
<input type="text" id="nt" placeholder="Titel, z. B. Irrlicht hinter dem Wasserfall"><textarea id="nx" rows="4" placeholder="Was musst du dir merken?"></textarea>
<div class="row"><select id="nr" aria-label="Gebiet"><option value="">Überall</option>${REG.map(r=>`<option value="${r.id}">${r.n}</option>`).join('')}</select><button class="btn pri" id="ns">Notiz speichern</button></div></section>
<section class="panel">${FR}<h2>Meine Notizen</h2><div class="chips"><button class="chip" aria-pressed="${S.filter==='alle'}" data-f="alle">Alle</button>${REG.map(r=>`<button class="chip" aria-pressed="${S.filter===r.id}" data-f="${r.id}">${r.n}</button>`).join('')}</div>${noteList(S.filter)}</section>`}
let W=600,H=685,M=false;const BUNDLED='karte.webp',BR=0.7345,imgOn=()=>S.useImg!==false,REGI3={ordon:[0.601,0.623],faron:[0.416,0.848],feld:[0.507,0.517],eldin:[0.848,0.310],lanayru:[0.517,0.758],schloss:[0.497,0.278],wueste:[0.149,0.581],schnee:[0.193,0.204],see:[0.872,0.397],stadt:[0.503,0.397],kakariko:[0.402,0.669],hain:[0.287,0.361]},REG0=Object.fromEntries(REG.map(r=>[r.id,[r.x,r.y]])),REGI={ordon:[.59,.875],faron:[.51,.69],feld:[.57,.54],eldin:[.84,.325],lanayru:[.41,.49],schloss:[.55,.34],wueste:[.22,.525],schnee:[.26,.25],see:[.57,.10],stadt:[.57,.405],kakariko:[.79,.51],hain:[.45,.65]},REGI2={ordon:[.62,.875],faron:[.47,.775],feld:[.56,.50],eldin:[.88,.36],lanayru:[.34,.47],schloss:[.54,.34],wueste:[.13,.66],schnee:[.20,.20],see:[.54,.05],stadt:[.54,.43],kakariko:[.79,.53],hain:[.41,.69]},X=x=>M?W-x:x;
function mapSvg(){
const IMG=imgOn(),TN=imgOn()&&S.tint===true,ir=S.img?(S.imgR||1):BR,RI=S.img?(ir<1.03?REGI2:REGI):REGI3;M=S.mirror&&!IMG;W=600;H=IMG?Math.round(600*ir):685;REG.forEach(r=>{const q=(IMG?(S.regPos[r.id]||RI[r.id]):REG0[r.id]);r.x=IMG?q[0]*W:q[0];r.y=IMG?q[1]*H:q[1]});
const g=id=>REG.find(r=>r.id===id),T=M?`transform="translate(${W} 0) scale(-1 1)"`:'';
let sd=7;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
const area=(n,x0,y0,x1,y1,sym,cl,fill)=>Array.from({length:n},(_,i)=>{const sc=(.7+R()*.7).toFixed(2);return `<g transform="translate(${(x0+R()*(x1-x0)).toFixed(0)} ${(y0+R()*(y1-y0)).toFixed(0)}) scale(${sc})"><use href="#${sym}" class="${cl}" style="animation-delay:${(i%7)*.4}s" ${fill?`fill="${fill}"`:''}/></g>`}).join('');
const ink='#4a2f1a',water='#b3c3bd';
const corner=[['translate(8 8)'],['translate(592 8) scale(-1 1)'],['translate(8 592) scale(1 -1)'],['translate(592 592) scale(-1 -1)']].map(c=>`<use href="#corner" width="64" height="64" transform="${c[0]}"/>`).join('');
sd=11;
const place=(x,y,sc,sym,fill,cl,i)=>`<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${sc.toFixed(2)})"><use href="#${sym}" ${fill?`fill="${fill}"`:''} ${cl?`class="${cl}" style="animation-delay:${(i%7)*.4}s"`:''}/></g>`;
const ridge=(pts,n,sc,fill)=>{const o=[];for(let i=0;i<n;i++){const t=i/(n-1)*(pts.length-1),k=Math.min(Math.floor(t),pts.length-2),f=t-k,a=pts[k],b=pts[k+1];o.push([a[0]+(b[0]-a[0])*f+(R()-.5)*22,a[1]+(b[1]-a[1])*f+(R()-.5)*22,sc*(.8+R()*.6)])}return o.sort((u,v)=>u[1]-v[1]).map(m=>place(m[0],m[1],m[2],'mt',fill)).join('')};
const wood=(cx,cy,rx,ry,n,sc,fl)=>{const o=[];while(o.length<n){const x=R()*2-1,y=R()*2-1;if(x*x+y*y<1)o.push([cx+x*rx,cy+y*ry,sc*(.7+R()*.5)])}return o.sort((u,v)=>u[1]-v[1]).map((t,i)=>place(t[0],t[1],t[2],'tr',fl||'',i%3?'':'sway',i)).join('')};
const vil=(x,y)=>[[-7,-3],[0,-6],[7,-2],[-3,4],[5,5]].map(h=>`<rect x="${x+h[0]-3}" y="${y+h[1]-3}" width="6" height="5" fill="#e8c795" stroke="${ink}" stroke-width=".8"/>`).join('');
const compass=`<g transform="translate(60 622)"><circle r="38" fill="#ecd9a8" fill-opacity=".9" stroke="${ink}" stroke-width="1.5"/><circle r="32" fill="none" stroke="${ink}" stroke-dasharray="1 3"/><path d="M0-30 5-5 30 0 5 5 0 30-5 5-30 0-5-5Z" fill="${ink}"/><path d="M0-30 5-5 0 0Z" fill="#f2d98c"/><text y="-33" text-anchor="middle" font-size="12" font-weight="700" fill="${ink}" font-family="Cinzel,serif">N</text></g>`;
const blob=(cx,cy,rx,ry)=>{const n=9,P=[];for(let i=0;i<n;i++){const a=i/n*6.283,r=.82+R()*.36;P.push([cx+Math.cos(a)*rx*r,cy+Math.sin(a)*ry*r])}let d=`M${((P[0][0]+P[n-1][0])/2).toFixed(0)} ${((P[0][1]+P[n-1][1])/2).toFixed(0)}`;for(let i=0;i<n;i++){const q=P[i],m=P[(i+1)%n];d+=`Q${q[0].toFixed(0)} ${q[1].toFixed(0)} ${((q[0]+m[0])/2).toFixed(0)} ${((q[1]+m[1])/2).toFixed(0)}`}return d+'Z'};
const SUB=[['Hyrule-Ebene: Ober-Lanayru',262,158],['Hyrule-Ebene: Unter-Lanayru',205,256],['Hyrule-Ebene: Ober-Eldin',480,326],['Hyrule-Ebene: Unter-Eldin',452,448],['Hyrule-Ebene: Faron',405,478],['Spiegelkammer',80,262],['Schneegipfel-Ruinen',100,198],['Alt-Kakariko',444,198],['Brücke von Eldin',482,236],['Zeitempel',205,460],['Waldtempel',300,470]];
const OVL=`<rect width="${W}" height="${H}" fill="url(#ev)"/><rect x="2" y="2" width="${W-4}" height="${H-4}" rx="16" fill="none" stroke="#7fd6c9" stroke-opacity=".35" stroke-width="1.5"/>`;
const MF=TN?'#d6f1ec':'#f2d98c',MS=TN?'#02302d':ink,LF=TN?'#e6fffb':'#3a2412',LH=TN?'#0b1517':'#ecc27a';
let s=`<svg class="map" viewBox="0 0 ${W} ${H}" role="img" aria-label="Gezeichnete Karte von Hyrule" id="msvg"><defs>
<radialGradient id="vg" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#8a5a2b" stop-opacity="0"/><stop offset="1" stop-color="#5a3414" stop-opacity=".6"/></radialGradient>
<radialGradient id="mi"><stop offset="0" stop-color="#fff6dc" stop-opacity=".5"/><stop offset="1" stop-color="#fff6dc" stop-opacity="0"/></radialGradient>
<filter id="pp"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .3 0 0 0 0 .18 0 0 0 0 .08 0 0 0 .22 0"/></filter>
<filter id="st"><feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="3" seed="9"/><feColorMatrix values="0 0 0 0 .45 0 0 0 0 .28 0 0 0 0 .1 0 0 0 .5 -.12"/></filter>
<g id="mt" stroke="${ink}" stroke-width="1" stroke-linejoin="round"><path d="M-11 6 0-11 11 6Z"/><path d="M0-11 11 6H3Z" fill="#3a2412" fill-opacity=".28" stroke="none"/><path d="M-5-1-2 6M-1-5 1 1" fill="none" stroke-opacity=".6"/></g>
<g id="tr" fill="#7b8340" stroke="#3a3a1c" stroke-width=".8"><path d="M0-9 5-1H-5ZM0-4 6 5H-6Z"/></g>
<filter id="sh"><feColorMatrix type="matrix" values=".395 .186 .035 0 .014  .1785 .65 .0658 0 .028  .168 .329 .362 0 .028  0 0 0 1 0"/></filter>
<filter id="gl" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<radialGradient id="ev" cx=".5" cy=".5" r=".72"><stop offset=".62" stop-color="#0b1517" stop-opacity="0"/><stop offset="1" stop-color="#0b1517" stop-opacity=".72"/></radialGradient>
<filter id="bio" x="-15%" y="-15%" width="130%" height="130%"><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="3" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="38"/><feGaussianBlur stdDeviation="9"/></filter>
<filter id="rl"><feTurbulence type="fractalNoise" baseFrequency=".012 .02" numOctaves="4" seed="2" result="t"/><feDiffuseLighting in="t" surfaceScale="5" lighting-color="#fff6dc" diffuseConstant="1.1"><feDistantLight azimuth="225" elevation="55"/></feDiffuseLighting></filter></defs>
${IMG?`<image href="${S.img||BUNDLED}" width="${W}" height="${H}" preserveAspectRatio="none" ${TN?'filter="url(#sh)"':''} ${T}/>${IMG?OVL:''}`:''}<g ${T}${IMG?' display="none"':''}>
<rect width="${W}" height="${H}" fill="#e8b663"/>
<rect width="${W}" height="${H}" filter="url(#rl)" style="mix-blend-mode:multiply" opacity=".35"/>
${ridge([[20,35],[100,50],[165,95]],10,1.1,'#f0c680')}${ridge([[585,40],[570,120],[590,205]],8,1.1,'#f0c680')}${ridge([[450,445],[520,432],[588,475]],9,1.2,'#f0c680')}${ridge([[20,170],[60,215]],4,.8,'#f0c680')}
${wood(495,575,80,58,80,.85,'#c79a52')}
<path d="M295 78C260 70 230 85 215 92C170 100 150 105 148 125C146 150 138 175 142 195C132 215 105 215 98 208" fill="none" stroke="#8f84b8" stroke-width="15" stroke-linecap="round"/><path d="M295 78C260 70 230 85 215 92C170 100 150 105 148 125C146 150 138 175 142 195C132 215 105 215 98 208" fill="none" stroke="#e4dcef" stroke-width="11" stroke-linecap="round"/>
${['M395 100C440 95 510 120 520 175C530 230 470 245 440 270','M395 100C370 140 382 200 372 250C365 290 345 310 330 322','M330 322C300 330 272 336 250 340'].map(d=>`<path d="${d}" fill="none" stroke="#3d4f5a" stroke-width="15" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#6f8594" stroke-width="11" stroke-linecap="round"/><path class="flow" d="${d}" fill="none" stroke="#d6e6ee" stroke-opacity=".7" stroke-width="1.6"/>`).join('')}
${['M333 662V585L331 520L333 478','M331 505C300 505 260 505 240 515','M279 478C290 500 300 500 331 505','M230 470V495','M333 380L334 345','M334 330L324 308','M321 252C321 230 330 215 334 205','M250 300C255 280 262 260 267 250C275 225 300 205 322 195','M334 160C330 130 324 100 321 76','M335 62H380','M360 300C390 290 400 288 400 285','M505 300C520 290 535 280 545 265','M375 400C385 390 388 388 390 384','M410 388C425 400 436 410 444 418','M444 418C440 390 430 350 432 340','M470 425C500 430 515 410 521 395','M444 188C450 220 448 240 448 250','M548 270C560 320 560 350 525 380','M60 278V345','M190 390C210 380 215 370 215 360'].map(d=>`<path d="${d}" fill="none" stroke="#5e6b45" stroke-width="8" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#231a14" stroke-width="5" stroke-linecap="round"/>`).join('')}
<path d="${blob(282,80,20,16)}" fill="#6f8594" stroke="#3d4f5a"/><path d="${blob(234,350,62,52)}" fill="#6f8594" stroke="#3d4f5a" stroke-width="2"/>${[330,346,362].map((y,i)=>`<path class="wave" d="M${200+i*8} ${y}q12-7 24 0t24 0" fill="none" stroke="#d6e6ee" stroke-opacity=".7"/>`).join('')}
${[[334,190,45,38],[267,272,20,30],[334,330,24,20],[448,285,62,58],[444,170,24,17],[548,254,26,20],[521,388,14,26],[444,425,34,16],[390,384,26,13],[333,425,55,50],[225,518,32,18],[230,470,11,9],[279,480,15,13],[130,405,75,45,'#4a2e22'],[62,370,22,18,'#4a2e22'],[60,268,10,10],[344,628,15,14],[333,665,15,9],[321,62,18,14],[394,58,15,15]].map(b=>`<path d="${blob(b[0],b[1],b[2],b[3])}" fill="${b[4]||'#231a14'}" stroke="#5e6b45" stroke-opacity=".7" stroke-width="1.5"/>`).join('')}
<rect x="309" y="240" width="24" height="24" fill="#231a14" stroke="#e0c58a"/><rect x="304" y="284" width="34" height="22" fill="#231a14" stroke="#e0c58a"/><path d="M309 252H333M321 240V264M304 295H338M321 284V306" stroke="#e0c58a" stroke-width=".8"/>
${vil(344,628)}${vil(521,388)}
<ellipse class="mist" cx="150" cy="150" rx="100" ry="22" fill="url(#mi)"/><ellipse class="mist" style="animation-delay:-8s" cx="300" cy="560" rx="110" ry="20" fill="url(#mi)"/>
${[0,1,2,3,4,5].map(i=>`<circle class="snow" style="animation-delay:${i*.7}s" cx="${130+i*22}" cy="108" r="1.8" fill="#fff"/>`).join('')}
</g>
<g ${IMG?'display="none"':''}><rect width="${W}" height="${H}" filter="url(#st)" opacity=".5"/><rect width="${W}" height="${H}" filter="url(#pp)"/><rect width="${W}" height="${H}" fill="url(#vg)"/>
<rect x="10" y="10" width="${W-20}" height="${H-20}" fill="none" stroke="${ink}" stroke-width="2"/><rect x="16" y="16" width="${W-32}" height="${H-32}" fill="none" stroke="${ink}" stroke-opacity=".6" stroke-dasharray="1 4"/>
<g style="color:${ink}" fill="none" stroke="currentColor">${corner}</g>${compass}</g>`;
s+=IMG?'':SUB.map(l=>`<text x="${X(l[1])}" y="${l[2]}" text-anchor="middle" font-size="9.5" font-style="italic" fill="#3a2412" stroke="#ecc27a" stroke-width="2.5" paint-order="stroke" font-family="Nunito Sans,Georgia,serif" style="pointer-events:none">${l[0]}</text>`).join('');
s+=REG.map(r=>`<g class="reg ${(S.calOn?S.calSel===r.id:S.sel===r.id)?'sel':''}" data-reg="${r.id}" style="opacity:${S.fog&&!S.regs[r.id]?.4:1}"><circle class="hit" cx="${X(r.x)}" cy="${r.y}" r="30" fill="rgba(232,137,74,0)"/><path d="M${X(r.x)} ${r.y-9}L${X(r.x)+9} ${r.y}L${X(r.x)} ${r.y+9}L${X(r.x)-9} ${r.y}Z" fill="${MF}" stroke="${MS}" stroke-width="1.5"/><circle cx="${X(r.x)}" cy="${r.y}" r="2.6" fill="${MS}"/><text x="${X(r.x)}" y="${r.y+24}" text-anchor="middle" font-size="12" font-weight="700" fill="${LF}" stroke="${LH}" stroke-width="3.5" paint-order="stroke" font-family="Cinzel,Georgia,serif" style="pointer-events:none">${r.n}</text></g>`).join('');
s+=BG.map((b,i)=>{if(S.bugs[b[0]+'m']&&S.bugs[b[0]+'w']||S.sel&&S.sel!==b[1]||S.fog&&!S.regs[b[1]])return'';const r=g(b[1]),k=BG.filter((q,j)=>j<i&&q[1]===b[1]).length;return `<text class="bugm" style="animation-delay:${i*.25}s;pointer-events:none" x="${X(r.x)+(k?16:-16)}" y="${r.y-14}" text-anchor="middle" font-size="15" fill="#ffd45c" stroke="${ink}" stroke-width="3" paint-order="stroke">◆</text>`}).join('');
s+=S.pins.filter(p=>(!S.sel||p.reg===S.sel)&&S.flt[p.t]!==false&&!(S.fog&&!S.regs[p.reg])).map(p=>{const t=TYPES[p.t],px=p.px==null?p.x:p.px*W,py=p.py==null?p.y:p.py*H;return `<g class="pin" data-pin="${p.id}" ${p.done?'opacity=".45"':''}><circle cx="${X(px)}" cy="${py}" r="10" fill="#2a1b3a" stroke="${t[2]}" stroke-width="1.8"/><text x="${X(px)}" y="${py+5}" text-anchor="middle" font-size="13" fill="${t[2]}">${p.done?'✓':t[1]}</text></g>`}).join('');
return s+'</svg>'}
[...new Set(Object.values(AREAS))].forEach(A=>{const zz=Object.fromEntries(A.Z.map(z=>[z[0],z])),cn={},all=A.I;A.I=all.map(i=>{const z=zz[i[2]],n=all.filter(q=>q[2]===i[2]).length,k=cn[i[2]]=(cn[i[2]]||0)+1,a=k/n*6.283+.6,r=n>1?.55:0;return [i[0],i[1],i[2],z[2]+Math.cos(a)*z[4]*r,z[3]+Math.sin(a)*z[5]*r+(n>1?0:5),i[3],i[4],i[5]]})});
const reqs=h=>{const o=[],t=(r,l)=>{if(r.test(h))o.push(l)},dd=/Doppel-Enterhaken/.test(h);if(dd)o.push('Doppel-Enterhaken');else t(/Enterhaken|Greifpunkt/,'Enterhaken');t(/Windbumerang/,'Windbumerang');t(/Bombenpfeil/,'Bombenpfeile');t(/\bBomben?\b/,'Bomben');t(/Eisenstiefel/,'Eisenstiefel');t(/Spinner/,'Spinner');t(/Ball und Kette|Kugel mit Kette/,'Kugel mit Kette');t(/Dominion/,'Dominion-Stab');t(/Heldenbogen/,'Heldenbogen');t(/Laterne/,'Laterne');t(/Wolf/,'Wolfsform');t(/[Nn]achts/,'Nacht');t(/Rubin/,'Rubine');return o};
const done=i=>i[7]?!!(S.bugs[i[7]+'m']&&S.bugs[i[7]+'w']):!!S.items[i[0]];
const GEAR=['Heldenbogen','Windbumerang','Bomben','Bombenpfeile','Enterhaken','Doppel-Enterhaken','Eisenstiefel','Spinner','Kugel mit Kette','Dominion-Stab','Laterne','Wolfsform'];
const gate=r=>GEAR.includes(r),okI=i=>reqs(i[6]).filter(gate).every(r=>S.inv[r]);
function equip(){const nx=[];Object.entries(AREAS).filter(([id])=>id!=='schloss').forEach(([id,A])=>A.I.forEach(i=>{if(!done(i)&&okI(i))nx.push([id,A,i])}));
return `<section class="panel">${FR}<h2>Ausrüstung &amp; nächste Ziele</h2><p class="sub">Tippe an, was du schon besitzt. Die App zeigt dir, was du damit jetzt erreichen kannst.</p><div class="chips">${GEAR.map(g=>`<button class="chip" aria-pressed="${!!S.inv[g]}" data-gear="${g}">${g}</button>`).join('')}</div><h3>Jetzt möglich (${nx.length})</h3>${nx.slice(0,6).map(([id,A,i])=>`<button class="goto" data-goto="${id}|${i[0]}"><b>${i[5]}</b><small>${A.n} · ${TYPES[i[1]][0]}</small></button>`).join('')||'<p class="empty">Alles Erreichbare ist gefunden.</p>'}</section>`}
const tg=id=>{const i=AREAS[S.area].I.find(q=>q[0]===id);if(!i)return;if(i[7]){const v=!done(i);S.bugs[i[7]+'m']=v;S.bugs[i[7]+'w']=v}else S.items[id]=!S.items[id]};
function areaView(){
const A=AREAS[S.area],vb=A.vb,cx=vb[0]+vb[2]/2,X2=x=>S.mirror&&!A.img?2*cx-x:x,Z=A.Z,zz=Object.fromEntries(Z.map(z=>[z[0],z]));
const ex=Z.filter(z=>S.zv[z[0]]).length,expct=Math.round(ex/Z.length*100),tot=A.I.length,dd=A.I.filter(done).length,pc=Math.round(dd/tot*100);
const vis=i=>S.flt[i[1]]!==false&&!(S.fog&&!S.zv[i[2]])&&(!S.rdy||okI(i)),sel=A.I.find(i=>i[0]===S.item);
const ring=`<svg viewBox="0 0 36 36" width="46" height="46"><circle cx="18" cy="18" r="15" fill="rgba(2,12,12,.85)" stroke="rgba(127,214,201,.25)" stroke-width="3"/><circle cx="18" cy="18" r="15" fill="none" stroke="#7fd6c9" stroke-width="3" stroke-dasharray="${pc*.9425} 94.25" transform="rotate(-90 18 18)"/><text x="18" y="21.5" text-anchor="middle" font-size="9" fill="#d8f5f2" font-family="Cinzel,sans-serif">${pc}%</text></svg>`;
const chips=Object.entries(TYPES).filter(([k])=>A.I.some(i=>i[1]===k)).map(([k,t])=>{const a=A.I.filter(i=>i[1]===k);return `<button class="chip" aria-pressed="${S.flt[k]!==false}" data-ft="${k}">${t[1]} ${a.filter(done).length}/${a.length}</button>`}).join('')+`<button class="chip" aria-pressed="${!!S.rdy}" data-rdy="1">Erreichbar</button>`;
const IM=!!A.img,u=vb[2]/300,lk=i=>!okI(i)&&!done(i);
const MK={herz:c=>`<path d="M0 6C-13-3-9-13 0-6C9-13 13-3 0 6Z" fill="${c}" stroke="#fff3d6" stroke-width="1.4"/>`,
poe:c=>`<path d="M0-11C8-3 8 4 0 8C-8 4-8-3 0-11Z" fill="${c}" stroke="#fff3d6" stroke-width="1.4"/><circle cy="1" r="2.6" fill="#fff"/>`,
kaefer:c=>`<ellipse rx="5.5" ry="7" cy="1.5" fill="${c}" stroke="#3a2412" stroke-width="1.2"/><path d="M0-5.5V9M-5 1.5H5" stroke="#3a2412" stroke-width="1" fill="none"/><circle cy="-7" r="2.8" fill="#3a2412"/><path d="M-2-9L-5-12M2-9L5-12" stroke="#3a2412" stroke-width="1.2" fill="none"/>`,
truhe:c=>`<rect x="-9" y="-4" width="18" height="12" rx="2" fill="#b86a2e" stroke="#3a2412" stroke-width="1.2"/><path d="M-9-4Q0-14 9-4Z" fill="#d98b45" stroke="#3a2412" stroke-width="1.2"/><rect x="-2" y="-2" width="4" height="5" rx="1" fill="#f2c14e"/>`};
let g=`<svg class="map" viewBox="${vb.join(' ')}" id="asvg" role="img" aria-label="Plan ${A.n}"><defs><filter id="fg"><feGaussianBlur stdDeviation="${12*u}"/></filter></defs>`;
if(IM)g+=`<image href="${A.img}" x="0" y="0" width="1000" height="${A.ih}" preserveAspectRatio="none"/>`;
else g+=(A.C||[]).map(c=>`<path d="M${X2(zz[c[0]][2])} ${zz[c[0]][3]}L${X2(zz[c[1]][2])} ${zz[c[1]][3]}" stroke="#6b4a26" stroke-opacity=".6" stroke-width="8" stroke-linecap="round"/><path d="M${X2(zz[c[0]][2])} ${zz[c[0]][3]}L${X2(zz[c[1]][2])} ${zz[c[1]][3]}" stroke="#ecd6a4" stroke-width="5" stroke-linecap="round"/>`).join('');
g+=Z.map(z=>{const on=S.zv[z[0]],zx=X2(z[2]),e=`cx="${zx}" cy="${z[3]}" rx="${z[4]}" ry="${z[5]}"`;
if(IM)return `<g class="zn" data-zn="${z[0]}">${S.fog&&!on?`<ellipse ${e} fill="rgba(11,21,23,.8)" filter="url(#fg)"/>`:''}<ellipse ${e} fill="rgba(255,255,255,0)" stroke="rgba(255,246,216,${on?.6:.3})" stroke-width="${1.6*u}" ${on?'':`stroke-dasharray="${5*u} ${4*u}"`}/></g>`;
return `<g class="zn" data-zn="${z[0]}"><ellipse ${e} fill="${on?'rgba(200,128,60,.55)':'rgba(255,255,255,.18)'}" stroke="${on?'#5a3a1c':'#9a8460'}" stroke-width="1.8" ${on?'':'stroke-dasharray="4 3"'}/><text x="${zx}" y="${z[3]-z[5]+10}" text-anchor="middle" font-size="7.5" fill="${on?'#3b2412':'#8b7350'}" style="pointer-events:none" font-family="Nunito Sans,sans-serif" font-weight="600">${z[1]}</text></g>`}).join('');
g+=(A.L||[]).map(l=>`<text x="${l[1]}" y="${l[2]}" text-anchor="middle" font-size="22" font-weight="700" fill="#2b1d12" stroke="#f1e2bb" stroke-width="5" paint-order="stroke" font-family="Nunito Sans,sans-serif" style="pointer-events:none">${l[0]}</text>`).join('');
g+=A.E.map(e=>{const w=(e[0].length*5.6+18)*u,x=X2(e[1]),y=e[2];return `<g ${e[3]?`data-go="${e[3]}" class="exit"`:''}><rect x="${x-w/2}" y="${y-8.5*u}" width="${w}" height="${17*u}" rx="${8.5*u}" fill="rgba(24,16,10,.84)" stroke="#f0b35a" stroke-width="${u}"/><text x="${x}" y="${y+3.8*u}" text-anchor="middle" font-size="${10*u}" fill="#ffe9c0" font-family="Nunito Sans,sans-serif" font-weight="700" style="pointer-events:none">➤ ${e[0]}</text></g>`}).join('');
g+=A.I.filter(vis).map((i,k)=>{const t=TYPES[i[1]],d=done(i),lkd=lk(i),on=sel&&sel[0]===i[0];
return `<g class="itm" data-it="${i[0]}" transform="translate(${X2(i[3])} ${i[4]}) scale(${u*1.15})"><g class="${ENTER?'popin':''}" style="animation-delay:${k*28}ms" opacity="${d?.5:lkd?.62:1}">${on?'<circle r="16" class="selring" fill="none" stroke="#fff6d8" stroke-width="1.6"/>':''}<circle r="12.5" fill="rgba(20,12,6,.66)" stroke="${on?'#fff6d8':'rgba(255,246,216,.55)'}" stroke-width="${on?2.2:1}" ${lkd?'stroke-dasharray="3 2.5"':''}/>${(MK[i[1]]||MK.herz)(t[2])}${d?'<circle cx="8.5" cy="-8.5" r="5.2" fill="#5fbf7a" stroke="#0b1517" stroke-width="1"/><path d="M6-8.4 8-6.4 11.2-10.6" stroke="#fff" fill="none" stroke-width="1.5"/>':''}</g></g>`}).join('');
g+='</svg>';
const grp=Object.entries(TYPES).filter(([k])=>A.I.some(i=>i[1]===k)).map(([k,t])=>{const a=A.I.filter(i=>i[1]===k);return `<h3>${t[1]} ${t[0]} · ${a.filter(done).length}/${a.length}</h3><div class="bugs">${a.map(i=>`<div class="arow2"><input type="checkbox" data-itc="${i[0]}" ${done(i)?'checked':''} aria-label="${i[5]}"><button class="lnk" data-it="${i[0]}">${i[5]}</button></div>`).join('')}</div>`}).join('');
const zl=Z.map(z=>`<div class="arow2"><input type="checkbox" data-zvc="${z[0]}" ${S.zv[z[0]]?'checked':''} aria-label="${z[1]}"><span>${z[1]}</span></div>`).join('');
return `<div class="mapfull fitw"><div class="vp" id="vp"><div id="pz">${g}</div></div>
<div class="hud"><button class="btn" id="aback" aria-label="Zurück" style="background:rgba(2,12,12,.85)">←</button><div style="flex:1;min-width:0"><div class="atitle">${A.n}</div><div class="chips" style="display:flex;gap:6px;overflow-x:auto;flex-wrap:nowrap">${chips}</div></div>${ring}</div>
<div class="vb"><button class="btn" id="zin" aria-label="Vergrößern">+</button><button class="btn" id="zout" aria-label="Verkleinern">−</button></div>
${sel?`<div class="card"><div class="row" style="align-items:center;flex-wrap:nowrap"><span class="ico" style="border-color:${TYPES[sel[1]][2]};color:${TYPES[sel[1]][2]}">${TYPES[sel[1]][1]}</span><div style="flex:1;min-width:0"><b>${sel[5]}</b><small>${done(sel)?'Entdeckt':'Offen'} · ${TYPES[sel[1]][0]}</small></div><button class="btn" id="icl" style="flex:none" aria-label="Schließen">×</button></div><div class="req"><div class="rq">Benötigt</div>${reqs(sel[6]).map(r=>`<span class="rc" style="${gate(r)&&!S.inv[r]?'opacity:.5':''}">${gate(r)?(S.inv[r]?'✓':'✗'):'◆'} ${r}</span>`).join('')||'<span class="rc">Keine besonderen Gegenstände</span>'}</div><p>${sel[6]}</p><button class="btn pri" id="idone">${done(sel)?'Als offen markieren':'Gefunden'}</button></div>`:''}
<button class="pill" id="sheetbtn">${S.sheet?'Schließen':`Erforschter Anteil ${expct}% · Gefunden ${dd}/${tot}`}</button>
<div class="sheet ${S.sheet?'open':''}"><button class="btn" id="sheetbtn" style="float:right">Schließen</button><h3 style="margin-top:2px">Teilgebiete (erforscht)</h3><div class="bugs">${zl}</div>${grp}<p class="sub" style="font-size:14px">Fundorte nach Spielguides, Richtungen meist für die Wii-Version. Die Positionen im Plan sind schematisch. Tippe ein Teilgebiet im Plan an, um es als erforscht zu markieren.</p></div></div>`}
function karte(){
if(S.area&&AREAS[S.area])return areaView();
const o=Object.values,tot=S.heart+S.poe+o(S.bugs).filter(Boolean).length+o(S.skills).filter(Boolean).length,pc=Math.round(tot/136*100),IM=imgOn();
const ring=`<svg viewBox="0 0 36 36" width="46" height="46" aria-label="Gesamtfortschritt ${pc}%"><circle cx="18" cy="18" r="15" fill="rgba(2,12,12,.85)" stroke="rgba(127,214,201,.25)" stroke-width="3"/><circle cx="18" cy="18" r="15" fill="none" stroke="#7fd6c9" stroke-width="3" stroke-dasharray="${pc*.9425} 94.25" transform="rotate(-90 18 18)"/><text x="18" y="21.5" text-anchor="middle" font-size="9" fill="#d8f5f2" font-family="Cinzel,sans-serif">${pc}%</text></svg>`;
const chips=Object.entries(TYPES).map(([k,t])=>`<button class="chip" aria-pressed="${S.flt[k]!==false}" data-ft="${k}">${t[1]} ${t[0]}</button>`).join('');
const rows=REG.map(r=>{const A=AREAS[r.id],ps=S.pins.filter(q=>q.reg===r.id&&q.t!=='notiz'),v=S.regs[r.id]?1:0;let t,d;if(A){t=A.I.length;d=A.I.filter(done).length}else{t=ps.length;d=ps.filter(q=>q.done).length}const pct=t?Math.round(d/t*100):v*100;return `<div class="arow" style="background:linear-gradient(90deg,rgba(127,214,201,.2) ${pct}%,transparent ${pct}%)"><input type="checkbox" data-r="${r.id}" ${v?'checked':''} aria-label="${r.n} besucht"><button class="lnk" data-sel="${r.id}">${r.n}</button><b class="pc">${pct}%</b></div>`}).join('');
const cal=IM?`<div class="row" style="margin-top:8px"><button class="btn ${S.calOn?'pri':''}" id="calbtn">${S.calOn?'Fertig':'Marker einrichten'}</button>${S.calOn?`<select id="calsel" style="margin:0" aria-label="Gebiet">${REG.map(r=>`<option value="${r.id}" ${S.calSel===r.id?'selected':''}>${r.n}</option>`).join('')}</select><button class="btn" id="calrst">Zurücksetzen</button>`:''}</div>${S.calOn?'<p class="sub" style="font-size:15px">Gebiet wählen, dann auf die richtige Stelle der Karte tippen.</p>':''}`:'';
const tg=(id,on,l)=>`<label class="tog" style="flex:none"><input type="checkbox" id="${id}" ${on?'checked':''}> ${l}</label>`;
return `<div class="mapfull"><div class="vp" id="vp"><div id="pz" style="transform:translate(${V.x}px,${V.y}px) scale(${V.k})">${mapSvg()}</div></div>
<div class="hud"><div class="chips">${chips}</div></div>
<div class="vb"><button class="btn" id="zin" aria-label="Vergrößern">+</button><button class="btn" id="zout" aria-label="Verkleinern">−</button><button class="btn ${S.addMode?'pri':''}" id="addbtn">${S.addMode?'Tippe auf Karte':'＋ Pin'}</button></div>
<button class="pill" id="sheetbtn">Abgeschlossen (gesamt) ${pc}%</button>
<div class="sheet ${S.sheet?'open':''}"><div class="shh"><span>Abgeschlossen (gesamt) ${pc}%</span><button class="btn" id="sheetbtn" aria-label="Schließen" style="padding:3px 12px">×</button></div><p class="sub" style="font-size:14px;margin:0 0 8px">Häkchen = Gebiet besucht. Ein Tipp auf den Namen öffnet das Gebiet.</p><div class="bugs">${rows}</div>${S.sel?'<button class="btn" id="clr" style="margin-top:8px">Filter aufheben</button>':''}
<h3>Ansicht</h3><div class="row bugs">${tg('fog',S.fog,'Nebel: unbesuchte Gebiete verbergen')}${IM?'':tg('mir',S.mirror,'Wii-Spiegelung')}${tg('uimg',IM,'Bildkarte')}${IM?tg('tint',S.tint===true,'Sheikah-Farben'):''}</div>
<div class="row" style="margin-top:8px"><label class="btn" style="flex:none">Eigenes Kartenbild<input type="file" id="mimg" accept="image/*" hidden></label>${S.img?'<button class="btn" id="rimg">Entfernen</button>':''}</div>${cal}</div></div>`}
const V={x:0,y:0,k:1,p:new Map(),d0:0,moved:false,init:false};
const apply=()=>{const z=$('#pz');if(z)z.style.transform=`translate(${V.x}px,${V.y}px) scale(${V.k})`};
function zoomAt(cx,cy,f){const vp=$('#vp');if(!vp)return;const r=vp.getBoundingClientRect(),k=Math.max(1,Math.min(5,V.k*f)),g=k/V.k,px=cx-r.left,py=cy-r.top;V.x=px-(px-V.x)*g;V.y=py-(py-V.y)*g;V.k=k;apply()}
document.addEventListener('pointerdown',e=>{V.moved=false;if(!e.target.closest('#vp'))return;V.p.set(e.pointerId,[e.clientX,e.clientY]);if(V.p.size===2){const a=[...V.p.values()];V.d0=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1])}});
document.addEventListener('pointermove',e=>{const o=V.p.get(e.pointerId);if(!o)return;if(V.p.size===1){const dx=e.clientX-o[0],dy=e.clientY-o[1];if(V.moved||Math.hypot(dx,dy)>5){V.moved=true;V.x+=dx;V.y+=dy;V.p.set(e.pointerId,[e.clientX,e.clientY]);apply()}}else if(V.p.size===2){V.p.set(e.pointerId,[e.clientX,e.clientY]);const a=[...V.p.values()],d=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]);if(V.d0)zoomAt((a[0][0]+a[1][0])/2,(a[0][1]+a[1][1])/2,d/V.d0);V.d0=d;V.moved=true}});
['pointerup','pointercancel'].forEach(n=>document.addEventListener(n,e=>{V.p.delete(e.pointerId)}));
document.addEventListener('wheel',e=>{if(e.target.closest('#vp')){e.preventDefault();zoomAt(e.clientX,e.clientY,e.deltaY<0?1.15:.87)}},{passive:false});
const fort=()=>fort0()+equip()+`<section class="panel">${FR}<h2>Sicherung</h2><p class="sub">Deine Daten liegen nur auf diesem Gerät. Speichere sie gelegentlich als Datei.</p><div class="row"><button class="btn pri" id="exp">Daten exportieren</button><label class="btn" style="flex:none">Importieren<input type="file" id="imp" accept=".json" hidden></label></div></section>`;
let PK='',ENTER=false;function render(){ENTER=(S.tab+'|'+(S.area||''))!==PK&&!!S.area;nav();document.body.classList.toggle('mapmode',S.tab==='karte');$('#view').innerHTML={fort,notiz,karte}[S.tab]();if(S.tab==='karte'&&!V.init){const vp=$('#vp'),sv=vp&&vp.querySelector('svg');if(sv){if(S.area){V.x=0;V.y=Math.max(0,(vp.clientHeight-sv.getBoundingClientRect().height)/2)}else{V.y=0;V.x=(vp.clientWidth-sv.getBoundingClientRect().width)/2}V.init=true;apply()}}{const v=$('#view'),k=S.tab+'|'+(S.area||'');if(k!==PK){v.classList.remove('enter');void v.offsetWidth;if(S.area){if(v.firstElementChild)v.firstElementChild.classList.add('zin')}else v.classList.add('enter');PK=k}}save()}
function nearest(x,y){return REG.reduce((a,r)=>Math.hypot(r.x-x,r.y-y)<Math.hypot(a.x-x,a.y-y)?r:a).id}
function pinDlg(x,y,p){const d=$('#dlg');
$('#dform').innerHTML=`<h2>${p?'Pin':'Neuer Pin'}</h2><select id="pt">${Object.entries(TYPES).map(([k,t])=>`<option value="${k}" ${p&&p.t===k?'selected':''}>${t[1]} ${t[0]}</option>`).join('')}</select><input type="text" id="pl" placeholder="Beschriftung" value="${p?esc(p.l):''}"><label class="tog bugs"><input type="checkbox" id="pd" ${p&&p.done?'checked':''}> Gefunden</label><div class="row"><button class="btn pri" value="ok" id="pok">Speichern</button>${p?'<button class="btn" value="del" id="pdel">Entfernen</button>':''}<button class="btn" value="x">Abbrechen</button></div>`;
d.showModal();
$('#pok').onclick=()=>{const t=$('#pt').value,l=$('#pl').value;const dn=$('#pd').checked;S.addMode=false;if(p){p.t=t;p.l=l;p.done=dn}else S.pins.push({id:Date.now(),px:x/W,py:y/H,done:dn,t,l,reg:nearest(x,y)});render()};
if(p)$('#pdel').onclick=()=>{S.pins=S.pins.filter(q=>q!==p);render()};}
document.addEventListener('click',e=>{const t=e.target;
if(V.moved){V.moved=false;return}
const go=t.closest('[data-go]');if(go){S.area=go.dataset.go;S.item=null;S.sheet=false;V.init=false;V.k=1;return render()}
const gr=t.closest('[data-gear]');if(gr){S.inv[gr.dataset.gear]=!S.inv[gr.dataset.gear];return render()}
const gt=t.closest('[data-goto]');if(gt){const q=gt.dataset.goto.split('|');S.area=q[0];S.item=q[1];S.tab='karte';S.sheet=false;V.init=false;V.k=1;scrollTo(0,0);return render()}
if(t.closest('[data-rdy]')){S.rdy=!S.rdy;return render()}
if(t.closest('#aback')){S.area=null;S.item=null;S.sheet=false;V.init=false;V.k=1;V.x=0;V.y=0;return render()}
const it=t.closest('[data-it]');if(it){S.item=it.dataset.it;S.sheet=false;return render()}
const zn=t.closest('[data-zn]');if(zn){S.zv[zn.dataset.zn]=!S.zv[zn.dataset.zn];return render()}
if(t.closest('#idone')){tg(S.item);return render()}
if(t.closest('#icl')){S.item=null;return render()}
if(t.closest('#sheetbtn')){S.sheet=!S.sheet;return render()}
if(t.closest('#addbtn')){S.addMode=!S.addMode;return render()}
if(t.closest('#zin')||t.closest('#zout')){const r=$('#vp').getBoundingClientRect();zoomAt(r.left+r.width/2,r.top+r.height/2,t.closest('#zin')?1.4:.7);return}
const ft=t.closest('[data-ft]');if(ft){S.flt[ft.dataset.ft]=S.flt[ft.dataset.ft]===false;return render()}
const sl=t.closest('[data-sel]');if(sl&&AREAS[sl.dataset.sel]){S.area=sl.dataset.sel;S.item=null;S.sheet=false;V.init=false;V.k=1;return render()}
if(sl){S.sel=S.sel===sl.dataset.sel?null:sl.dataset.sel;S.sheet=false;return render()}
if(S.calOn&&imgOn()){const sv=t.closest('#msvg');if(sv){const r=sv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W,y=(e.clientY-r.top)/r.height*H;S.regPos[S.calSel]=[(M?W-x:x)/W,y/H];const i=REG.findIndex(q=>q.id===S.calSel);S.calSel=REG[(i+1)%REG.length].id;return render()}}
if(t.id==='calbtn'){S.calOn=!S.calOn;if(!S.calSel)S.calSel=REG[0].id;return render()}
if(t.id==='calrst'){S.regPos={};return render()}
const bm=t.closest('[data-bm]');if(bm){S.sel=bm.dataset.bm;S.tab='karte';scrollTo(0,0);return render()}
if(t.id==='exp'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download='twilight-notizbuch.json';a.click();return}
const d=t.closest('[data-d]');if(d){const[k,v]=d.dataset.d.split(':'),m={heart:45,poe:60}[k];S[k]=Math.max(0,Math.min(m,S[k]+ +v));return render()}
if(t.dataset.f){S.filter=t.dataset.f;return render()}
if(t.dataset.dn){S.notes=S.notes.filter(n=>n.id!=t.dataset.dn);return render()}
if(t.id==='ns'){const x=$('#nx').value.trim(),ti=$('#nt').value.trim();if(!x&&!ti)return;S.notes.unshift({id:Date.now(),title:ti,text:x,reg:$('#nr').value,d:new Date().toLocaleDateString('de-DE')});return render()}
if(t.id==='rimg'){S.img=null;S.useImg=true;S.regPos={};return render()}
if(t.id==='clr'){S.sel=null;return render()}
const pin=t.closest('.pin');if(pin){const p=S.pins.find(q=>q.id==pin.dataset.pin);return pinDlg(0,0,p)}
const rg=t.closest('.reg');if(rg&&AREAS[rg.dataset.reg]){S.area=rg.dataset.reg;S.item=null;S.sheet=false;V.init=false;V.k=1;return render()}
if(rg){S.sel=S.sel===rg.dataset.reg?null:rg.dataset.reg;return render()}
const sv=t.closest('#msvg');if(sv&&S.addMode){const r=sv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W,y=(e.clientY-r.top)/r.height*H;pinDlg(M?W-x:x,y)}});
document.addEventListener('change',e=>{const t=e.target,D=t.dataset;
if(t.id==='mimg'){const f=t.files[0];if(!f)return;const u=URL.createObjectURL(f),im=new Image();im.onload=()=>{const k=Math.min(1,1100/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);S.img=c.toDataURL('image/jpeg',.88);S.imgR=c.height/c.width;S.regPos={};S.useImg=true;URL.revokeObjectURL(u);render()};im.onerror=()=>alert('Bild konnte nicht gelesen werden.');im.src=u;return}
if(t.id==='imp'){const f=t.files[0];if(!f)return;f.text().then(x=>{try{Object.assign(S,JSON.parse(x),{tab:'fort'});render()}catch(er){alert('Datei konnte nicht gelesen werden.')}});return}
if(D.b){S.bugs[D.b]=t.checked}else if(D.s){S.skills[D.s]=t.checked}else if(D.r){S.regs[D.r]=t.checked}else if(t.id==='mir'){S.mirror=t.checked}else if(t.id==='uimg'){S.useImg=t.checked;V.init=false}else if(t.id==='fog'){S.fog=t.checked}else if(D.itc){tg(D.itc)}else if(D.zvc){S.zv[D.zvc]=t.checked}else if(t.id==='tint'){S.tint=t.checked}else if(t.id==='calsel'){S.calSel=t.value}else return;render()});
render();if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
