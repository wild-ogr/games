(function(){'use strict';
var W=window,D=document;if(!W.UNIQ)return;var Q=UNIQ,ok=Q.ok,IDX=25;
var SP={
l:'<path d="M8 20h44v8H8zM8 31h44v8H8z" fill="#c98a4b"/><path d="M12 39v10M48 39v10" stroke="#5d4a3a" stroke-width="5"/>',
g:'<path d="M14 26h32v28H14z" fill="#5b9bd5"/><path d="M9 27L30 8l21 19z" fill="#c0503a"/><circle cx="23" cy="37" r="5" fill="#2b3d50"/><circle cx="37" cy="37" r="5" fill="#2b3d50"/><path d="M14 46h32" stroke="#fff" stroke-width="3"/><path d="M40 12q8-8 12 0q-4 5-10 3z" fill="#fff"/>',
t:'<path d="M27 38h6v16h-6z" fill="#7a5236"/><circle cx="30" cy="24" r="18" fill="#3f9b46"/><circle cx="20" cy="30" r="10" fill="#57b85a"/><circle cx="40" cy="30" r="11" fill="#2e7d32"/>',
b:'<path d="M6 10v42M54 10v42" stroke="#7a5236" stroke-width="4"/><path d="M6 14q24 7 48 0" stroke="#444" stroke-width="2" fill="none"/><path d="M11 17h13v22H11z" fill="#fff"/><path d="M27 18h10v14H27z" fill="#e5484d"/><path d="M40 17h10v20H40z" fill="#6aa9e0"/>',
p:'<rect x="6" y="14" width="48" height="38" rx="4" fill="#d98a2b"/><rect x="12" y="20" width="36" height="26" fill="#ffe9a8"/><path d="M20 40l3-14h8l3 14z" fill="#e5484d"/><path d="M37 38q5-9 9 0z" fill="#e8c65a"/>',
k:'<path d="M12 54L20 10M48 54L40 10M18 12h24" stroke="#3f86ff" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M25 13v26M35 13v26" stroke="#444" stroke-width="2"/><rect x="20" y="38" width="20" height="6" rx="2" fill="#e5484d"/>',
d:'<rect x="8" y="18" width="44" height="26" rx="4" fill="#a8703f"/><path d="M14 44v10M46 44v10" stroke="#6d4a30" stroke-width="5"/><path d="M13 24h15v8H13zM30 30h15v8H30z" fill="#fff" stroke="#333" stroke-width="1.500"/><path d="M20.500 24v8M37.500 30v8" stroke="#333"/>',
r:'<path d="M7 20h46v34H7z" fill="#8b97a1"/><path d="M4 21L30 8l26 13z" fill="#5f6d79"/><path d="M14 28h32v26H14z" fill="#3f9b57"/><path d="M14 36h32M14 44h32" stroke="#2f7a43" stroke-width="2"/>',
v:'<circle cx="16" cy="40" r="11" fill="none" stroke="#333" stroke-width="4"/><circle cx="44" cy="40" r="11" fill="none" stroke="#333" stroke-width="4"/><path d="M16 40l9-18h14l5 18M25 22l5 18H16M30 40l9-18M36 16h8" stroke="#e5484d" stroke-width="4" fill="none" stroke-linejoin="round"/><path d="M20 19h9" stroke="#333" stroke-width="4"/>',
h:'<path d="M8 50V16h44v34" stroke="#e5484d" stroke-width="5" fill="none"/><path d="M12 24h36M12 32h36M12 40h36M20 19v30M30 19v30M40 19v30" stroke="#fff" stroke-width="2"/><path d="M8 50h44" stroke="#3f86ff" stroke-width="4"/>',
q:'<rect x="10" y="14" width="40" height="28" rx="13" fill="#f2b632"/><text x="30" y="34" text-anchor="middle" font-family="Arial" font-weight="900" font-size="14" fill="#a3261d">КВАС</text><circle cx="20" cy="47" r="7" fill="#333"/><circle cx="40" cy="47" r="7" fill="#333"/>',
x:'<rect x="8" y="16" width="44" height="32" rx="5" fill="#8a5a3a"/><rect x="13" y="21" width="27" height="22" rx="5" fill="#8fd0ee"/><circle cx="46" cy="26" r="2.500" fill="#ffd23f"/><circle cx="46" cy="34" r="2.500" fill="#fff"/><path d="M30 16L20 4M30 16L42 5" stroke="#444" stroke-width="2.500"/>',
z:'<circle cx="30" cy="44" r="13" fill="#333"/><circle cx="30" cy="44" r="5" fill="#cfd8dc"/><circle cx="30" cy="25" r="13" fill="#444"/><circle cx="30" cy="25" r="5" fill="#cfd8dc"/><path d="M46 10l6 6-10 12-5-5z" fill="#e5484d"/>',
c:'<rect x="8" y="26" width="44" height="22" rx="3" fill="#fff"/><path d="M8 26h44v6H8z" fill="#ff8fb0"/><rect x="16" y="14" width="11" height="13" rx="2" fill="#b3262b"/><rect x="33" y="14" width="11" height="13" rx="2" fill="#e8912a"/><path d="M15 12h13v4H15zM32 12h13v4H32z" fill="#f4f1ea"/>',
m:'<path d="M16 22q-8 14-4 30h36q4-16-4-30z" fill="#b89062"/><path d="M16 22q14-7 28 0" stroke="#7a5a38" stroke-width="4" fill="none"/><ellipse cx="22" cy="17" rx="7" ry="5" fill="#d9b06a"/><ellipse cx="33" cy="14" rx="7" ry="5" fill="#c99b52"/><ellipse cx="41" cy="18" rx="6" ry="4.500" fill="#d9b06a"/>',
s:'<path d="M6 52V24h10v7h8v-7h12v7h8v-7h10v28z" fill="#eaf4fc" stroke="#9cc0dc" stroke-width="2.500"/><path d="M6 41h48M22 31v10M38 31v10M30 41v11" stroke="#b7d3e8" stroke-width="2"/>',
n:'<circle cx="30" cy="44" r="13" fill="#fff" stroke="#a9c6dc" stroke-width="2"/><circle cx="30" cy="25" r="10" fill="#fff" stroke="#a9c6dc" stroke-width="2"/><path d="M21 17l3-9h12l3 9z" fill="#e5484d"/><circle cx="26" cy="24" r="1.800" fill="#333"/><circle cx="34" cy="24" r="1.800" fill="#333"/><path d="M30 26l9 3-9 1z" fill="#f08a24"/>',
e:'<path d="M27 46h6v9h-6z" fill="#7a5236"/><path d="M30 5l14 17h-7l11 13h-8l10 12H10l10-12h-8l11-13h-7z" fill="#237f48"/><circle cx="25" cy="24" r="3" fill="#ff5a6e"/><circle cx="36" cy="33" r="3" fill="#ffc233"/><circle cx="23" cy="41" r="3" fill="#6ab7ff"/><circle cx="30" cy="6" r="4" fill="#ffd23f"/>',
a:'<rect x="11" y="8" width="38" height="44" rx="2" fill="#a8703f"/><path d="M30 8v44" stroke="#6d4a30" stroke-width="2.500"/><path d="M16 14h9v32h-9zM35 14h9v32h-9z" fill="#c08a55"/><circle cx="27" cy="31" r="2" fill="#ffd23f"/><circle cx="33" cy="31" r="2" fill="#ffd23f"/><path d="M14 52v4M46 52v4" stroke="#6d4a30" stroke-width="5"/>',
w:'<ellipse cx="30" cy="42" rx="25" ry="13" fill="#b9c4cd"/><ellipse cx="30" cy="40" rx="20" ry="9" fill="#5cb3e6"/><path d="M30 40V16M30 18q-12-8-14 12M30 18q12-8 14 12" stroke="#d6f0ff" stroke-width="4" fill="none" stroke-linecap="round"/>',
f:'<g fill="#e5484d"><circle cx="30" cy="16" r="9"/><circle cx="43" cy="26" r="9"/><circle cx="38" cy="41" r="9"/><circle cx="22" cy="41" r="9"/><circle cx="17" cy="26" r="9"/></g><circle cx="30" cy="30" r="8" fill="#ffd23f"/>',
o:'<path d="M30 54V22" stroke="#2e7d32" stroke-width="6"/><path d="M30 44q-20 0-20-17q18 0 20 17zM30 38q20 0 20-17q-18 0-20 17z" fill="#4caf50"/>',
i:'<rect x="24" y="24" width="12" height="28" rx="2" fill="#fff"/><path d="M24 30l12 6M24 39l12 6" stroke="#e5484d" stroke-width="4"/><path d="M30 5q9 10 0 17q-9-7 0-17z" fill="#ffb300"/>'};
SP.u='<rect x="4" y="20" width="52" height="34" rx="5" fill="#f7d9b0"/><path d="M4 26q0-8 8-8h36q8 0 8 8v6q-6 8-13 0q-6 8-13 0q-6 8-13 0q-7 8-13 0z" fill="#ff8fb0"/><path d="M4 44h52" stroke="#c9824b" stroke-width="4"/><circle cx="30" cy="14" r="6" fill="#d9263f"/>';
SP.y='<rect x="6" y="28" width="48" height="24" rx="3" fill="#fff"/><path d="M6 28h48v5H6z" fill="#e5484d"/><path d="M14 28V14h3V7h5v7h3v14z" fill="#3f8a50"/><path d="M34 28h14l-2-9H36z" fill="#6aa9e0"/><circle cx="37" cy="15" r="4.5" fill="#ff8fc0"/><circle cx="45" cy="15" r="4.5" fill="#ffd23f"/><circle cx="41" cy="10" r="4.5" fill="#e5484d"/>';
SP.j='<rect x="10" y="22" width="40" height="32" rx="3" fill="#e5484d"/><path d="M26 22h8v32h-8zM10 34h40v6H10z" fill="#ffd23f"/><path d="M30 22q-18-2-13-12q9-3 13 12q4-15 13-12q5 10-13 12z" fill="#ffd23f"/>';
var IM={};
function img(c){var i=IM[c];if(!i){i=IM[c]=new Image();i.onload=function(){ok(function(){if(G&&G.uq)groundV++;});};i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60" width="180" height="180">'+SP[c]+'</svg>');}return i;}
function sprite(c,x,y,s){return SP[c]?'<svg x="'+x+'" y="'+y+'" width="'+s+'" height="'+s+'" viewBox="0 0 60 60">'+SP[c]+'</svg>':'';}
function dec(a){var rows=a[1].split('/'),lv={w:rows[0].length,h:rows.length,obst:[],vehicles:[]};
rows.forEach(function(r,y){for(var x=0;x<r.length;x++)if(r.charAt(x)!=='.')lv.obst.push([x,y,0,r.charAt(x)]);});
a[2].split(' ').forEach(function(q){var d=+q.charAt(2),c=[[parseInt(q.charAt(0),36),parseInt(q.charAt(1),36)]];c.push([c[0][0]-DIRS[d][0],c[0][1]-DIRS[d][1]]);for(var i=3;i<q.length;i++){var p=c[c.length-1],m=DIRS[+q.charAt(i)];c.push([p[0]+m[0],p[1]+m[1]]);}lv.vehicles.push({cells:c,dir:d});});
lv.depth=depth(lv);lv.free=freeCount(lv);return lv;}
function things(g){var P=LOOK.tod[G.tod]||LOOK.tod.day,all=1,i,o;for(i=0;i<G.obst.length;i++){var m=img(G.obst[i][3]);if(!m.complete||!m.naturalWidth)all=0;}if(!all)return false;
for(i=0;i<G.obst.length;i++){o=G.obst[i];var x=ox+o[0]*cs,y=oy+o[1]*cs;g.fillStyle=P.sh;g.beginPath();g.ellipse(x+cs*.52,y+cs*.84,cs*.42,cs*.13,0,0,7);g.fill();g.drawImage(IM[o[3]],x+cs*.02,y+cs*.0,cs*.96,cs*.96);}return true;}
function hookLook(){var K=LOOK;if(K.__uq)return;var o0=K.obst;K.__uq=1;K.obst=function(g){if(G&&G.uq&&ok(function(){return things(g);},false))return;(o0||drawObstacles)(g);};}
var pend=null,s0=W.startLevel;
function play(o){var lv=dec(o.lv);if(lv.depth<1){Q.ok(function(){STAT.ev('uqbad',{k:o.k,n:o.n});});return false;}
lv.obst.forEach(function(q){img(q[3]);});
var p={w:lv.w,h:lv.h,n:lv.vehicles.length,maxLen:5,obst:lv.obst.length,minDepth:2,freeMax:1,minRay:0,bias:.5,boss:false,police:false,amb:false,easy:false},oG=genLevel,oL=levelParams,oS=STAT.lvl,oT=tipFor;
hideModal();hookLook();levelParams=function(){return p;};genLevel=function(){return lv;};STAT.lvl=function(){return oS.call(STAT,o.n,o.k);};tipFor=function(){return o.tip||'';};pend=o;
var fd=o.snow!==undefined&&W.FEST&&FEST.deco;if(fd)FEST.deco=function(){return o.snow?'fest-snow':'';};
try{s0.call(W,IDX,false,{p:p,seed:7100+o.n*13,mode:'fest'});}finally{genLevel=oG;levelParams=oL;STAT.lvl=oS;tipFor=oT;pend=null;if(fd)FEST.deco=fd;}
if(!G)return false;G.uq=o;D.body.classList.toggle('uqSum',o.snow===false);G.soft=0;hookLook();
if(o.tod&&TOD[o.tod]){G.tod=o.tod;var sg=D.getElementById('scr-game'),bg=lookBg(G.tod);sg.style.background=bg;D.body.style.background=bg;sg.classList.toggle('dark',!!TOD[G.tod].dark);}
groundV++;D.getElementById('gLevel').textContent=o.title;updHud();sideUpd();
if(o.tip){var t=D.getElementById('tip');t.textContent=o.tip;t.style.display='block';var g0=G;setTimeout(function(){if(G===g0&&t.textContent===o.tip)t.style.display='none';},6000);}
return true;}
W.startLevel=function(i,daily){if(!pend&&!daily&&G&&G.uq&&i===G.idx)return play(G.uq);D.body.classList.remove('uqSum');return s0.apply(this,arguments);};
var w0=W.win;W.win=function(){if(!(G&&G.uq))return w0.apply(this,arguments);var g=G,o=g.uq,st=Math.max(1,Math.min(3,g.hearts));g.over=true;YG.stop();ok(function(){SND.win();});
ok(function(){STAT.end('win',{st:st,rv:g.stRv||0,hp:g.helps,cr:g.crashes,mv:g.moves});});o.win(g,st);};
var h0=W.updHud;W.updHud=function(){h0.apply(this,arguments);ok(function(){if(G&&G.uq){var n=0;G.vs.forEach(function(v){if(v.state==='idle'||v.state==='bump')n++;});D.getElementById('gCity').textContent=(G.uq.sub?G.uq.sub+' · ':'')+'🚗 '+n;}});};
var d0=W.sideUpd;W.sideUpd=function(){d0.apply(this,arguments);ok(function(){var e=D.getElementById('gSide');if(e&&G&&G.uq)e.innerHTML='<p class="goal">'+Q.esc(G.uq.title)+'</p><p class="keys">H — подсказка · R — заново<br>колёсико — приблизить · Esc — выход</p>';});};
var l0=W.winLine;W.winLine=function(){return G&&G.uq?G.uq.line||'Двор свободен!':l0.apply(this,arguments);};
UI.on('screen',function(n){if(n!=='game')D.body.classList.remove('uqSum');});
Q.play=play;Q.dec=dec;Q.sprite=sprite;Q.SP=SP;
Q.mini=function(a,o){var lv=dec(a),C=['#d9493f','#3f86ff','#f2b632','#3f9b57','#8b62b5','#f08a24','#5cb3e6'],h='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+lv.w*20+' '+lv.h*20+'" aria-hidden="true"><rect width="100%" height="100%" rx="8" fill="'+(o&&o.dark?'#5b6b8c':'#aebbc8')+'"/>';
if(!(o&&o.empty))lv.vehicles.forEach(function(v,i){h+='<polyline points="'+v.cells.map(function(c){return(c[0]*20+10)+','+(c[1]*20+10);}).join(' ')+'" fill="none" stroke="'+C[i%7]+'" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>';});
lv.obst.forEach(function(q){h+=sprite(q[3],q[0]*20,q[1]*20,20);});return h+'</svg>';};
})();