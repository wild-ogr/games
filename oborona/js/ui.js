'use strict';
/* ================= Меню, окна, интерфейс боя ================= */
let curTab='Map',mapSel=0;
// общие подписи на двух языках (js/lang.js)
const LK=!!(window.LOOK&&LOOK.on);   // look1: вид «Живая сказка» включён
const VOEV=()=>Lg('Воевода Потап','Commander Potap');
const lvLbl=n=>Lg(n+' ур.','lv '+n);
const BREF=()=>Lg('⏩ Ускорение: возвращено ','⏩ Speed-up refunded: ');
function showModal(html,kind){hmk('m:'+(kind||''));if(typeof PAY!=='undefined')PAY.re=null;$('mBody').innerHTML=html;$('mBody').setAttribute('data-w',kind||'');$('mBody').classList.remove('rc','nvI1','nvI2','nvI3','nvI4','nvI5');/* ob2-NOVICE introfit */$('modal').classList.add('on');if(LK)$('toast').classList.remove('on');$('mBody').scrollTop=0;fitModal();}
/* look1: окно ужимается под экран — необязательные блоки помечены data-fit (меньше число — убирается раньше); строка SOC под кнопками в счёт не идёт */
function fitModal(){const m=$('mBody');if(!m||!$('modal').classList.contains('on'))return;const L=Array.from(m.querySelectorAll('[data-fit]'));if(!L.length)return;for(const e of L)e.style.display='';
  const over=()=>{const so=m.querySelector('.soc-o:not(.ntf)');return m.scrollHeight-(so?so.offsetHeight+14:0)-m.clientHeight;}; /* вопрос про напоминания (.ntf) в счёт идёт: он должен быть на экране */
  L.sort((a,b)=>a.getAttribute('data-fit')-b.getAttribute('data-fit'));for(const e of L){if(over()<=1)break;e.style.display='none';}}
function hideModal(){$('modal').classList.remove('on');}
function on(id,fn){const el=$(id);if(el)el.onclick=e=>{SND.click();fn(e);};}
// кнопка «… за рекламу»: STAT — показана (offer, раз за сеанс на место) и место ролика перед showRewarded (place)
function adOn(id,p,fn){const b=$(id);if(b&&/^(x2|away)/.test(p)){b.setAttribute('data-pre',p);if(adPre()){b.style.display='none';adMark();}} // OB:META1 ×2 — только когда ролик подгружен (adMark)
  if(b&&b.style.display!=='none')STAT.offer(p);on(id,e=>{STAT.place(p);fn(e);});}
function ic(key,px){return iconURL(key,px||96);}
function swordImg(){return '<img src="'+ic('swords',48)+'" alt="">';}
function starsTotal(){let n=0;for(const k in S.stars)n+=S.stars[k];return n;}
function starsSpent(){let n=0;for(const t of TW_ORDER)for(const [k,c] of FORGE_ORDER[t])if(fHas(t,k))n+=c;for(const x of FORGE_EXTRA)for(let i=0;i<forgeN(x.k);i++)n+=x.cost[i];return n;}
function starsFree(){return starsTotal()-starsSpent();}
function lvKey(c,l){return c+'-'+l;}
function lvOpen(c,l){return chLvOpen(c,l);}   // OB:CH: по CH_ORDER + «в главе уже есть звёзды — открыта» (js/ch-engine.js)
function chOpen(c){return lvOpen(c,0);}
function chStars(c){let n=0;for(let l=0;l<chLvN(c);l++)n+=S.stars[lvKey(c,l)]||0;return n;}
// красная точка — только там, где правда ждёт дело, и не на открытой вкладке (раньше горели все четыре сразу — аудит 14)
/* OB-FIX (AUDIT №1, 15.10): шапка меню не шире экрана — если ⚙ уходит за правый край (VK: 🎲 + большое золото на 360–390 px), прячем название (tight),
   не хватило и так — пилюли мельче (tight2). Меряем по-настоящему, а не по ширине экрана: зависит от числа кнопок и длины золота. */
let hdrK='',hdrQ=0;function hdrFit(){if(hdrQ)return;hdrQ=1;try{requestAnimationFrame(()=>{hdrQ=0;hdrFit0();});}catch(e){hdrQ=0;hdrFit0();}}   // замер — в начале следующего кадра (вёрстку браузер всё равно считает), не посреди перестройки меню
function hdrFit0(){try{if(G)return;const t=document.querySelector('#menu>.topbar'),b=$('setBtn'),m=$('btnMore');if(!t||!b)return;   // в бою не меряем; мерим только когда сменилось золото/звёзды/🎲/ширина (замер = пересчёт вёрстки)
  const k=$('pGold').textContent+'|'+$('pStar').textContent+'|'+(m&&m.style.display)+'|'+innerWidth+'|'+LANG;if(k===hdrK)return;if(!t.clientWidth)return;hdrK=k;t.classList.remove('tight','tight2');
  const over=()=>b.getBoundingClientRect().right>t.getBoundingClientRect().right-2;if(over()){t.classList.add('tight');if(over())t.classList.add('tight2');}}catch(e){}}
function setPills(){forgeGuard();STAT.bal(Math.floor(+S.gold||0));$('pGold').textContent=fmtNum(S.gold);$('pStar').textContent=starsFree();hdrFit();const cur=G?'':curTab;
  $('navF').classList.toggle('dot',cur!=='Forge'&&canForge());$('navV').classList.toggle('dot',cur!=='Village'&&afkGold()>=afkReadyAt()); // OB:META1 без гостинца
  $('navM').classList.toggle('dot',cur!=='Map'&&(dqClaimable()||!!loginAvail()));$('navS').classList.toggle('dot',cur!=='Siege'&&eventsReady());}
// звёзд потрачено больше, чем есть (кузница пришла из облака с другого устройства) — сбрасываем кузницу, звёзды возвращаются
function forgeGuard(){if(starsFree()>=0)return;S.forge={};S.forgeT=nowMs();save();toast(Lg('Кузница сброшена — звёзды вернулись','Forge reset — your stars are back'));}
function forgeCan(t,k){const need=FORGE_T[k].need;return !fHas(t,k)&&(!need||fHas(t,need))&&!forgeLocked(k);}   // OB:CH: ступени Кузницы II заперты до своей главы
function canForge(){const f=starsFree();for(const t of TW_ORDER)for(const [k,c] of FORGE_ORDER[t])if(forgeCan(t,k)&&c<=f)return true;return false;}

/* ---------- вкладки ---------- */
function openTab(t){curTab=t;hmk('t:'+t);STAT.once('menu');STAT.once('ready',{ms:Math.round(performance.now())});STAT.screen(t.toLowerCase());for(const s of document.querySelectorAll('.tab'))s.classList.toggle('on',s.id==='tab'+t);
  for(const b of document.querySelectorAll('nav button'))b.classList.toggle('on',b.dataset.tab===t);
  ({Map:renderMap,Forge:renderForge,Village:renderVillage,Siege:renderSiege})[t]();setPills();}
/* ob2-NOVICE quitlose (05-first-retention 3.2): «Начать заново» и выход на карту посреди боя кампании (Обычный, после начала 2-й волны) — как поражение для подмоги и «боевого духа» (S.lose) */
function nvQL(){return !!(G&&!G.over&&!G.win&&G.started&&G.wave>=2&&!G.endless&&!G.wk&&!G.rule&&!G.dly&&(G.dif||'n')==='n'&&nvOn('quitlose'));}
function nvQP(){return Math.round(START_COINS[G.ci]*.15*Math.min(3,((S.lose&&S.lose[G.ci+'-'+G.li])||0)+1));}   // подмога после зачёта (как pityCoins)
function nvQuit(){if(!nvQL())return;S.lose=S.lose||{};const k=G.ci+'-'+G.li;S.lose[k]=(S.lose[k]||0)+1;save();}
function toMenu(tab){const won=!!(G&&G.win&&!G.endless);if(G&&!G.over)STAT.end('quit',Object.assign({w:Math.max(0,G.wave-1)},endX(G)));if(G&&!G.win){boostRefund(.5);save();}G=null;cloudApply();document.body.classList.remove('run');closeRing();hideModal();$('voice').classList.remove('on');musicMode('menu');openTab(tab||curTab);
  if(!loginOffer()&&won)setTimeout(retOffer,700);}

/* ================= КАРТА ================= */
// OB:CH: точки глав — по CH_ORDER (зигзаг снизу вверх); при 8 главах — прежние места; больше глав — карта выше (mapK)
const MAPPOS8=[[.26,.84],[.72,.74],[.3,.63],[.72,.52],[.28,.41],[.72,.3],[.3,.19],[.66,.08]];
function mapK(){return Math.max(1,(CH_ORDER.length-1)/7);}
function mapPos(){const n=CH_ORDER.length,a=[];CH_ORDER.forEach((c,k)=>{a[c]=n===8?MAPPOS8[k]:[k%2?.71:.28+(k%4===2?.03:0),.87-k*(.8/(n-1))];});return a;}
const mapCache={};
function artCanvas(key,px){const id=key+'@'+px;return mapCache[id]||(mapCache[id]=drawArt(key,px));}
// OB-FIX (AUDIT №2, 15.10): карточка главы с «Играть» (chHead, только телефон) — первой, над делами, Славой и Наказами: на 360×640 «Играть» была ниже края на 150–200 px
function renderMap(){const el=$('tabMap');
  let first=CH_ORDER[0];for(const c of CH_ORDER)if(chOpen(c))first=c;if(mapSel==null||!chOpen(mapSel))mapSel=first;
  el.innerHTML='<div id="chHead"></div><div id="tdBox"></div><div id="glBox"></div><div class="mapcols"><canvas id="mapCv"></canvas><div class="mapside"><div id="chCard"></div><div id="dqBox"></div></div></div>';renderToday();renderGoal();drawMap();renderChCard();renderQuests();META_HK('MAP',el);   // OB:SLAVA MAP — плашки «Слава» и «Соседние заставы» под «Сегодня» · OB:CH порядок глав
  $('mapCv').onclick=e=>{const r=e.target.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    let best=-1,bd=.012;mapPos().forEach((p,i)=>{if(!p)return;const d=(p[0]-x)**2+((p[1]-y)*1.08*r.height/r.width)**2;/* OB:FIX1 по настоящим пропорциям карты */if(d<bd){bd=d;best=i;}});
    if(best>=0){SND.click();if(!chOpen(best)){const pv=CH[chPrev(best)];toast(Lg('Сначала освободи «'+pv.name+'»','First free “'+pv.name+'”'));return;}mapSel=best;S.lastCh=best;drawMap();renderChCard();}};}
/* OB:FIX1 (08.10) компьютер (от 880 px): карта глав — целиком по высоте окна, без прокрутки (раньше 11 глав растягивали её в mapK раз выше окна,
   и нижние главы — в т. ч. текущая — уходили за край). Высота — от верха холста до низа окна (рамка 5+5, отступ 14, низ вкладки 22). */
// раскладка меню «как на компьютере» (столбец слева): от 880 px или окно-«альбом» от 760×520 (VK на компьютере 800–1000 px) — то же условие, что в CSS
const MENU_WIDE_MQ='(min-width:880px),(min-width:760px) and (min-height:520px) and (orientation:landscape)';
function menuWide(){try{return matchMedia(MENU_WIDE_MQ).matches;}catch(e){return innerWidth>=880;}}
function mapFitH(cvm,W){const tb=$('tabMap'),top=cvm.getBoundingClientRect().top+(tb?tb.scrollTop:0);return Math.round(Math.max(300,Math.min(W*1.2*mapK(),innerHeight-top-48)));}
function drawMap(cvm,W,d){cvm=cvm||$('mapCv');if(!cvm)return;const fixed=!!W;W=W||cvm.clientWidth||340;const fitM=!fixed&&menuWide(),H=fitM?mapFitH(cvm,W):Math.round((fixed?W*1.2:Math.min(W*1.2,Math.max(250,innerHeight*.44)))*mapK()),MP=mapPos();d=d||Math.min(2.5,window.devicePixelRatio||1);cvm.width=W*d;cvm.height=H*d;cvm.style.height=H+'px';
  const g=cvm.getContext('2d');g.setTransform(d,0,0,d,0,0);
  const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#d8c090');bg.addColorStop(1,'#ecdcae');g.fillStyle=bg;g.fillRect(0,0,W,H);
  const R0=mulberry(42);
  for(const c of CH_ORDER){const [px,py]=MP[c],x=px*W,y=py*H;const q=g.createRadialGradient(x,y,0,x,y,W*.42);q.addColorStop(0,rgba(CH[c].ground.base,.95));q.addColorStop(.55,rgba(CH[c].ground.base,.55));q.addColorStop(1,rgba(CH[c].ground.base,0));g.fillStyle=q;g.fillRect(0,0,W,H);}
  for(const c of CH_ORDER){const [px,py]=MP[c];for(let i=0;i<7;i++){const key=CH[c].decor[i%CH[c].decor.length];if(key==='d_pond'||key==='d_lava')continue;const a=R0()*TAU,rr=W*(.13+R0()*.14),x=px*W+Math.cos(a)*rr,y=py*H+Math.sin(a)*rr*.6;
      if(x<10||x>W-10)continue;const s=artCanvas(key,64),sz=W*.085;g.drawImage(s,x-sz/2,y-sz/2,sz,sz);}}
  // река Смородина поперёк
  {const ry=CH_ORDER.length===8?.62:(MP[2][1]+MP[3][1])/2,k=mapK();g.strokeStyle='rgba(60,130,190,.55)';g.lineWidth=W*.03;g.lineCap='round';g.beginPath();g.moveTo(0,H*ry);g.bezierCurveTo(W*.3,H*(ry-.04/k),W*.6,H*(ry+.04/k),W,H*(ry-.02/k));g.stroke();}
  // дорога
  const pts=[];for(const c of CH_ORDER)pts[c]=[MP[c][0]*W,MP[c][1]*H];const P2=CH_ORDER.map(c=>pts[c]);let done=0;CH_ORDER.forEach((c,k)=>{if(S.stars[lvKey(c,5)])done=k+1;});
  const seg=(i)=>{const [a,b]=[P2[i],P2[i+1]];g.beginPath();g.moveTo(a[0],a[1]);g.quadraticCurveTo((a[0]+b[0])/2+(i%2?-1:1)*W*.12,(a[1]+b[1])/2,b[0],b[1]);};
  for(let i=0;i<P2.length-1;i++){seg(i);g.setLineDash(i<done?[]:[7,7]);g.lineWidth=i<done?5:3.5;g.strokeStyle=i<done?'#c0392b':'rgba(90,60,30,.6)';g.stroke();}g.setLineDash([]);
  g.textAlign='center';g.textBaseline='middle';
  for(const c of CH_ORDER){const [x,y]=pts[c],open=chOpen(c),sel=c===mapSel,r=Math.min(W*.085,H*(fitM?.058:.068/mapK()));/* OB:FIX1 */
    if(sel){const q=g.createRadialGradient(x,y,r*.6,x,y,r*1.8);q.addColorStop(0,'rgba(255,230,120,.9)');q.addColorStop(1,'rgba(255,230,120,0)');g.fillStyle=q;g.beginPath();g.arc(x,y,r*1.8,0,TAU);g.fill();}
    g.beginPath();g.arc(x,y+3,r,0,TAU);g.fillStyle='rgba(0,0,0,.25)';g.fill();
    const q=g.createRadialGradient(x-r*.3,y-r*.4,2,x,y,r);q.addColorStop(0,shade(CH[c].mc,.35));q.addColorStop(1,shade(CH[c].mc,-.35));
    g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=open?q:'#6a6a78';g.fill();g.lineWidth=3.5;g.strokeStyle=open?'#f0c24a':'#4a4a58';g.stroke();
    const s=open?artCanvas(CH[c].boss,128):silhouette(CH[c].boss);g.save();g.beginPath();g.arc(x,y,r-2,0,TAU);g.clip();g.drawImage(s,x-r*1.15,y-r*1.1,r*2.3,r*2.3);g.restore();
    if(!open){g.font='900 '+(r*.8)+'px system-ui';g.fillText('🔒',x,y);}
    const lbl=chNum(c)+'. '+CH[c].name;const fs=Math.round(Math.max(r*.45,fitM?11.5:0));g.font='900 '+fs+'px system-ui,sans-serif';g.lineWidth=fs*.3;g.strokeStyle='rgba(255,248,230,.95)';g.strokeText(lbl,x,y+r+fs*.8);g.fillStyle='#3a2410';g.fillText(lbl,x,y+r+fs*.8);
    if(open&&chStars(c)){const st=chStars(c)+'/'+3*chLvN(c)+' ★';g.font='800 '+Math.round(fs*.85)+'px system-ui';g.textAlign='left';g.strokeStyle='rgba(255,248,230,.95)';g.strokeText(st,x+r*1.05,y-r*.2);g.fillStyle='#a0501a';g.fillText(st,x+r*1.05,y-r*.2);g.textAlign='center';}
    if(S.stars[lvKey(c,5)]){g.font='900 '+Math.round(r*.7)+'px system-ui';g.fillText('✅',x+r*.75,y-r*.75);}
    if(typeof difWon==='function'&&difWon(c,'s')){g.font='900 '+Math.round(r*.62)+'px system-ui';g.fillText(difWon(c,'h')?'🔥':'⚔',x-r*.8,y-r*.75);}}   // OB:DIF глава пройдена на Сложном/Адском
  const v=g.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*.75);v.addColorStop(0,'rgba(80,40,10,0)');v.addColorStop(1,'rgba(80,40,10,.35)');g.fillStyle=v;g.fillRect(0,0,W,H);}
function renderChCard(){if(!$('chCard'))return;if(!CH[mapSel]){let f=CH_ORDER[0];for(const c of CH_ORDER)if(chOpen(c))f=c;mapSel=f;}   /* ERR-2910: S.lastCh=11 («Долгая ночь» ещё не догружена) + resize до renderMap → CH[11] нет, было TypeError ch.boss (v5.2, ui.js:101) */
  const c=mapSel,ch=CH[c],dm=difOf(c),LN=chLvN(c),nl=difNextLv(c,dm);   // OB:DIF уровни и звёзды — выбранного режима главы · OB:CH Логово
  const hd='<div class="row"><img class="ic" src="'+ic(ch.boss)+'" style="width:44px;height:44px"><div class="t"><b>'+chNum(c)+'. '+ch.name+'</b><span>'+ch.sub+'</span></div>'+
    '<button class="btn" id="playNext">'+swordImg()+(difStars(c,nl,dm)?Lg('Ещё','Again'):Lg('Играть','Play'))+(dm!=='n'?' '+difIcon(dm):'')+'</button></div>'+(difAny()&&chOpen(c)?difRowHTML(c):'');
  // look1: на телефоне шапка главы с «Играть» стоит над картой глав (видна в первом экране и на 320×568), плитки уровней — под картой
  const up=LK&&!menuWide()&&$('chHead');if($('chHead'))$('chHead').innerHTML=up?'<div class="card chh">'+hd+'</div>':'';
  let h='<div class="card">'+(up?'':hd)+'<div class="lvls'+(dm!=='n'?' dif-'+dm:'')+'">';
  let nextSet=false;
  for(let l=0;l<LN;l++){const open=difLvOpen(c,l,dm),st=difStars(c,l,dm),next=open&&!st&&!nextSet;if(next)nextSet=true;   // OB:DIF звёзды режима · OB:CH 7-й уровень — Логово
    h+='<button class="lvl th'+(l>=5?' boss':'')+(open?'':' lock')+(next?' next':'')+'" data-l="'+l+'" style="background-image:url('+lvThumb(c,l)+')">'+(S.crown[lvKey(c,l)]?'<i class="cr">👑</i>':'')+'<span class="n">'+(l===6?'🔥':l===5?'☠':l+1)+'</span><span>'+ch.levels[l]+'</span><span class="st3">'+
      [0,1,2].map(i=>'<img src="'+ic(i<st?'star':'star0',40)+'">').join('')+'</span></button>';}
  h+='</div></div>';$('chCard').innerHTML=h;
  on('playNext',()=>openIntro(c,nl));
  for(const b of document.querySelectorAll('.lvl'))b.onclick=()=>{SND.click();const l=+b.dataset.l;if(!difLvOpen(c,l,difOf(c))){toast(l===6?Lg('Логово откроется после босса главы','The Lair opens after the chapter boss'):Lg('Сначала пройди предыдущий уровень','Beat the previous level first'));return;}openIntro(c,l);};
  for(const el of[$('chCard'),$('chHead')])if(el)difRowBind(el,c,'map',renderChCard);}

// миниатюра уровня (boost): настоящая карта уровня — дорога, река, места — фоном плитки; у босса — его портрет. Рисуется один раз
function lvThumb(c,l){const id='th'+c+'-'+l;if(mapCache[id])return mapCache[id];const W=150,H=110,cvs=document.createElement('canvas');cvs.width=W;cvs.height=H;
  try{const g=cvs.getContext('2d'),m=levelMap(c,l),th=CH[c],k=W/PW,oy=-(PH*k-H)/2;/* OB:VIS миниатюра — всегда «стоя» */g.fillStyle=th.ground.base;g.fillRect(0,0,W,H);g.setTransform(k,0,0,k,0,oy);g.lineJoin='round';g.lineCap='round';
    if(m.river>=0){g.fillStyle='#3a8ac0';g.fillRect(0,m.river*CELL,WW,CELL);}
    for(const [w,col] of[[40,th.road.edge],[30,th.road.fill]])for(const P of m.paths){g.beginPath();g.moveTo(P.xs[0],P.ys[0]);for(let i=4;i<P.xs.length;i+=4)g.lineTo(P.xs[i],P.ys[i]);g.lineWidth=w;g.strokeStyle=col;g.stroke();}
    for(const sp of m.spots){g.beginPath();g.arc(sp.x,sp.y,11,0,TAU);g.fillStyle='rgba(60,36,14,.55)';g.fill();}
    g.setTransform(1,0,0,1,0,0);if(l>=5)g.drawImage(artCanvas(th.boss,128),W-84,H-92,96,96);
    if(!LK){const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'rgba(14,16,34,.5)');q.addColorStop(1,'rgba(14,16,34,.74)');g.fillStyle=q;g.fillRect(0,0,W,H);}
    return mapCache[id]=cvs.toDataURL('image/jpeg',.82);}catch(e){return mapCache[id]='';}}
/* ---------- boost: «Сегодня» — что ждёт игрока (вход, задания, казна, испытание дня, Босс недели); золотым — где есть что забрать ---------- */
function renderToday(){const box=$('tdBox');if(!box)return;if(!S.wins){box.innerHTML='';return;}const a=[];
  const L=S.login,x=loginAvail(),day=x?x.idx+1:L&&L.n?((L.n-1)%7)+1:1;
  a.push({id:'login',hot:!!x,t:Lg('📅 День '+day+' из 7','📅 Day '+day+' of 7')});
  const D=dqToday(),dn=D.list.filter(q=>q.got).length;a.push({id:'dq',hot:dqClaimable(),t:Lg('🎁 Задания ','🎁 Quests ')+dn+'/3'});
  const g=afkGold();a.push({id:'afk',hot:g>=afkReadyAt(),t:Lg('💰 Казна ','💰 Treasury ')+fmtNum(g)});
  if(S.stars['0-5']){const d=dchToday();if(d&&!d.tried&&!d.res)a.push({id:'dch',hot:1,t:Lg('⚔ Испытание дня','⚔ Daily challenge')});
    const m=wkMine();if(!m.got)a.push({id:'wk',hot:!m.runs,t:Lg('👑 Босс недели','👑 Boss of the Week')});}
  else a.push({id:'lock',hot:0,t:Lg('🔒 Испытания — после босса главы','🔒 Trials — after the chapter boss')});
  META_HK('TODAY',a); // OB:META1 розетка меты: свои фишки {id,hot,t,fn}
  box.innerHTML='<div class="chips">'+a.map(c=>'<button class="chip'+(c.hot?' hot':'')+'" data-td="'+c.id+'">'+c.t+'</button>').join('')+'</div>';
  for(const b of box.querySelectorAll('[data-td]'))b.onclick=()=>{SND.click();const k=b.dataset.td;{const c=a.find(x=>x.id===k);if(c&&c.fn){c.fn();return;}} // OB:META1 фишка модуля меты
    if(k==='login'){if(!loginOffer())toast(Lg('Сегодня награда взята. Завтра за вход: +','Today’s reward is taken. Tomorrow’s login reward: +')+fmtGold(loginTomorrow()));}
    else if(k==='dq'){const q=$('dqBox');if(q)q.scrollIntoView({block:'center'});}
    else if(k==='afk')openTab('Village');else if(k==='dch'||k==='wk')openTab('Siege');
    else toast(Lg('Победи Соловья-Разбойника (уровень 6) — откроются осада, испытание дня и Босс недели','Defeat Nightingale the Robber (level 6) to unlock the siege, the daily challenge and the Boss of the Week'));};}

/* ---------- заход 2: долгая цель — полоса «Копим на…» на карте. Цель: выбранное игроком знамя (S.goal), иначе самое дешёвое из некупленного ---------- */
function bannerURL(i,px){px=px||96;return icLater('bn'+i+'@'+px,px,()=>{const c=document.createElement('canvas');c.width=c.height=px;const g=c.getContext('2d');drawBanner(g,px*.26,px*.94,px*.8,BANNERS[i],0);return c.toDataURL();});}   // ob2:SPEED П3 в фоне
function goalList(){const a=[];for(const b of BLD){const l=S.village[b.id]||0;if(l<b.cost.length)a.push({id:'v:'+b.id,n:b.name+(l?' · '+lvLbl(l+1):''),c:b.cost[l],img:ic(b.ic,64)});}
  BANNERS.forEach((b,i)=>{if(bnOpen(i)&&!bnOwn(i))a.push({id:'b:'+b.id,n:b.n,c:b.cost,img:bannerURL(i,64)});});return a;}
function goalNow(){const a=goalList();if(!a.length)return null;return a.find(x=>x.id===S.goal)||a.sort((x,y)=>x.c-y.c)[0];}
function renderGoal(){const box=$('glBox');if(!box)return;const t=S.wins?goalNow():null;if(!t){box.innerHTML='';return;}const ok=S.gold>=t.c,p=Math.min(100,Math.round(S.gold/t.c*100));
  box.innerHTML='<button class="glbar'+(ok?' hot':'')+'" id="glGo"><img src="'+t.img+'" alt=""><span class="t"><b>'+(ok?Lg('Хватает на: ','You can afford: '):Lg('Копим на: ','Saving for: '))+t.n+'</b><span class="bar"><i style="width:'+p+'%"></i></span></span><em>'+(ok?Lg('Купить ›','Buy ›'):fmtNum(S.gold)+' / '+fmtNum(t.c))+'</em></button>';
  on('glGo',()=>{openTab('Village');const e=t.id[0]==='b'?$('bnBox'):document.querySelector('[data-b="'+t.id.slice(2)+'"]');if(e){if(t.id[0]==='v')e.classList.add('hl');e.scrollIntoView({block:'center'});}});}
// знамёна дружины в деревне: купить, поднять, выбрать целью; наборы 3/5/8 — ускорение
function bannersHTML(){const n=bnCount(),nx=BN_SETS.find(q=>q[0]>n);
  let h='<h2 id="bnBox">'+Lg('Знамёна дружины','Banners of the host')+'</h2><p class="sub">'+Lg('Знамя реет над воротами в каждом бою — только для красоты и славы. Знамя главы открывается, когда глава освобождена. Собрано '+n+' из '+BANNERS.length+'.','A banner flies over the gate in every battle — just for beauty and glory. A chapter’s banner unlocks when the chapter is freed. Collected '+n+' of '+BANNERS.length+'.')+(nx?' '+Lg('За '+nx[0]+' '+plw(nx[0],'знамя','знамени','знамён')+' воевода даст +'+fmtBoost(nx[1])+' ⏩.','For '+nx[0]+' banners the commander gives +'+fmtBoost(nx[1])+' ⏩.'):'')+'</p><div class="blds">';
  BANNERS.forEach((b,i)=>{const own=bnOwn(i),open=bnOpen(i),up=S.bn===b.id&&own;
    h+='<div class="card bld'+(own?' has':'')+(open?' pv':'')+'"><img src="'+bannerURL(i,112)+'" alt=""><b>'+b.n+'</b>'+
      (own?(up?'<span class="tag ok">'+Lg('Реет над воротами','Flying over the gate')+'</span>':'<button class="btn" data-bu="'+i+'">'+Lg('Поднять','Raise')+'</button>')
        :!open?'<span class="note">'+Lg('🔒 Освободи «'+CH[i].name+'»','🔒 Free “'+CH[i].name+'”')+'</span>'
        :'<button class="btn gold" data-bb="'+i+'" '+(S.gold<b.cost?'disabled':'')+'><img src="'+ic('ingot',40)+'">'+fmtNum(b.cost)+'</button>'+(S.gold<b.cost?(S.goal==='b:'+b.id?'<span class="tag ok">'+Lg('🎯 Копим на него','🎯 Saving for it')+'</span>':'<button class="btn ghost" data-bg="'+i+'">'+Lg('🎯 Копить на него','🎯 Save for it')+'</button>'):''))+'</div>';});
  return h+'</div>'+(typeof xbnHTML==='function'?xbnHTML():'');}   // OB:SLAVA знамёна-награды (Сказ, ступени турнира)
function bannersBind(el){if(typeof xbnBind==='function')xbnBind(el);   // OB:SLAVA
  for(const b of el.querySelectorAll('[data-bu]'))b.onclick=()=>{SND.click();S.bn=BANNERS[+b.dataset.bu].id;save();renderVillage();};
  for(const b of el.querySelectorAll('[data-bg]'))b.onclick=()=>{SND.click();S.goal='b:'+BANNERS[+b.dataset.bg].id;save();toast(Lg('Цель на карте: ','Goal on the map: ')+BANNERS[+b.dataset.bg].n);renderVillage();};
  for(const b of el.querySelectorAll('[data-bb]'))b.onclick=()=>{const i=+b.dataset.bb,d=BANNERS[i];if(bnOwn(i)||!bnOpen(i)||S.gold<d.cost)return;S.gold-=d.cost;STAT.ev('spend',{k:'bn:'+d.id,c:d.cost});S.bns[d.id]=1;S.bn=d.id;if(S.goal==='b:'+d.id)S.goal='';
    let add=0;const n=bnCount();BN_SETS.forEach((q,k)=>{if(n>=q[0]&&(S.bnSet||0)<=k){S.bnSet=k+1;add+=q[1];}});if(add)boostAdd(add);save();SND.up();
    toast(d.n+Lg(' — реет над воротами!',' — flying over the gate!')+(add?Lg(' Набор из '+n+': +',' Set of '+n+': +')+fmtBoost(add)+' ⏩':''));renderVillage();setPills();};}

/* ---------- окно перед боем ---------- */
function levelEnemies(c,l){const set=new Set();for(const w of mkWaves(c,l))for(const g of w.g)set.add(g.t);return [...set];}
/* OB-FIX п.3 (STAT 15.10: самое частое подвисание Android — «победа → Дальше», метки t:Map,m:intro в одном кадре): карта главы и вступление
   больше не в одном кадре — вступление открывается следующим кадром; миниатюры уровней следующей главы и значки вступления готовим заранее,
   по одному раз в 150 мс, пока на экране окно победы (игрок читает итоги). */
function nxIntro(c,l){const f=()=>{if(!G&&curTab==='Map'&&!$('modal').classList.contains('on'))openIntro(c,l);};try{requestAnimationFrame(()=>setTimeout(f,0));}catch(e){f();}}
function nxWarm(c,l){const q=[];for(let i=0;i<chLvN(c);i++)q.push(()=>lvThumb(c,i));q.push(()=>{for(const t of levelEnemies(c,l))ic(EN[t].art||t);ic('voevoda');});
  const step=()=>{if(!q.length||!$('modal').classList.contains('on'))return;try{q.shift()();}catch(e){}setTimeout(step,150);};setTimeout(step,1200);}
function openIntro(c,l){STAT.screen('intro');if(!difLvOpen(c,l,difOf(c))){S.dfc[c]='n';if(mapSel===c)renderChCard();}const dm=difOf(c),ch=CH[c],en=levelEnemies(c,l),st=difStars(c,l,dm);S.introSeen[lvKey(c,l)]=1;   // реплика уже в окне — в бою речью не повторяем
  const news=[];for(const t in TW_UNLOCK){const u=TW_UNLOCK[t];if(u[0]===c&&u[1]===l)news.push({ic:'ti_'+t+'_1',n:TW[t].n,a:TW[t].about,k:'nt'});}
  if(BRANCH_UNLOCK[0]===c&&BRANCH_UNLOCK[1]===l)news.push({ic:'ti_arch_4a',n:Lg('Мастера','Masters'),a:Lg('Заставы 3-го уровня теперь можно улучшить в одну из двух веток.','Level 3 outposts can now be upgraded into one of two branches.')});
  for(const k in SPELL_UNLOCK){const u=SPELL_UNLOCK[k];if(u[0]===c&&u[1]===l)news.push({ic:k==='thunder'?'sp_thunder':'sp_cat',n:SPELLS[k].n,a:SPELLS[k].about});}
  const nw=LEVEL_WAVES[l]+chWaveBonus(c);
  let h='<h3>'+(l===6?'🔥 ':l===5?'☠ ':'')+ch.levels[l]+(dm!=='n'?' '+difIcon(dm):'')+'</h3><p class="sub">'+Lg('Глава ','Chapter ')+chNum(c)+' · '+ch.name+' · '+nw+' '+plw(nw,'волна','волны','волн','wave','waves')+(st?Lg(' · лучший итог: ',' · best: ')+'★'.repeat(st):'')+'</p>';
  if(difAny())h+=difRowHTML(c);   // OB:DIF ряд режимов главы (вместо Сказка/Быль/Богатырская) — сразу под заголовком
  h+='<div class="say"><img src="'+ic('voevoda')+'"><div><b class="who">'+VOEV()+'</b>'+ch.intro[l]+'</div></div>';
  if(news.length&&dm==='n'){h+='<div class="nvH" style="font-weight:900;margin:8px 2px 2px;color:#ffe7a0">'+Lg('Новое!','New!')+'</div>';for(const n of news)h+='<div class="enl '+(n.k||'ns')+'"><img src="'+ic(n.ic)+'"><div><b>'+n.n+'</b><span class="ab">'+n.a+'</span></div></div>';}
  const newEn=en.filter(t=>!S.seen[t]&&!EN[t].boss);
  if(newEn.length){h+='<div class="nvH" style="font-weight:900;margin:8px 2px 2px;color:#ffe7a0">'+Lg('Новая нечисть','New monsters')+'</div>';for(const t of newEn)h+='<div class="enl ne"><img src="'+ic(EN[t].art||t)+'"><div><b>'+EN[t].n+(EN[t].fly?Lg(' · летает',' · flies'):'')+'</b><span class="ab">'+EN[t].about+'</span></div></div>';}
  h+='<div class="ens" data-fit="1">'+en.filter(t=>!newEn.includes(t)).map(t=>'<div><img src="'+ic(EN[t].art||t)+'">'+EN[t].n+'</div>').join('')+'</div>';
  {const pw=chPw(c,l);if(pw){const p=powerNow(),low=p<pw;h+='<div class="goal" data-fit="3">'+Lg('⚔ Сила застав: <b>'+p+'</b> · советуем от <b>'+pw+'</b>','⚔ Outpost power: <b>'+p+'</b> · we suggest <b>'+pw+'</b>+')+(low?Lg(' — загляни в кузницу и деревню, станет легче.',' — visit the forge and the village, it’ll get easier.'):'')+'</div>';}}   // OB:CH: порог силы (только подсказка, ничего не запирает)
  h+='<div class="btns stick"><button class="btn big" id="goBtn">'+swordImg()+Lg(' В бой!',' To battle!')+'</button><button class="btn ghost" id="backBtn">'+Lg('Назад','Back')+'</button></div>';
  showModal(h,'intro');nvIntroFit();difRowBind($('modal'),c,'intro',()=>{const k=difOf(c);if(mapSel===c)renderChCard();openIntro(c,difLvOpen(c,l,k)?l:difNextLv(c,k));});on('goBtn',()=>startLevel(c,l));on('backBtn',hideModal);}
/* OB:DIF прежний переключатель Сказка/Быль/Богатырская — не используется (режимы — js/dif.js) */
function diffSegHTML(){const d=diffNow();return '<div class="seg" id="dfSeg">'+DIFF.map((x,i)=>'<button data-df="'+i+'" class="'+(i===d?'on':'')+'">'+x.n+'</button>').join('')+'</div><p class="note" id="dfTxt" data-fit="2" style="margin:0 2px">'+DIFF[d].d+'</p>';}
function diffSegBind(){for(const b of document.querySelectorAll('[data-df]'))b.onclick=()=>{SND.click();S.diff=+b.dataset.df;save();
  for(const x of document.querySelectorAll('[data-df]'))x.classList.toggle('on',x===b);const t=$('dfTxt');if(t)t.textContent=DIFF[S.diff].d;};}

/* ob2-NOVICE introfit (05-first-retention 2.3): вступление уровня на телефоне — в один экран, кнопка не перекрывает текст.
   Не влезает → ступень 1: кнопки в ряд, мельче портрет и шрифт; 2: новая нечисть — значками по две в ряд (описание по нажатию; есть бестиарий), без строки про режим; 3: описание новой заставы — тоже по нажатию; 4: без портрета воеводы; 5: шрифт мельче.
   Совет про новые чары (Гром Перуна и др.) и реплика воеводы — всегда целиком. */
function nvIntroFit(){if(!nvOn('introfit'))return;const m=$('mBody');if(!m)return;
  if(!nvIntroFit.css){nvIntroFit.css=1;const st=document.createElement('style');st.textContent=
    '.nvI1>h3{margin-bottom:6px}.nvI1 .sub{margin-bottom:6px}.nvI1 .say{margin:6px 0}.nvI1 .say img{width:44px;height:44px}.nvI1 .say div{font-size:14px;line-height:1.27;padding:7px 9px}'+
    '.nvI1 .enl{margin:4px 0;font-size:13px;line-height:1.25}.nvI1 .enl img{width:36px;height:36px}.nvI1 .enl b{font-size:14px}.nvI1 .ens{margin:4px 0}.nvI1 .goal{margin:4px 0}'+
    '.nvI1 .btns.stick{flex-direction:row;flex-wrap:wrap;margin-top:6px}.nvI1 .btns.stick #goBtn{flex:2 1 50%}.nvI1 .btns.stick #backBtn{flex:1 1 25%}.nvI1 .btns.stick>.btn:not(#goBtn):not(#backBtn){order:3;flex:1 1 100%}'+
    '.nvI2 .difnote{display:none}.nvI2 .enl.ne{display:inline-flex;width:calc(50% - 4px);margin:2px 0;vertical-align:top;cursor:pointer;font-size:13px}.nvI2 .enl.ne:nth-of-type(odd){margin-right:8px}.nvI2 .enl.ne img{width:30px;height:30px}.nvI2 .enl.ne b{font-size:13px}'+
    '.nvI1 .nvH{margin:4px 2px 0!important}.nvI5 .say div{font-size:13px;line-height:1.22}.nvI5 .enl{font-size:12.5px;line-height:1.2}.nvI5 .sub{font-size:12px;margin-bottom:3px}.nvI5>h3{font-size:17px;padding:4px 18px;margin-bottom:4px}.nvI5 .difrow{margin:2px 0}.nvI5 .say{margin:4px 0}.nvI5 .btns.stick{padding-top:6px;margin-top:2px}'+
    '.nvI4 .say img{display:none}.nvI4>h3{font-size:18px;padding:5px 20px}.nvI4 .difrow .seg button{padding:4px 6px}'+
    '.nvI2 .enl.ne.op{width:100%;margin-right:0}.nvI2 .enl.ne .ab,.nvI3 .enl.nt .ab{display:none}.nvI2 .enl.ne.op,.nvI3 .enl.nt.op{display:flex}.nvI2 .enl.op .ab{display:block}'+
    '.nvI2 .enl.ne b:after,.nvI3 .enl.nt b:after{content:" ⓘ";color:#9aa3c8;font-weight:400}';document.head.appendChild(st);}
  const over=()=>m.scrollHeight-m.clientHeight>1,run=()=>{for(const k of['nvI1','nvI2','nvI3','nvI4','nvI5']){if(!over())break;m.classList.add(k);fitModal();}};
  run();Promise.resolve().then(()=>{if(m.getAttribute('data-w')==='intro'&&$('modal').classList.contains('on'))run();});   // ещё раз — после дополнений окна (Дозор, «Разведка тропы» в mg-izba.js)
  for(const e of m.querySelectorAll('.enl.ne,.enl.nt'))e.onclick=()=>{e.classList.toggle('op');};}
/* ================= БОЙ: запуск ================= */
function startLevel(c,l){hideModal();if(G&&!G.win){boostRefund(.5);save();}S.lastCh=c;mapSel=c;const g=newBattle({ci:c,li:l});enterBattle();{const p=difOf(c)==='n'?pityCoins(c,l):0;if(p)setTimeout(()=>toast(Lg('Подмога воеводы: +'+coinsTxt(p)+' на старте','Commander’s aid: +'+coinsTxt(p)+' at the start')),600);}
  const k=lvKey(c,l);
  if(g.tut===1){S.introSeen[k]=1;save();setTimeout(()=>{if(G&&G.tut===1)voice(G.goNov?Lg('Нечисть идёт в город! Ткни сюда — стрельцы её остановят.','Monsters are heading for the city! Tap here — the archers will stop them.'):nvOn('newbhand')?Lg('Нечисть лезет из леса! Ткни в светлое место у дороги — там встанут стрельцы.','Monsters are coming out of the forest! Tap the bright spot by the road — the archers will stand there.'):Lg('Нечисть лезет из леса! Нажми на мигающее место у дороги и выбери стрельцов.','Monsters are coming out of the forest! Tap the blinking spot by the road and pick the archers.'),VOEV(),'voevoda',30);},500);}
  else if(!S.introSeen[k]){S.introSeen[k]=1;save();voice(CH[c].intro[l],VOEV(),'voevoda',8);}}
function startEndless(){hideModal();if(G&&!G.win&&!G.over){boostRefund(.5);save();}newBattle({endless:true,ci:2});enterBattle();if(!S.introSeen.end){S.introSeen.end=1;save();}else return;voice(Lg('Бесконечная осада на Калиновом мосту! Волны всё злее. Держись сколько сможешь — рекорд запишем в летопись.','Endless siege at Kalinov Bridge! Each wave is nastier. Hold out as long as you can — we’ll write your record in the chronicle.'),VOEV(),'voevoda',8);}
function enterBattle(){STAT.once('ready',{ms:Math.round(performance.now())});STAT.screen('battle');document.body.classList.add('run');closeRing();layout();musicMode('battle');hudTick(true);}
let voiceT=0;
/* PROK-2512-v2 vstrip: в бою на телефоне Потап — узкая полоска (лицо 40, текст 16, ≤2 строк, ≤60 px), без подписи; длинное слово листается страницами по 2 строки, время то же.
   Полоска касания не ловит (pointer-events:none): касание по ней гасит её и как обычно попадает в поле. Закрыла место пальца или ворота — переезжает под верхние плашки. Выкл.: ?off=vstrip */
let vsAdv=-1,vsUp=0;   // vsAdv — время боя, когда показан совет (поставил/улучшил — гаснет); vsUp — полоска сверху
function vsOn(){return !!G&&!VIEW.wide&&nvOn('vstrip');}
function vsPages(text){if(/[<&]/.test(text))return [text];ctx.save();ctx.font=cvF(600,16);const w=Math.min(VIEW.W*.94,420)-40-6-28,n=s=>wrapText(ctx,s,w).length,out=[];let cur='';
  for(const q of text.match(/[^.!?…]+[.!?…]*[»”")]*\s*/g)||[text]){const s=q.trim();if(!s)continue;if(cur&&n(cur+' '+s)<=2){cur+=' '+s;continue;}if(cur)out.push(cur);cur=s;
    if(n(s)>2){const l=wrapText(ctx,s,w);cur='';for(let i=0;i<l.length;i+=2){const p=l.slice(i,i+2).join(' ');if(i+2<l.length)out.push(p);else cur=p;}}}
  if(cur)out.push(cur);ctx.restore();return out;}
function vsHit(up){const H=60,x0=VIEW.W/2-Math.min(VIEW.W*.94,420)/2,x1=VIEW.W-x0,y0=up?VIEW.top+44:$('hudB').getBoundingClientRect().top-H-8,y1=y0+H;
  const hit=(x,y,a,b)=>{const p=toScreen(x,y),s=VIEW.s;return p.x>x0-8&&p.x<x1+8&&p.y-a*s<y1&&p.y+b*s>y0;};let n=0;
  const i=G.tut===1?tutSpot():G.adv?G.adv.i:-1;if(i>=0){const s=G.map.spots[i];if(hit(s.x,s.y,40,34))n+=10;}
  for(const P of G.map.paths){const k=P.xs.length-1;if(hit(P.xs[k],P.ys[k],30,14)){n+=1;break;}}return n;}
function vsPlace(first){const a=vsHit(0),b=vsHit(1),up=first?(a>b?1:0):vsUp?(b>a?0:1):(a>b?1:0);if(up!==vsUp||first){vsUp=up;const e=$('voice');e.classList.toggle('up',!!up);e.style.top=up?VIEW.top+44+'px':'';e.style.bottom=up?'auto':Math.round(VIEW.H-$('hudB').getBoundingClientRect().top+8)+'px';}}
function vsTick(){const e=$('voice');if(!e.classList.contains('on')||!e.classList.contains('vs'))return;if(!vsOn()||vsAdv>=0&&G.spendT>vsAdv){vHide();return;}vsPlace();}
function vHide(){clearTimeout(voiceT);vsAdv=-1;$('voice').classList.remove('on');}
function voice(text,who,img,dur,adv){const v=$('voice'),vs=vsOn();v.classList.toggle('low',!!G);v.classList.toggle('vs',vs);vsAdv=vs&&adv?G.t:-1;$('voiceImg').src=ic(img||'voevoda');clearTimeout(voiceT);
  if(!vs){v.classList.remove('up');v.style.top=v.style.bottom='';vsUp=0;$('voiceTxt').innerHTML='<b>'+(who||VOEV())+'</b>'+text;v.classList.add('on');voiceT=setTimeout(vHide,Math.max(dur||6,3+text.length*.06)*1000);return;}
  const pg=vsPages(text),all=adv?Math.max(dur,2+text.length*.04):Math.max(dur||6,3+text.length*.06)/* шутки и рассказ — прежнее время, советы короче */,len=text.length||1;let i=0;
  const next=()=>{if(i>=pg.length){vHide();return;}const p=pg[i++];$('voiceTxt').innerHTML=p;voiceT=setTimeout(next,Math.max(pg.length>1?2.4:0,all*p.length/len)*1000);};
  vsPlace(1);v.classList.add('on');next();}
$('voice').onclick=()=>vHide();
document.addEventListener('pointerdown',e=>{const v=$('voice');if(!v.classList.contains('on')||!v.classList.contains('vs'))return;const r=v.getBoundingClientRect();if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)vHide();},true);

/* ---------- HUD ---------- */
const HUDC={};
function setTxt(id,v){if(HUDC[id]!==v){HUDC[id]=v;const e=$(id);if(e)e.innerHTML=v;}}
function hudTick(force){if(!G)return;if(force)for(const k in HUDC)delete HUDC[k];
  setTxt('hLivesT',String(G.lives));setTxt('hCoinsT',fmtNum(G.coins));
  setTxt('hWave',G.endless&&!G.wk?String(G.wave):Math.min(G.wave,waveCount())+'/'+waveCount());
  if(HUDC.lv!==G.lives){if(HUDC.lv!=null&&G.lives<HUDC.lv){const e=$('hLives');e.classList.remove('warn');void e.offsetWidth;e.classList.add('warn');}HUDC.lv=G.lives;}
  const wb=$('waveBtn');let lbl,dis=false,go=false;
  if(!G.started){const gn=G.goT>0&&!G.goNov&&G.goTap,gb=gn?goBonus():0;lbl=swordImg()+Lg(' В бой!',' To battle!')+(gn?' <b class="goN">'+Math.ceil(G.goT)+'</b>':'')+(G.tut?'':'<small>'+nextIcons()+(gb>=5?'+'+coinsTxt(gb):'')+'</small>');go=true;}   // OB-GO: отсчёт до первой волны
  else if(G.nextT>0){const b=Math.round(G.nextT*(1+G.ci*.15)*(G.endless?1.5:1));lbl=Lg('🔔 Волна раньше','🔔 Wave early')+'<small>'+nextIcons()+(b>=5?'+'+coinsTxt(b)+' · ':'')+Math.ceil(G.nextT)+Lg(' с',' s')+'</small>';go=!G.endless&&G.ci===0&&G.li<=1;}
  else if(G.wave>=waveCount()){lbl=Lg('Последняя волна!','Final wave!');dis=true;}
  else{lbl=Lg('Волна идёт…','Wave incoming…');dis=true;}
  {const nt=G.tut===1&&nvOn('newbhand')&&(!S.wins||!goOn());if(HUDC.nvT!==nt){HUDC.nvT=nt;document.body.classList.toggle('nvT',nt);}}   // ob2-NOVICE newbhand: пока нет первой заставы — «В бой!» спрятана, панели приглушены
  setTxt('waveBtn',lbl);if(HUDC.wbd!==dis){HUDC.wbd=dis;wb.disabled=dis;}if(HUDC.wbg!==go){HUDC.wbg=go;wb.classList.toggle('go',go);}
  for(const [k,id] of[['thunder','spThunder'],['cat','spCat']]){const s=G.sp[k],el=$(id);const lock=!!s.locked;
    const p=lock?100:s.cd>0?Math.round(s.cd/spellCd(k)*100):0,txt=lock?'🔒':s.cd>0?Math.ceil(s.cd):'';const key=p+'|'+txt+'|'+(G.aim===k);
    if(HUDC[id]!==key){HUDC[id]=key;el.querySelector('i').style.setProperty('--p',p+'%');el.querySelector('i').textContent=txt;el.classList.toggle('aim',G.aim===k);el.classList.toggle('lock',lock);el.style.display=lock?'none':'';}}
  setTxt('spdX','×'+dnum(G.speed));setTxt('spdB',G.speed===2&&typeof payX2==='function'&&payX2()?'∞':G.speed>=2?fmtBoostS(S.boost):'');if(HUDC.spd!==G.speed){HUDC.spd=G.speed;$('speedBtn').classList.toggle('on',G.speed>=2);}
  const hot=S.boost<60;if(HUDC.hot!==hot){HUDC.hot=hot;$('boostBtn').classList.toggle('hot',hot);}
  // запас ускорения на первых двух уровнях не показываем (лишнее понятие новичку), если он не кончается
  const bh=!G.endless&&G.ci===0&&G.li<2&&!hot;if(HUDC.bh!==bh){HUDC.bh=bh;$('boostBtn').style.display=bh?'none':'';}
  if(G.tut===2&&!HUDC.tut2){HUDC.tut2=1;const gs=G.started||G.goNov;voice(G.goNov?Lg('Отлично! Ещё одну — где палец.','Great! One more — where the finger is.'):Lg((gs?'Отлично! Ставь ещё заставы у дороги — монеты за нечисть.':'Отлично! Потрать все монеты: поставь ещё две заставы у дороги и жми «В бой!» внизу справа.')+' Теперь так: нажми на значок заставы, потом ещё раз — построить.',(gs?'Great! Keep building outposts by the road — monsters pay coins.':'Great! Spend all your coins: build two more outposts by the road and press “To battle!” at the bottom right.')+' From now on: tap an outpost icon, then tap it again to build.'),VOEV(),'voevoda',G.goNov?4:10,1);}   // OB-FIX: в первом бою новичка заставы строятся с одного касания — без «потом ещё раз»
  if(G.tut===3&&!HUDC.tut3){HUDC.tut3=1;G.tut=4;voice(Lg('За нечисть платят. Нажми на заставу — усилишь.','Monsters pay coins. Tap an outpost to make it stronger.'),VOEV(),'voevoda',4,1);}
  // советчик новичка (advTick в game.js): первые советы боя и советы «нечисть прорывается» — словами воеводы, дальше — только кольцо со стрелкой
  if(G.autoSay){G.autoSay=0;if(G.lkSay){G.lkSay=0;S.introSeen.leak=1;}if(!$('modal').classList.contains('on'))voice(Lg('Прорвались! Дружина сама поставила заставу. Монеты не копи.','They broke through! The guards built an outpost themselves. Don’t hoard coins.'),VOEV(),'voevoda',6);}
  else if(G.lkSay){const n=G.lkSay;G.lkSay=0;if(!S.introSeen.leak){S.introSeen.leak=1;if(!$('modal').classList.contains('on'))voice(Lg('Один прошёл в город: −'+n+' ❤. Кончатся сердца — проиграем.','One got into the city: −'+n+' ❤. No hearts left — we lose.'),VOEV(),'voevoda',5);}}   // PROK-2512-v2: первый прорыв за игру — что такое сердца
  if(G.adv&&HUDC.advO!==G.adv){HUDC.advO=G.adv;const a=G.adv;if((a.n<=3||a.hot)&&!(G.tut===2&&(!G.started||G.goNov))&&!$('modal').classList.contains('on')){const pre=a.hot?Lg('Нечисть прорывается! ','Monsters are breaking through! '):'';
    const fg=typeof fgrOn==='function'&&fgrOn();if(fg)voice(pre+(a.k==='build'?Lg('Монет хватает — ставь ещё заставу!','You have the coins — build another outpost!'):Lg('Монет хватает — улучши заставу!','You have the coins — upgrade an outpost!')),VOEV(),'voevoda',4,1);
    else voice(pre+(a.k==='build'?Lg('Монет хватает: ставь, где стрелка.','You have the coins: build where the arrow is.'):Lg('Монет хватает: усиль, где стрелка.','You have the coins: upgrade where the arrow is.')),VOEV(),'voevoda',5,1);}}
  vsTick();
  if(ringI>=0)ringRefresh();
}

// сочность: куда летят монеты (значок монет на HUD, в координатах поля) и «подпрыгивание» счётчика
function coinTarget(){const r=$('icCoin').getBoundingClientRect();return toWorld(r.left+r.width/2,r.top+r.height/2);}
let bumpT=0;function coinBump(){const n=Date.now();if(n-bumpT<140||REDUCED)return;bumpT=n;const e=$('hCoins');e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump');}

/* ---------- кто идёт следующей волной (аудит 14): значки на кнопке «Волна раньше», подробно — по касанию черепа у входа ---------- */
function nextIcons(){const L=waveWho(peekWave());if(!L.length)return '';
  return '<i class="nw">'+L.slice(0,3).map(o=>'<img src="'+ic(EN[o.t].art||o.t,40)+'" alt="">'+(o.boss||o.lead?'<u>👑</u>':o.fly?'<u>✈</u>':o.arm?'<u>🛡</u>':'')).join('')+'</i>';}
function skullAt(p){if(!G||!(G.nextT>0||!G.started))return false;const r=Math.max(26,24/VIEW.s);
  return G.map.paths.some(P=>{const i=Math.min(P.xs.length-1,40),x=clamp(P.xs[i],10,WW-10),y=clamp(P.ys[i],16,WH);return (x-p.x)**2+(y-p.y)**2<r*r;});}
function showWaveInfo(){const w=peekWave(),L=waveWho(w);if(!L.length)return;
  const note=o=>o.lead?Lg('вожак: крепкий, с полосой наверху','leader: tough, health bar at the top'):o.boss?Lg('босс!','boss!'):o.fly?Lg('✈ летает — пушка, изба и дуб не достанут','✈ flies — cannon, hut and oak can’t reach it'):o.arm?Lg('🛡 в броне — стрелы и ядра слабее, бей колдуном и ядом','🛡 armored — arrows and cannonballs are weaker, use the sorcerer and poison'):EN[o.t].about;
  showInfo('<b>'+Lg('Волна ','Wave ')+(G.wave+1)+(w.name?' · '+w.name:'')+'</b>'+L.map(o=>'<p class="nwl"><img src="'+ic(EN[o.t].art||o.t,40)+'" alt=""><span><b>'+(o.lead?Lg('Вожак: ','Leader: ')+LEAD.n[o.t]:EN[o.t].n)+(o.n>1?' ×'+o.n:'')+'</b> — '+note(o)+'</span></p>').join(''));
  $('info').classList.add('low');}

/* ---------- кольцо выбора ---------- */
let ringI=-1,ringSel=null,ringSig='';
function openRing(i){ringI=i;ringSel=null;G.sel=i;$('voice').classList.remove('on');ringBuild();}
function closeRing(){ringI=-1;ringSel=null;$('ring').classList.remove('on');$('info').classList.remove('on');if(G){G.sel=-1;G.preview=null;}}
function ringItems(){const t=G.tw[ringI],items=[];
  if(!t){// доступные заставы + одна следующая закрытая с подсказкой, когда откроется
    const open=TW_ORDER.filter(towerUnlocked),next=TW_ORDER.find(x=>!towerUnlocked(x)&&!towerBanned(x)),list=open.concat(next?[next]:[]),n=list.length;
    list.forEach((ty,k)=>{const a=n<=3?-Math.PI/2+(k-(n-1)/2)*1.15:-Math.PI/2+k*TAU/n,lock=!towerUnlocked(ty),c=buildCost(ty);
      items.push({id:'b_'+ty,a,img:'t_'+ty+'_1',price:lock?(TW_UNLOCK[ty][0]===G.ci?Lg('ур. ','lv ')+(TW_UNLOCK[ty][1]+1):Lg('гл. ','ch ')+(TW_UNLOCK[ty][0]+1)):c,no:!lock&&G.coins<c,lock,nm:lock?Lg('скоро','soon'):null});});}
  else{if(t.lvl<3){const c=upCost(t);items.push({id:'up',a:-Math.PI/2,img:'t_'+t.type+'_'+(t.lvl+1),price:c,no:G.coins<c,nm:'▲ '+lvLbl(t.lvl+1)});}
    else if(t.lvl===3){const lock=!branchUnlocked();for(const br of[1,2]){const c=upCost(t,br);items.push({id:'br'+br,a:-Math.PI/2+(br===1?-.7:.7),img:'t_'+t.type+'_4'+(br===1?'a':'b'),price:lock?'🔒':c,no:!lock&&G.coins<c,lock,nm:TW[t.type].br[br-1].sh});}}
    items.push({id:'sell',a:Math.PI/2,txt:'💰',price:Lg('продать +','sell +')+Math.round(t.inv*.7),sell:1});
    if(AIM_BY[t.type])items.push({id:'aim',a:Math.PI*5/6,txt:'🎯',price:null,nm:AIMS[t.aim||'first'].s,aim:1});}
  return items;}
function ringBuild(){const s=G.map.spots[ringI],p=toScreen(s.x,s.y),el=$('ring'),R=Math.max(58,Math.min(70,VIEW.s*52));
  const items=ringItems();
  const topPad=(G.boss?(LK?40:34):0)+(items.some(i=>i.nm&&Math.sin(i.a)<0)?20:0);let cx=clamp(p.x,R+32,VIEW.W-R-32),cy=clamp(p.y,Math.min(VIEW.top+R+34+topPad,VIEW.H/2),Math.max(VIEW.H/2,VIEW.H-VIEW.bot-R-44));
  el.style.left=cx+'px';el.style.top=cy+'px';
  let h='<div class="rc" style="left:'+(p.x-cx)+'px;top:'+(p.y-cy)+'px"></div>';
  for(const it of items){const x=Math.cos(it.a)*R,y=Math.sin(it.a)*R;
    h+='<button class="rbt'+(it.no?' no':'')+(it.lock?' lock':'')+(it.sell?' sell':'')+(it.aim?' aim':'')+(ringSel===it.id?' sel':'')+'" data-id="'+it.id+'" style="left:'+x+'px;top:'+y+'px">'+
      (it.img?'<img src="'+ic(it.img.replace('t_','ti_'),112)+'">':'<span class="ic">'+it.txt+'</span>')+(it.price!=null?'<b>'+it.price+'</b>':'')+(it.nm?'<u>'+it.nm+'</u>':'')+'</button>';}
  el.innerHTML=h;el.classList.add('on');ringSig=items.map(i=>i.id+i.no).join();
  for(const b of el.querySelectorAll('.rbt'))b.onpointerdown=e=>{e.stopPropagation();ringTap(b.dataset.id);};
  const t=G.tw[ringI];if(!ringSel)G.preview=t?{x:t.x,y:t.y,r:t.st.rng}:null;if(t&&!ringSel)showInfoTower(t);else if(!ringSel)$('info').classList.remove('on');else infoSel();
  if(LK&&!VIEW.wide){const e=$('info'),hC=e.classList.contains('on')?e.offsetHeight:0,ot=Math.max(0,VIEW.top+6+hC-(cy-R-46)),ob=Math.max(0,cy+R+46-(VIEW.H-VIEW.bot-6-hC));e.classList.toggle('low',ob<=ot);}
  else $('info').classList.toggle('low',cy<VIEW.H*.5);
  visRingFit(p,cx,cy,R);}   // OB:VIS кольцо не налезает на карточку (js/vis.js)
function ringRefresh(){const sig=ringItems().map(i=>i.id+i.no).join();if(sig!==ringSig)ringBuild();}
function ringTap(id){const t=G.tw[ringI],s=G.map.spots[ringI];if(!s||(!t&&!id.startsWith('b_'))){closeRing();return;}SND.click();   // fix0910: кольцо от уже исчезнувшей заставы (сбой iOS ui.js:266, t.type)
  // 🎯 — сразу следующая цель по кругу (без второго нажатия: ничего не стоит и не ломается); новые заставы этого вида в бою берут её же
  if(id==='aim'&&t&&AIM_BY[t.type]){const L=AIM_BY[t.type];t.aim=L[(L.indexOf(t.aim||'first')+1)%L.length];G.aimDef=G.aimDef||{};G.aimDef[t.type]=t.aim;ringSel=null;ringBuild();return;}
  if(ringSel!==id&&!((G.tut===1||G.goNov||G.nov2===1)&&id.startsWith('b_')&&towerUnlocked(id.slice(2))&&G.coins>=buildCost(id.slice(2)))){ringSel=id;
    if(id.startsWith('b_')){const ty=id.slice(2);if(!towerUnlocked(ty)){const u=TW_UNLOCK[ty];showInfo('<b>'+TW[ty].n+'</b><p>'+Lg('Откроется в главе '+(u[0]+1)+', уровень '+(u[1]+1)+'.','Unlocks in chapter '+(u[0]+1)+', level '+(u[1]+1)+'.')+'</p>');ringBuild();return;}
      const st=tstat(ty,1,0);G.preview={x:s.x,y:s.y,r:st.rng};showInfoType(ty,1,0,buildCost(ty));}
    else if(id==='up'){const st=tstat(t.type,t.lvl+1,0);G.preview={x:t.x,y:t.y,r:st.rng};showInfoType(t.type,t.lvl+1,0,upCost(t),t);}
    else if(id.startsWith('br')){const br=+id[2];if(!branchUnlocked()){showInfo('<b>'+Lg('Мастера','Masters')+'</b><p>'+Lg('Ветки откроются в главе ','Branches unlock in chapter ')+(BRANCH_UNLOCK[0]+1)+Lg(', уровень ',', level ')+(BRANCH_UNLOCK[1]+1)+'.</p>');ringBuild();return;}
      const st=tstat(t.type,4,br);G.preview={x:t.x,y:t.y,r:st.rng};showInfoType(t.type,4,br,upCost(t,br),t);}
    else if(id==='sell'){showInfo('<b>'+Lg('Продать заставу?','Sell this outpost?')+'</b><p>'+Lg('Вернём '+coinsTxt(Math.round(t.inv*.7))+' (70% затрат). Нажми ещё раз, чтобы продать.','You get back '+coinsTxt(Math.round(t.inv*.7))+' (70% of the cost). Tap again to sell.')+'</p>');}
    ringBuild();return;}
  // второе нажатие — действие
  let ok=false;
  if(id.startsWith('b_')){const ty=id.slice(2);ok=tryBuild(ringI,ty);if(!ok)toast(G.coins<buildCost(ty)?Lg('Не хватает монет','Not enough coins'):Lg('Нельзя','Can’t do that'));}
  else if(id==='up'){ok=tryUpgrade(ringI);if(!ok)toast(Lg('Не хватает монет','Not enough coins'));}
  else if(id.startsWith('br')){ok=tryUpgrade(ringI,+id[2]);if(!ok)toast(Lg('Не хватает монет','Not enough coins'));}
  else if(id==='sell'){ok=sellTower(ringI);}
  if(ok)closeRing();}
function statLine(ty,st,pv){const a=[];const sp=v=>dnum((1/v).toFixed(1)),dm=Lg('Урон ','Damage '),
  ar=f=>{const n=f(st);if(!pv)return n;const o=f(pv);return String(o)===String(n)?n:o+' → <b class="up">'+n+'</b>';};   // pv — свойства до улучшения: «было → стало»
  if(ty==='arch')a.push(dm+ar(q=>Math.round(q.dmg))+(st.multi>1?' × '+st.multi+Lg(' цели',' targets'):''),Lg('выстр./с ','shots/s ')+ar(q=>sp(q.cd)));
  if(ty==='pushka')a.push(dm+ar(q=>Math.round(q.dmg))+Lg(' по площади',' splash'),Lg('раз в ','every ')+ar(q=>dnum(q.cd.toFixed(1)))+Lg(' с',' s'));
  if(ty==='izba')a.push(Lg('Яд ','Poison ')+ar(q=>Math.round(q.dps))+Lg('/с','/s'),Lg('замедл. ','slow ')+ar(q=>Math.round(q.slow*100))+'%');
  if(ty==='mag')a.push(dm+ar(q=>Math.round(q.dmg))+Lg(' магией',' magic'),(st.chain?Lg('цепь на ','chain of ')+ar(q=>q.chain+1):Lg('одна цель','one target')));
  if(ty==='dub')a.push(dm+ar(q=>Math.round(q.dmg))+Lg(' вокруг',' around'),Lg('оглуш. ','stun ')+ar(q=>dnum(q.stun.toFixed(1)))+Lg(' с',' s'));
  a.push(Lg('дальн. ','range ')+ar(q=>Math.round(q.rng)));a.push(st.air?Lg('✈ бьёт летучих','✈ hits flyers'):Lg('только наземных','ground only'));return a.join(' · ');}
/* look1: справка заставы — крупная карточка «было → стало» с одной кнопкой «Улучшить за N» / «Построить за N» (решение владельца 04.10).
   Кольцо работает как раньше (первое нажатие — выбрать, второе — действие); кнопка карточки делает то же действие одним нажатием */
function statTiles(ty,st,pv){const sp=v=>dnum((1/v).toFixed(1)),r=Math.round,T=[];
  const add=(l,f)=>{const n=String(f(st)),o=pv?String(f(pv)):n;T.push('<div><small>'+l+'</small><b>'+(o!==n?'<i>'+o+' → </i><u>'+n+'</u>':n)+'</b></div>');};
  if(ty==='arch'){add(Lg('Урон','Damage'),q=>r(q.dmg));add(Lg('Выстр./с','Shots/s'),q=>sp(q.cd));}
  if(ty==='pushka'){add(Lg('Урон','Damage'),q=>r(q.dmg));add(Lg('Раз в, с','Every, s'),q=>dnum(q.cd.toFixed(1)));}
  if(ty==='izba'){add(Lg('Яд в с','Poison/s'),q=>r(q.dps));add(Lg('Замедл.','Slow'),q=>r(q.slow*100)+'%');}
  if(ty==='mag'){add(Lg('Урон','Damage'),q=>r(q.dmg));add(Lg('Целей','Targets'),q=>(q.chain||0)+1);}
  if(ty==='dub'){add(Lg('Урон','Damage'),q=>r(q.dmg));add(Lg('Оглуш., с','Stun, s'),q=>dnum(q.stun.toFixed(1)));}
  add(Lg('Дальность','Range'),q=>r(q.rng));return '<div class="it">'+T.join('')+'</div>';}
function airNote(st){return st.air?Lg('✈ Бьёт и летучих.','✈ Hits flyers too.'):Lg('Только наземных.','Ground only.');}
// кнопка карточки: act — то же, что второе нажатие в кольце (id кнопки кольца)
function infoBtn(act,word,cost){const ok=G.coins>=cost;
  return '<button class="btn ib'+(ok?'':' no')+'" id="infoGo" data-a="'+act+'">'+(ok?word+' <img src="'+ic('coin',40)+'" alt="">'+cost:Lg('Нужно '+coinsTxt(cost)+' (есть '+G.coins+')','Need '+coinsTxt(cost)+' (you have '+G.coins+')'))+'</button>';}
function infoCard(img,title,about,tiles,note,btn){showInfo('<div class="ih"><img src="'+ic(img,112)+'" alt=""><div><b>'+title+'</b>'+(about?'<span>'+about+'</span>':'')+'</div></div>'+tiles+(note?'<p class="inote">'+note+'</p>':'')+(btn||''));
  const b=$('infoGo');if(b)b.onpointerdown=e=>{e.stopPropagation();e.preventDefault();const id=b.dataset.a;if(!G||ringI<0)return;ringSel=id;ringTap(id);};}
function showInfoType(ty,lvl,br,cost,cur){const d=TW[ty],b=lvl===4?d.br[br-1]:null,st=tstat(ty,lvl,br);
  infoCard('ti_'+ty+'_'+(lvl<4?lvl:'4'+(br===1?'a':'b')),(b?b.n:d.n)+(lvl<4?' · '+(cur?lvLbl(cur.lvl)+' → ':'')+lvLbl(lvl):''),b?b.about:d.about,statTiles(ty,st,cur?cur.st:null),airNote(st),
    infoBtn(cur?(lvl===4?'br'+br:'up'):'b_'+ty,cur?Lg('Улучшить за','Upgrade for'):Lg('Построить за','Build for'),cost));}
function showInfoTower(t){const d=TW[t.type],b=t.lvl===4?d.br[t.br-1]:null,A=AIM_BY[t.type]?AIMS[t.aim||'first']:null,up=t.lvl<3,st2=up?tstat(t.type,t.lvl+1,0):null;
  const note=(A?Lg('🎯 Бьёт <b class="aimb">'+A.n.toLowerCase()+'</b> — '+A.d+'. ','🎯 Targets <b class="aimb">'+A.n.toLowerCase()+'</b> — '+A.d+'. '):'')+Lg('Одолела нечисти: ','Monsters defeated: ')+t.kills+Lg(' · урон ',' · damage ')+fmtNum(t.dmgd||0)+
    (t.lvl===3?'<br>'+(branchUnlocked()?Lg('Выбери ветку мастеров в кольце.','Pick a masters’ branch in the ring.'):Lg('Ветки мастеров откроются позже.','Masters’ branches unlock later.')):'');
  infoCard(towerKey(t).replace('t_','ti_'),(b?b.n:d.n)+(t.lvl<4?' · '+lvLbl(t.lvl)+(up?' → '+lvLbl(t.lvl+1):''):''),b?b.about:d.about,statTiles(t.type,up?st2:t.st,up?t.st:null),note,up?infoBtn('up',Lg('Улучшить за','Upgrade for'),upCost(t)):'');}
// монет стало больше/меньше, пока выбран пункт кольца — карточка и её кнопка обновляются
function infoSel(){const t=G.tw[ringI],id=ringSel;if(!id)return;
  if(id.startsWith('b_')){const ty=id.slice(2);if(towerUnlocked(ty))showInfoType(ty,1,0,buildCost(ty));}
  else if(id==='up'&&t&&t.lvl<3)showInfoType(t.type,t.lvl+1,0,upCost(t),t);
  else if(id.startsWith('br')&&t&&t.lvl===3&&branchUnlocked()){const br=+id[2];showInfoType(t.type,4,br,upCost(t,br),t);}}
function showInfo(h){const e=$('info');e.innerHTML=h;e.classList.add('on');}

/* ---------- ввод на поле ---------- */
function initInput(){
  document.addEventListener('pointerdown',()=>{if(G)G.nvTap=G.t;},true);   // ob2-NOVICE newbhand: последнее касание (воевода ставит сам после 6 с без касаний)
  {const st=document.createElement('style');st.textContent='body.run.nvT #hud,body.run.nvT #hudB{opacity:.35;transition:opacity .4s}body.run.nvT #waveBtn{visibility:hidden}#waveBtn .goN{display:inline-block;min-width:2.1ch;text-align:center;font-variant-numeric:tabular-nums;font-weight:900;margin-left:2px;padding:0 4px;border-radius:8px;background:rgba(0,0,0,.22)}';document.head.appendChild(st);}   // ob2-NOVICE
  cv.addEventListener('pointerdown',e=>{if(!G||G.over)return;G.goTap=1;/* OB-GO: коснулся поля — отсчёт пошёл (Босс недели, испытания) */ac();const p=toWorld(e.clientX,e.clientY);
    if(G.aim==='thunder'){if(p.y>-40&&p.y<WH+20){castThunder(p.x,p.y);G.aim=null;G.aimPt=null;}return;}
    if(G.egg&&!G.egg.dead&&(G.egg.x-p.x)**2+(G.egg.y-6-p.y)**2<34*34){const ex=G.egg.x,ey=G.egg.y;dmgEnemy(G.egg,G.egg.max*.07,'true');sparkle(ex,ey-6,'#ffd84a',5);SND.click();return;}
    if(G.kolo&&!G.kolo.got&&(G.kolo.x-p.x)**2+(G.kolo.y-8-p.y)**2<30*30){koloTap();return;}
    if(window.O3&&O3.call('tap',p,e))return;   // o3: касание поля — сначала волна 3.0 (узелки на дороге, богатырь, «тык»); true = съела
    // застава нарисована выше площадки — по ней попадаем по всей высоте (центр на 18 выше, радиус ≥34); пустое место — как было
    const rT=Math.min(38,Math.max(26,24/VIEW.s));let best=-1,bd=1;G.map.spots.forEach((s,i)=>{const tw=G.tw[i],r=tw?Math.max(rT,34):rT,y=tw?s.y-18:s.y;
      const d=((s.x-p.x)**2+(y-p.y)**2)/(r*r);if(d<bd){bd=d;best=i;}});
    if(best>=0){if(best===ringI){closeRing();return;}SND.click();openRing(best);}
    else if(skullAt(p)){SND.click();closeRing();showWaveInfo();}else{if(window.O3)O3.call('tapm',p,e);closeRing();}});   // o3 tapm: касание мимо мест — «иди сюда» богатырю
  cv.addEventListener('pointermove',e=>{if(G&&G.aim){G.aimPt=toWorld(e.clientX,e.clientY);}});
  on('waveBtn',()=>{if(!G)return;if(G.tut===1){G.tut=2;}callWave();closeRing();});
  on('speedBtn',()=>{if(!G)return;const order=[1,1.5,2,3],nx=order[(order.indexOf(G.speed)+1)%4];
    if(nx>=2&&S.boost<=0&&!(nx===2&&payX2())){G.speed=payX2()?2:1;openBoostOffer(true);return;} // «Вечное ×2»: ×3 без запаса — остаёмся на ×2
    G.speed=nx;
    if(nx===2&&!S.spdTip&&!payX2()){S.spdTip=1;save();toast(Lg('×2 — бесплатно, пока есть запас ('+fmtBoost(S.boost)+'): победа его вернёт','×2 is free while you have reserve ('+fmtBoost(S.boost)+'): a victory gives it back'));}});
  on('boostBtn',()=>openBoostOffer());
  on('pauseBtn',openPause);
  on('spThunder',()=>{if(!G)return;const s=G.sp.thunder;if(s.locked){toast(Lg('Гром Перуна откроется позже','Perun’s Thunder unlocks later'));return;}if(s.cd>0){toast(Lg('Перун отдыхает: ','Perun is resting: ')+Math.ceil(s.cd)+Lg(' с',' s'));return;}
    closeRing();G.aim=G.aim==='thunder'?null:'thunder';if(G.aim){G.aimPt=null;toast(Lg('Нажми на карту — туда ударит молния','Tap the map — lightning will strike there'));}else G.redraw=1;});
  on('spCat',()=>{if(!G)return;const s=G.sp.cat;if(s.locked){toast(Lg('Кот Баюн придёт позже','Bayun the Cat will come later'));return;}if(s.cd>0){toast(Lg('Кот ещё спит: ','The cat is still napping: ')+Math.ceil(s.cd)+Lg(' с',' s'));return;}
    if(!G.en.length){toast(Lg('Некого усыплять','Nobody to put to sleep'));return;}closeRing();castCat();voice(Lg('Мур-р… Баю-баюшки-баю, спи, нечисть, на краю…','Purr… Hush-a-bye, monsters, close your eyes…'),SPELLS.cat.n,'sp_cat',3);});
  window.addEventListener('keydown',e=>{if(!G||G.over)return;if(e.code==='Space'){e.preventDefault();if(!G.paused&&!paused&&!$('waveBtn').disabled&&!$('modal').classList.contains('on')){callWave();closeRing();}}if(e.code==='Escape'){if(G.aim)G.aim=null;else if(ringI>=0)closeRing();else if(!$('modal').classList.contains('on'))openPause();}
    if(e.code==='KeyP'&&!$('modal').classList.contains('on'))openPause(); // поверх открытого окна пауза не открывается
    if($('modal').classList.contains('on')||G.paused)return;
    if(e.code==='KeyQ')$('spThunder').click();if(e.code==='KeyW')$('spCat').click();if(e.code==='KeyS')$('speedBtn').click();
    const d=/^Digit([1-6])$/.exec(e.code);if(d&&ringI>=0){const it=ringItems()[+d[1]-1];if(it)ringTap(it.id);}});
}
function openPause(){if(!G||G.over)return;STAT.screen('pause');G.paused=true;closeRing();YG.stop();
  const q=(a,b)=>Lg('«'+a+'»','“'+a+'”'),mode=G.dly?Lg('Застава дня','Outpost of the day')+(G.rule?': '+q((DCH_RULES.find(r=>r.k===G.rule)||{}).n):''):G.wk?Lg('Босс недели: ','Boss of the Week: ')+EN[CH[G.ci].boss].n:G.rule?Lg('Испытание дня: ','Daily challenge: ')+q((DCH_RULES.find(r=>r.k===G.rule)||{}).n):G.endless?'':Lg('Режим: ','Mode: ')+difName(G.dif||'n');   // OB:DIF · OB:META1 Застава дня
  const oo=v=>v?Lg('Вкл','On'):Lg('Выкл','Off');
  showModal('<h3>'+Lg('Передышка','Breather')+'</h3>'+(mode?'<p class="sub" style="margin-bottom:4px;color:#ffe7a0">'+mode+'</p>':'')+'<p class="sub" data-fit="1">'+pick(TIPS)+'</p>'+
    '<div class="tg">'+Lg('Звуки','Sounds')+' <button class="btn '+(S.sound?'green':'ghost')+'" id="pSnd">'+oo(S.sound)+'</button></div>'+
    '<div class="tg">'+Lg('Музыка','Music')+' <button class="btn '+(S.music?'green':'ghost')+'" id="pMus">'+oo(S.music)+'</button></div>'+
    '<div class="tg">'+Lg('Тряска экрана','Screen shake')+' <button class="btn '+(S.shake?'green':'ghost')+'" id="pShk">'+oo(S.shake)+'</button></div>'+
    '<div class="btns"><button class="btn big" id="pGo">'+Lg('Продолжить','Continue')+'</button><button class="btn ghost" id="pRe" style="flex-direction:column">'+Lg('Начать заново','Restart')+(nvQL()?Lg('<small>подмога +'+coinsTxt(nvQP())+'</small>','<small>aid +'+coinsTxt(nvQP())+'</small>'):'')+'</button><button class="btn ghost" id="pExit">'+Lg('На карту','To the map')+'</button></div>','pause');
  on('pGo',()=>{hideModal();G.paused=false;YG.start();});
  on('pRe',()=>{nvQuit();const e=G.endless,c=G.ci,l=G.li,wk=G.wk,rule=G.rule,dl=G.dly;hideModal();if(dl)dlyStart();else if(wk)startWeekly();else if(rule)startDaily();else if(e)startEndless();else startLevel(c,l);});
  on('pExit',()=>{const b=$('pExit');if(!b.dataset.ok&&G&&G.started){b.dataset.ok=1;b.style.flexDirection='column';b[nvQL()?'innerHTML':'textContent']=nvQL()?Lg('Точно выйти? Будет поражение<small>подмога в новом бою +'+coinsTxt(nvQP())+'</small>','Really leave? It counts as a defeat<small>aid next time +'+coinsTxt(nvQP())+'</small>'):Lg('Точно выйти? Бой не засчитается','Really leave? The battle won’t count');return;}
    if(G&&G.endless&&G.wave>1){G.paused=false;G.quit=true;G.lives=0;defeat();hideModal();return;}nvQuit();toMenu('Map');});
  on('pSnd',()=>{S.sound=S.sound?0:1;save();sndEv('snd',S.sound);G.paused=false;openPause();});
  on('pMus',()=>{S.music=S.music?0:1;save();sndEv('mus',S.music);musicSync();G.paused=false;openPause();});
  on('pShk',()=>{S.shake=S.shake?0:1;save();G.paused=false;openPause();});}

/* ---------- время ускорения ---------- */
function boostOut(){HUDC.hot=null;}
/* запас на кнопке скорости — коротко, в одну строку: «14 мин», от часа — «1 ч 40», меньше 10 минут — «9:56» (длинное «9 мин 56 с» рвалось на три строки) */
function fmtBoostS(s){s=Math.max(0,Math.round(s));return s>=3600?Math.floor(s/3600)+Lg(' ч ','h ')+String(Math.floor(s%3600/60)).padStart(2,'0'):s>=600?Math.floor(s/60)+Lg(' мин',' min'):Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}
function openBoostOffer(empty){STAT.screen('boost');const wasG=G&&!G.over&&!G.paused;if(wasG){G.paused=true;YG.stop();}
  const close=()=>{hideModal();if(wasG&&G){G.paused=false;YG.start();}if(!G&&curTab==='Village')renderVillage();};
  showModal('<h3>'+Lg('⏩ Время ускорения','⏩ Speed-up time')+'</h3><p class="sub">'+Lg((empty?'Запас пуст. ':'')+'Скорость ×1 и ×1,5 — бесплатно всегда. ×2 тратит запас (секунду за секунду боя), ×3 — 2 секунды. Победа добавляет запас: +1 мин и +30 с за каждую звезду сверх первой, за босса — вдвое.',(empty?'The reserve is empty. ':'')+'Speed ×1 and ×1.5 are always free. ×2 uses the reserve (a second per second of battle), ×3 — 2 seconds. A victory adds to the reserve: +1 min and +30 s for each star beyond the first, double for a boss.')+'</p>'+
    '<div class="card treasury" style="text-align:center"><b style="font-size:20px">'+Lg('Запас: ','Reserve: ')+fmtBoost(S.boost)+'</b><br><span class="note">'+Lg('Пополняется за победы (+1 мин и больше), раз в день бесплатно и за рекламу. Максимум — ','Refills with victories (+1 min or more), once a day for free, and for ads. Maximum — ')+fmtBoost(BOOST_CAP)+'.</span></div>'+
    '<div class="btns">'+(S.boost<BOOST_CAP-60&&adOk()?'<button class="btn ad big" id="bAd">'+Lg('🎬 +10 мин за рекламу','🎬 +10 min for an ad')+'</button>':'')+'<button class="btn ghost" id="bNo">'+(empty?(payX2()?Lg('Играть на ×2','Play at ×2'):Lg('Играть на ×1,5','Play at ×1.5')):Lg('Закрыть','Close'))+'</button></div>');
  adOn('bAd','boost',()=>showRewarded(()=>{boostAdd(600);save();SND.up();toast(Lg('+10 минут ускорения!','+10 minutes of speed-up!'));if(G&&!G.over)G.speed=Math.max(G.speed,2);close();},null,
    ()=>{boostAdd(600);save();SND.up();return Lg('+10 минут ускорения','+10 minutes of speed-up');})); /* поздний зачёт (adt): всегда, окна не трогаем */
  on('bNo',()=>{if(empty&&G)G.speed=payX2()?2:1.5;close();});}
function dailyBoost(){const d=dayKey();if(S.boostDay!==d){S.boostDay=d;if(S.boost<300){boostAdd(300);toast(Lg('Ежедневный запас ускорения: +5 мин','Daily speed-up reserve: +5 min'));}save();}}

/* ================= ИТОГ БОЯ ================= */
/* уход с экрана итогов: если сейчас можно (interReady в core.js) — «Реклама через секунду…», межэкранная, потом переход.
   ok — это итог победы (или осады); после поражения межэкранной нет никогда */
function afterAd(ok,fn){if(!ok||!interReady()){if(ok)adWhy();fn();return;}  // STAT v1.2: положена, но не показана — ad int none gap|cap|nosdk
  for(const b of document.querySelectorAll('#modal button'))b.disabled=true;
  /* rules2510 (п. 5.1.5 VK «явная загрузка»): вместо тоста — экран «Загрузка…» на время паузы перед межэкранной */
  let d=null;try{d=document.createElement('div');d.id='adLoad';d.style.cssText='position:fixed;inset:0;z-index:9998;display:flex;flex-direction:column;gap:8px;align-items:center;justify-content:center;background:rgba(0,0,0,.6);color:#fff;font:600 20px/1.2 sans-serif;text-align:center';
    d.innerHTML=Lg('Загрузка…','Loading…')+'<small style="font-size:14px;font-weight:400;opacity:.8">'+Lg('реклама через секунду','ad in a second')+'</small>';document.body.appendChild(d);}catch(e){}
  setTimeout(()=>{try{if(d)d.remove();}catch(e){}showInterstitial(fn);},1000);}
function starsFor(){if(G.dif==='s'||G.dif==='h')return difStarsFor();const lost=G.maxLives-G.lives;return lost<=2?3:lost<=10?2:1;}   // OB:DIF Сложный/Адский — по доле жизней
/* «Лучшая застава» и кто сколько сделал (урон без «перебора», проданные заставы тоже считаются) */
function bestTwHTML(){if(!G)return '';const L=G.tw.filter(Boolean).concat(G.gone||[]).filter(t=>t.dmgd>0);if(!L.length)return '';
  const tot=L.reduce((a,t)=>a+t.dmgd,0),best=L.reduce((a,t)=>t.dmgd>a.dmgd?t:a),nm=t=>t.lvl===4?TW[t.type].br[t.br-1].n:TW[t.type].n+' · '+lvLbl(t.lvl);
  const by={};for(const t of L){const o=by[t.type]||(by[t.type]={d:0,k:0,n:0});o.d+=t.dmgd;o.k+=t.kills;o.n++;}
  const rows=TW_ORDER.filter(k=>by[k]).sort((a,b)=>by[b].d-by[a].d).map(k=>{const o=by[k],p=Math.round(o.d/tot*100);
    return '<div class="twrow"><img src="'+ic('ti_'+k+'_3',64)+'" alt=""><div class="t"><b>'+TW[k].n+(o.n>1?' ×'+o.n:'')+'</b><div class="bar"><i style="width:'+p+'%"></i></div></div><span>'+p+'%<small>'+Lg('одолели ','defeated ')+o.k+'</small></span></div>';}).join('');
  const head='<img src="'+ic(towerKey(best).replace('t_','ti_'),64)+'" alt=""><span>'+Lg('🏅 Лучшая застава: ','🏅 Best outpost: ')+'<b>'+nm(best)+'</b> — '+Math.round(best.dmgd/tot*100)+Lg('% урона','% of damage')+'</span>';
  return Object.keys(by).length>1?'<details class="besttw" data-fit="1"><summary>'+head+'</summary>'+rows+'</details>':'<div class="besttw one" data-fit="1">'+head+'</div>';}
// PROK-2512-v2 замеры в end: cv — % времени боя с карточкой Потапа, p — пушек, g — ударов Громом
function endX(G){return {cv:G.t>0?Math.round(100*(G.cvT||0)/G.t):0,p:G.tw.filter(t=>t&&t.type==='pushka').length,g:G.thn||0};}
function sndEv(k,v){try{STAT.ev('snd',{k:k,v:v,sc:G?'battle':'menu'});}catch(e){}}
function onBattleEnd(win){if(!G)return;closeRing();$('voice').classList.remove('on');
  // STAT: итог боя (после «ещё попытки» — второй итог с режимом cont); w — отбито волн, st — звёзды, lk — прорвалось; осада всегда кончается lose
  {const o={w:Math.max(0,win&&!G.endless?G.wave:G.wave-1),lk:G.leaks};if(win&&!G.endless&&!G.wk)o.st=starsFor();if(G.wk)o.k=G.wkKill?1:0;if(win&&!G.endless&&!G.wk&&!G.dly&&!G.rule&&!difStars(G.ci,G.li,G.dif||'n'))o.f=1;Object.assign(o,endX(G));if(!win&&!G.quit&&!G.endless)try{o.y=loseWhy(1);}catch(e){}STAT.end(win?'win':G.quit?'quit':'lose',o);
   if(win&&!G.endless&&!G.wk&&!S.wins)STAT.ev('tut',{s:4});}
  // бой может кончиться дважды («ещё попытка» после поражения) — счётчики и задания пополняем только приростом
  const P=G.paid||(G.paid={kills:0,kt:{},built:0,ups:0,spells:0,n:0,best0:S.endBest||0,gold:0,waves:0,x2:0}),dK=G.kills-P.kills;
  S.kills+=dK;if(!P.n)S.runs++;P.n++;
  for(const k in G.kt)S.bk[k]=(S.bk[k]||0)+G.kt[k]-(P.kt[k]||0);
  for(const t of G.tw.concat(G.gone||[]))if(t&&t.kills>(S.bestTw||0))S.bestTw=t.kills;
  const dq0=dqDone();dqAdd('build',(G.built||0)-P.built);dqAdd('ups',(G.ups||0)-P.ups);dqAdd('spells',(G.spells||0)-P.spells);dqAdd('kills',dK);
  P.kills=G.kills;P.kt=Object.assign({},G.kt);P.built=G.built||0;P.ups=G.ups||0;P.spells=G.spells||0;
  META_HK('END',G,win); // OB:META1 розетка меты (после «ещё попытки» зовётся ещё раз — считать приростом)
  if(G.wk){weekEnd(dq0);META_HK('WIN',G,win);achAfter();return;}   // OB:SLAVA WIN — строки меты в окне итогов (Слава, место среди соседей, трофеи)
  if(G.o3t&&!G.o3t.ts&&window.TRP){TRP.end(dq0);META_HK('WIN',G,win);achAfter();return;} // o3:П3 «Тропа Кощея» (js/o3-tropa.js): свой итог, рекорды осады не трогаем
  if(G.dly){dlyEnd(dq0);META_HK('WIN',G,win);achAfter();return;} // OB:META1 «Застава дня» (js/meta-dly.js)
  if(G.rule){dchEnd(win,dq0);META_HK('WIN',G,win);achAfter();return;}
  if(G.endless){const waves=Math.max(0,G.wave-1),rec=waves>P.best0;S.endBest=Math.max(S.endBest||0,waves);if(P.n===1)S.endRuns++;
    // золото и ускорение — за весь забег; после «ещё попытки» доплачиваем только разницу
    const total=Math.round(siegeGold(waves)*(G.sgK||1)),reward=total-P.gold,x2=total-P.x2;P.gold=total;   // OB:ENDG G.sgK — золото осады за день (js/endg.js sgK)
    dqAdd('siege',waves-P.waves);S.gold+=reward;ern('lvl',reward);const bref=boostRefund(1);G.win=true;const sbst=Math.min(120,5*waves)-Math.min(120,5*P.waves);boostAdd(sbst);P.waves=waves;save();LB.set('endless',S.endBest);
    // «Ещё попытка за рекламу» — один раз за забег, с 2-й волны, если игрок не сам вышел
    const cont=!G.contUsed&&!G.quit&&G.wave>=2&&adOk();
    showModal('<h3>'+Lg('Осада окончена','The siege is over')+'</h3><p class="sub">'+(rec?Lg('🏆 Новый рекорд! Летописец записал.','🏆 New record! The chronicler wrote it down.'):Lg('Нечисть прорвалась. Но и мы ей бока намяли!','The monsters broke through. But we gave them a good beating!'))+'</p>'+
      '<div class="stats"><div><b>'+waves+'</b>'+Lg('волн отбито','waves held')+'</div><div><b>'+S.endBest+'</b>'+Lg('рекорд','record')+'</div><div><b>'+G.kills+'</b>'+Lg('одолели','defeated')+'</div></div>'+bestTwHTML()+
      '<div class="card treasury" style="text-align:center"><b>+'+fmtGold(total)+'</b>'+(P.n>1?'<br><span style="font-size:13px">'+Lg('за весь забег','for the whole run')+'</span>':'')+(typeof sgNote==='function'?sgNote():'')+(sbst>=1?'<br><span style="font-size:13px">'+Lg('⏩ Ускорение: +','⏩ Speed-up: +')+fmtBoost(sbst)+'</span>':'')+'</div>'+
      dqNote(dq0)+'<div class="btns stick">'+(cont?'<button class="btn ad big" id="rCont">'+Lg('🎬 Ещё попытка за рекламу (+10 ❤, забег продолжится)','🎬 One more try for an ad (+10 ❤, the run goes on)')+'</button>':'')+
      (x2>0&&goldWanted()&&adOk()?'<button class="btn ad" id="rX2">'+Lg('🎬 Удвоить за рекламу: ещё +','🎬 Double for an ad: +')+fmtNum(x2)+'</button>':'')+(LB.vkOk()?'<button class="btn ghost" id="rVkLb">🏆 Рекорды друзей</button>':'')+'<button class="btn'+(cont?'':' big')+'" id="rAgain">'+Lg('Ещё раз','Play again')+'</button><button class="btn ghost" id="rMap">'+Lg('В меню','Menu')+'</button></div>');
    on('rVkLb',()=>LB.vkFriends(S.endBest));
    {const g=G,cb_=$('rCont');adOn('rCont','conts',()=>showRewarded(()=>{hideModal();G.win=false;continueBattle();voice(Lg('Второе дыхание! Кот Баюн усыпил нечисть — осада продолжается!','Second wind! Bayun the Cat put the monsters to sleep — the siege goes on!'),VOEV(),'voevoda',5);},null,
    /* поздний зачёт (adt): тот же забег и его окно итогов ещё открыто → забег продолжается; иначе золото по цене ролика */
    ()=>{if(G!==g||!G.over||G.contUsed||!cb_||!document.body.contains(cb_)||!$('modal').classList.contains('on'))return adLateCoins();
      hideModal();G.win=false;continueBattle();voice(Lg('Второе дыхание! Кот Баюн усыпил нечисть — осада продолжается!','Second wind! Bayun the Cat put the monsters to sleep — the siege goes on!'),VOEV(),'voevoda',5);return Lg('осада продолжается!','the siege goes on!');}));}
    {let x2d=0;const bt=$('rX2'),pay=()=>{x2d=1;const v=Math.max(0,total-P.x2);S.gold+=v;ern('ad',v);P.x2=Math.max(P.x2,total);save();if(bt&&bt.parentNode)bt.parentNode.removeChild(bt);return v;};
    adOn('rX2','x2s',()=>showRewarded(()=>{if(x2d)return;toast('+'+fmtGold(pay())+'');},null,
      ()=>{if(x2d)return '';const v=pay();SND.coin();setPills();return v>0?Lg('удвоено: +','doubled: +')+fmtGold(v):'';}));} /* поздний зачёт (adt): всегда, один раз */
    on('rAgain',()=>afterAd(true,startEndless));on('rMap',()=>afterAd(true,()=>toMenu('Siege')));META_HK('WIN',G,win);achAfter();return;}
  const c=G.ci,l=G.li,key=lvKey(c,l);
  const dm=G.dif||'n',dmN=dm==='n';   // OB:DIF режим боя: звёзды Сложного/Адского — S.dst, золото ×DIF[dm].gold
  if(win){const st=starsFor(),prev=difStars(c,l,dm),first=!prev;difPut(c,l,dm,st);statPl();S.wins++;if(S.lose&&dmN)delete S.lose[key];if(!dmN)delete DIF_LOSE[dm+key];
    const crownNew=false,dUp=l===5&&first&&dm!=='h'?(dmN?'s':'h'):'';
    dqAdd('win',1);if(st===3)dqAdd('star3',1);const lg=S.login?0:loginFirst();   // первый день серии входов засчитываем с первой победой
    const reward=Math.round(winGold(c,l,st,first)*(DIF[dm]||DIF.n).gold);S.gold+=reward;ern('lvl',reward);const bst=(60+30*(st-1))*(l===5?2:1);const bref=boostRefund(1);boostAdd(bst);save();
    const lines=Lg(['Отбились! Нечисть бежит, роняя тапки.','Победа! Воевода доволен и даже улыбнулся.','Застава устояла! Тётушка Яга печёт пироги.','Славно! Про нас сложат былину. Короткую.'],
      ['We held them off! The monsters flee, losing their slippers.','Victory! The commander is pleased and even smiled.','The outpost stands! Auntie Yaga is baking pies.','Glorious! They’ll write an epic about us. A short one.']);
    const nx=chNext(c),next=l<5?[c,l+1]:dmN&&nx!=null?[nx,0]:null;   // OB:CH: следующая глава — по CH_ORDER; Логово не запирает · OB:DIF на ⚔/🔥 — дальше по главе
    // после первой победы — один ясный шаг: Частокол в деревне (строкой и кнопкой во втором ряду; главная кнопка одна — «Дальше»)
    const hintWall=S.wins===1&&!S.village.wall&&S.gold>=BLD.find(b=>b.id==='wall').cost[0];
    const x2b=goldWanted()&&adOk()&&!(c===0&&l<3);   // первые три уровня — без рекламных кнопок (решение владельца 03.10)
    const nvF=l===5&&dmN&&chNum(c)<=2&&nvOn('newbforge'),nvFb=nvF&&canForge();
    const x2H=x2b?'<button class="btn ad" id="rX2">'+Lg('🎬 Удвоить золото за рекламу: ещё +','🎬 Double the gold for an ad: +')+fmtNum(reward)+(needB(reward)?Lg(' — хватит на «'+needB(reward)+'»',' — enough for “'+needB(reward)+'”'):'')+'</button>':'';   // OB-FIX п.2   // ob2-NOVICE newbforge: «Глава освобождена» в главах 1–2 — без «⚔ Попробовать Сложный», первой кнопкой «В кузницу»
    if(next)nxWarm(next[0],next[1]);   // OB-FIX п.3
    showModal('<h3>'+(l===5?Lg('Глава освобождена!','Chapter liberated!'):Lg('Победа!','Victory!'))+(dmN?'':' '+difIcon(dm))+'</h3><div class="bigstars">'+[0,1,2].map(i=>'<img src="'+ic(i<st?'star':'star0',128)+'">').join('')+'</div>'+
      '<p class="sub" data-fit="4">'+(l===5?Lg('Босс повержен! '+CH[c].name+' '+({m:'свободен',n:'свободно',f:'свободна',p:'свободны'})[CH[c].g]+'. '+(c!==CH_FIN?'':'Тридевятое царство спасено! Ура!'),'Boss defeated! '+CH[c].name+' is free. '+(c!==CH_FIN?'':'The Thrice-Nine Kingdom is saved! Hooray!')):l===6?Lg('Логово взято! Ярая сила повержена.','The Lair is taken! The raging foe is down.'):st===3?pick(lines):!dmN?(st===2?Lg('Кое-кто просочился. Для трёх звёзд на этом режиме — потеряй не больше '+difLeak3()+' ❤.','A few slipped through. For three stars on this mode, lose no more than '+difLeak3()+' ❤.'):Lg('Еле устояли! Для трёх звёзд на этом режиме — потеряй не больше '+difLeak3()+' ❤.','That was close! For three stars on this mode, lose no more than '+difLeak3()+' ❤.')):st===2?Lg('Кое-кто просочился. Для трёх звёзд — не больше двух.','A few slipped through. For three stars — no more than two.'):Lg('Еле устояли! Для трёх звёзд в город должно пройти не больше двух.','That was close! For three stars, no more than two may reach the city.'))+'</p>'+
      (crownNew?'<p class="sub" style="color:#ffe7a0;font-weight:800">'+Lg('👑 Корона «Богатырской» — теперь она на этом уровне навсегда!','👑 The “Heroic” crown — it stays on this level forever!')+'</p>':'')+
      '<div class="card treasury rew" style="text-align:center"><b>+'+fmtGold(reward)+''+(first?Lg(' · первая победа',' · first victory'):'')+' <span style="white-space:nowrap">· ⏩ +'+fmtBoost(bst)+'</span></b>'+(bref>=1?'<br><span style="font-size:13px">'+BREF()+fmtBoost(bref)+'</span>':'')+(lg?'<br><span class="note">'+Lg('🎁 За вход: +'+lg+' сегодня','🎁 Daily bonus: +'+lg+' today')+'</span>':'')+'</div>'+
      (nvF?'':difUpHTML(c,dUp))+goalHTML(next,c,hintWall||nvFb)+tomorrowHTML()+(hintWall?'<div class="goal" data-fit="3">'+Lg('🏠 Золота хватает на <b>Частокол</b> в деревне: +1 жизнь в каждом бою.','🏠 You have enough gold for the <b>Palisade</b> in the village: +1 life in every battle.')+'</div>':'')+
      '<div class="stats" data-fit="5"><div><b>'+G.kills+'</b>'+Lg('одолели','defeated')+'</div><div><b>'+G.leaks+'</b>'+Lg('прорвалось','got through')+'</div><div><b>'+fmtTime(G.t)+'</b>'+Lg('время','time')+'</div></div>'+bestTwHTML()+dqNote(dq0)+
      '<div class="btns stick">'+
      (nvFb?nvForgeB(true)+x2H:'')+(next?'<button class="btn'+(nvFb?' ghost':' big')+'" id="rNext">'+Lg('Дальше: ','Next: ')+CH[next[0]].levels[next[1]]+' ▸</button>':'<button class="btn big" id="rMap">'+Lg('На карту','To the map')+'</button>')+
      (nvFb?'':x2H)+
      (dUp&&!nvF?'<button class="btn ghost" id="rUp">'+(dUp==='s'?Lg('⚔ Попробовать Сложный','⚔ Try Hard'):Lg('🔥 Попробовать Адский','🔥 Try Hell'))+'</button>':'')+
      '<div class="btns h" style="margin-top:0">'+(hintWall?'<button class="btn ghost" id="rWall">'+Lg('🏠 В деревню','🏠 To the village')+'</button>':'<button class="btn ghost" id="rAgain">'+Lg('Ещё раз','Play again')+'</button>')+(next?'<button class="btn ghost" id="rMap">'+Lg('На карту','To the map')+'</button>':'')+'</div></div>','win');
    {let x2d=0;const bt=$('rX2'),pay=()=>{x2d=1;S.gold+=reward;ern('ad',reward);META_HK('X2',G,reward);save();if(bt&&bt.parentNode)bt.parentNode.removeChild(bt);};
    adOn('rX2','x2',()=>showRewarded(()=>{if(x2d)return;pay();toast('+'+fmtGold(reward)+'');},null,
      ()=>{if(x2d)return '';pay();SND.coin();setPills();return Lg('удвоено: +','doubled: +')+fmtGold(reward);}));} /* поздний зачёт (adt): всегда, один раз */
    // межэкранная — только тут, при уходе с экрана победы, и со 2-й главы (после Соловья)
    const ia=c>=1;
    on('rNext',()=>afterAd(ia,()=>TMR.go(()=>{mapSel=next[0];toMenu('Map');nxIntro(next[0],next[1]);})));   // UP-OV: после 3-й победы — одно окно «Завтра — подарок» (js/tmr.js)   // OB-FIX п.3: карта рисуется один раз (было дважды), вступление — следующим кадром
    on('rWall',()=>afterAd(ia,()=>TMR.go(()=>{toMenu('Village');const w=document.querySelector('[data-b="wall"]');if(w){w.classList.add('hl');w.scrollIntoView({block:'center'});}})));
    on('rForge',()=>afterAd(ia,()=>TMR.go(nvForge)));   // ob2-NOVICE newbforge
    on('rUp',()=>afterAd(ia,()=>TMR.go(()=>{difSet(c,dUp,'res');mapSel=c;toMenu('Map');nxIntro(c,0);})));   // OB:DIF
    on('rAgain',()=>afterAd(ia,()=>TMR.go(()=>startLevel(c,l))));on('rMap',()=>afterAd(ia,()=>TMR.go(()=>{toMenu('Map');if(canForge())toast(Lg('Есть звёзды для кузницы!','You have stars for the forge!'));})));
    // VK: одно предложение за сессию (модуль SOC) — строкой и кнопкой ПОД кнопками окна победы; диалог VK — только по нажатию игрока
    /* ntf (06.10): вопрос воеводы про напоминания VK идёт тем же путём (SOC.offer вернёт k:'ntf') и ставится СРАЗУ при открытии окна. Пока модуль хочет
       спросить (SOC.ntfDue — показа не тратит): не в окнах первых трёх побед (там подсказки новичку), не в «Глава освобождена!» и не с новой короной;
       только если окно с вопросом влезает в экран (fitModal убирает необязательные data-fit; не влез с портретом — короткой строкой; не влез и так — не спрашиваем,
       показ не тратится, другие предложения в этом окне тоже молчат) */
    if(PLAT==='vk'){try{const m=$('mBody'),busy=Date.now()-lastAdT<60000||paused||interBusy,due=!busy&&S.wins>=3&&SOC.ntfDue(),full=S.wins<4||l===5||crownNew;let fit=!due,lite=false;
      if(due&&!full){const txt=ntfText(((S.soc&&S.soc.ntf&&+S.soc.ntf.n)||0)+1)||ntfText(3);
        /* проба невидимой строкой: влезает ли окно с вопросом и сколько необязательных блоков (data-fit) при этом прячется; −1 — не влезает */
        const probe=(r,z)=>{m.classList.toggle('rc',r);m.insertAdjacentHTML('beforeend',socRow({k:'ntf',t:txt,b:Lg('🔔 Напоминать','🔔 Remind me')},z));fitModal();
          const y=m.scrollHeight<=m.clientHeight+1,h=Array.from(m.querySelectorAll('[data-fit]')).filter(e=>e.style.display==='none').length,pb=m.querySelector('.soc-o');if(pb)pb.remove();return y?h:-1;};
        /* четыре вида: окно как есть / плотное (класс rc, как на низком экране) × реплика с портретом / короткая строка. Берём первый, где вопрос ничего не вытесняет (спрятано не больше, чем без него); нет такого — где спрятано меньше всего */
        const h0=Array.from(m.querySelectorAll('[data-fit]')).filter(e=>e.style.display==='none').length; /* сколько спрятано и без вопроса */
        let best=-1,bh=99;[[false,false],[false,true],[true,false],[true,true]].forEach((v,k)=>{if(bh<=h0)return;const h=probe(v[0],v[1]);if(h>=0&&h<bh){bh=h;best=k;}});
        fit=best>=0;lite=best===1||best===3;m.classList.toggle('rc',best>=2);if(!fit)fitModal();}
      const o=fit&&!TMR.due()&&(+(S.soc&&S.soc.ses)||0)>=2?SOC.offer(S.wins,busy):null;   /* rules2510: в первый заход никаких предложений, и «Напоминать» тоже (п. 2.6.3) */   // UP-OV: следом окно «Завтра — подарок» с вопросом про напоминания — тут не перебиваем
      if(o){retAsked=true;m.insertAdjacentHTML('beforeend',socRow(o,lite));fitModal();STAT.ev('mod',{m:'soc',a:'of_'+(o.k||'ret')});const b=$('mSoc');
        b.onclick=()=>{b.disabled=true;STAT.ev('mod',{m:'soc',a:'ok_'+(o.k||'ret')});const r=o.run();
          if(o.k==='ntf'){const d=m.querySelector('.soc-o');if(d)d.remove();Promise.resolve(r).then(y=>{if(y&&o.ok)toast(o.ok);}).catch(()=>{});}};}
      if(!(o&&o.k==='ntf')&&m.classList.contains('rc')){m.classList.remove('rc');fitModal();}}catch(e){}}
    if(l===5&&c===CH_FIN)setTimeout(()=>nvOn('next')&&$('mBody').querySelector('.o3nxt')||toast(Lg('Тридевятое царство спасено! Осада и Босс недели ждут.','The Thrice-Nine Kingdom is saved! The Siege and the Boss of the Week await.')),800);
  }else{const cons=loseGold(c,G.wave);S.gold+=cons;ern('lvl',cons);S.lose=S.lose||{};if(dmN)S.lose[key]=(S.lose[key]||0)+1;else DIF_LOSE[dm+key]=(DIF_LOSE[dm+key]||0)+1;const pity=dmN?pityCoins(c,l):0;const bref=boostRefund(.5);save();
    const lines=Lg(['Нечисть прорвалась в город и съела все пирожки. Все!','Ворота не выдержали. Воевода чешет бороду: «Строить надо больше!»','Прорвались, окаянные! Ничего — отстроимся и всыплем им.'],
      ['The monsters broke into the city and ate all the pies. ALL of them!','The gates gave way. The commander scratches his beard: “We need to build more!”','They got through, the rascals! Never mind — we’ll rebuild and give them what for.']);
    const nw=G.waves.length,held=Math.max(0,G.wave-1),soft=dmN?Math.round((1-novK(c,l))*100):0,lb=G.leakedBoss;
    // новичку (первые три уровня) главная кнопка — «Начать заново», ролик — второй строкой; дальше — как было
    const early=c===0&&l<3,cont=!early&&!G.contUsed&&G.wave>=2&&adOk(),contB=cont?'<button class="btn ad'+(early?'':' big')+'" id="rCont">'+Lg('🎬 Ещё попытка за рекламу (+10 ❤','🎬 One more try for an ad (+10 ❤')+(G.boss&&G.boss.boss&&!G.boss.dead||lb?Lg(', босс назад',', boss pushed back'):'')+')</button>':'',
      againB='<button class="btn big" id="rAgain">'+Lg('Начать заново','Restart')+(pity?Lg(' (подмога +'+coinsTxt(pity)+')',' (aid +'+coinsTxt(pity)+')'):'')+'</button>';
    showModal('<h3>'+Lg('Город в опасности!','The city is in danger!')+'</h3><p class="sub" data-fit="3">'+pick(lines)+'</p>'+
      '<div class="prog"><div class="bar"><i style="width:'+Math.round(held/nw*100)+'%"></i></div><span>'+Lg('Отбито волн: '+held+' из '+nw,'Waves held: '+held+' of '+nw)+(lb?Lg(' · боссу оставалось '+Math.ceil(lb.hp/lb.max*100)+'% здоровья',' · the boss had '+Math.ceil(lb.hp/lb.max*100)+'% health left'):nw-held===1?Lg(' — оставалась последняя!',' — just one to go!'):'')+'</span></div>'+
      '<div class="say"><img src="'+ic('voevoda')+'" alt=""><div><b class="who">'+Lg('Совет воеводы','Commander’s tip')+'</b>'+loseWhy()+'</div></div>'+
      (pity||soft?'<div class="goal">'+Lg('💪 В следующей попытке: ','💪 On your next try: ')+[pity?Lg('подмога +'+coinsTxt(pity),'aid +'+coinsTxt(pity)):'',soft?Lg('нечисть слабее на '+soft+'%','monsters are '+soft+'% weaker'):''].filter(Boolean).join(' · ')+'</div>':'')+
      (bref>=1?'<p class="sub" data-fit="2">'+BREF()+fmtBoost(bref)+Lg(' (половина потраченного на ×2)',' (half of what you spent on ×2)')+'</p>':'')+'<div class="stats" data-fit="2"><div><b>'+(G.wave)+'/'+nw+'</b>'+Lg('волна','wave')+'</div><div><b>'+G.kills+'</b>'+Lg('одолели','defeated')+'</div><div><b>+'+cons+'</b>'+plw(cons,'золотой','золотых','золотых','gold','gold')+'</div></div>'+bestTwHTML()+
      dqNote(dq0)+'<div class="btns stick">'+(early?againB+contB:contB+againB)+
      // два поражения подряд — ненавязчиво предложить полегче (звёзды те же)
      (!dmN&&DIF_LOSE[dm+key]>=2?'<button class="btn ghost" id="rEasy">'+Lg('Сыграть на Обычном','Play on Normal')+'</button>':'')+(dmN&&nvOn('newbforge')&&canForge()?'<div class="btns h" style="margin-top:0">'+nvForgeB()+'<button class="btn ghost" id="rMap">'+Lg('На карту','To the map')+'</button></div>':'<button class="btn ghost" id="rMap">'+Lg('На карту','To the map')+'</button>')+'</div>','lose');
    {const g=G,cb_=$('rCont');adOn('rCont','cont',()=>showRewarded(()=>{hideModal();continueBattle();voice(Lg('Второе дыхание! Кот Баюн усыпил нечисть — строй скорее!','Second wind! Bayun the Cat put the monsters to sleep — build, quick!'),VOEV(),'voevoda',5);},null,
    /* поздний зачёт (adt): тот же бой и окно поражения ещё открыто → бой продолжается; иначе золото по цене ролика (у попытки цены в золоте нет) */
    ()=>{if(G!==g||!G.over||G.contUsed||!cb_||!document.body.contains(cb_)||!$('modal').classList.contains('on'))return adLateCoins();
      hideModal();continueBattle();voice(Lg('Второе дыхание! Кот Баюн усыпил нечисть — строй скорее!','Second wind! Bayun the Cat put the monsters to sleep — build, quick!'),VOEV(),'voevoda',5);return Lg('бой продолжается!','the battle goes on!');}));}
    on('rAgain',()=>startLevel(c,l));on('rMap',()=>toMenu('Map'));on('rForge',nvForge);   // ob2-NOVICE newbforge
    on('rEasy',()=>{difSet(c,'n','lose');startLevel(c,l);toast(Lg('Режим главы: Обычный. Поменять — в окне перед боем','Chapter mode: Normal. Change it in the window before a battle'));});}
  META_HK('WIN',G,win);   // OB:SLAVA WIN
  achAfter();
}
/* ob2-NOVICE newbforge (05-first-retention 2.1–2.2): кнопка «В кузницу (N ★)» в окне главы (главы 1–2) и поражения; в кузнице — раскрыты стрельцы, подсвечена «Закалка», если не куплена */
function nvForgeB(big){return '<button class="btn'+(big?' big':' ghost')+'" id="rForge">'+Lg('⭐ В кузницу ('+starsFree()+' ★)','⭐ To the forge ('+starsFree()+' ★)')+'</button>';}
function nvForge(){FGO.arch=1;toMenu('Forge');const b=document.querySelector('#tabForge [data-t="arch"][data-k="dmg1"]');
  if(b&&!b.classList.contains('on')){b.classList.add('hl');setTimeout(()=>b.scrollIntoView({block:'center'}),50);}}
/* ---------- boost 02.10: «Дальше» и «Завтра» в итогах, причина поражения ---------- */
// что нового на уровне: застава, чары, мастера, вожак, босс
function unlockAt(c,l){const a=[];for(const t in TW_UNLOCK){const u=TW_UNLOCK[t];if(u[0]===c&&u[1]===l)a.push(Lg('новая застава — ','new outpost — ')+TW[t].n);}
  for(const k in SPELL_UNLOCK){const u=SPELL_UNLOCK[k];if(u[0]===c&&u[1]===l)a.push(Lg('новые чары — ','new spell — ')+SPELLS[k].n);}
  if(BRANCH_UNLOCK[0]===c&&BRANCH_UNLOCK[1]===l)a.push(Lg('мастера — две ветки у застав 3-го уровня','masters — two branches for level 3 outposts'));
  if(LEAD.at[c+'-'+l])a.push(Lg('вожак — ','a leader — ')+LEAD.n[LEAD.at[c+'-'+l]]);
  if(l===5)a.push(Lg('босс главы — ','the chapter boss — ')+EN[CH[c].boss].n);if(l===6)a.push(Lg('Логово — ярый босс','the Lair — a raging boss'));return a;}
function goalHTML(next,c,noForge){let t;
  if(!next)t=Lg('Осада на Калиновом мосту и Босс недели — на вкладке «Испытания».','The Siege at Kalinov Bridge and the Boss of the Week — in the “Trials” tab.');
  else{const u=unlockAt(next[0],next[1]),left=5-next[1],nm=CH[next[0]].levels[next[1]];
    t=Lg('«'+nm+'»','“'+nm+'”')+(next[0]!==c?Lg(' — новая глава «'+CH[next[0]].name+'»',' — a new chapter, “'+CH[next[0]].name+'”'):'')+
      (u.length?': '+u.join(', '):Lg(' · до босса ('+EN[CH[next[0]].boss].n+') — ',' · to the boss ('+EN[CH[next[0]].boss].n+') — ')+left+' '+plw(left,'уровень','уровня','уровней','level','levels'));}
  if(canForge()&&!noForge)t+='<br>'+Lg('⭐ Кузница: свободных звёзд — ','⭐ Forge: free stars — ')+starsFree();
  return '<div class="goal"><b>'+Lg('🎯 Дальше:','🎯 Next:')+'</b> '+t+'</div>';}
function loginTomorrowDay(){const L=S.login,x=loginAvail();const n=L&&L.day===dayKey()?L.n:x&&x.cont?(L.n||0)+1:1;return n%7+1;}
function tomorrowHTML(){const a=[];
  if(S.login)a.push(loginTmrText()); // OB:META1 вход 30 дней (js/meta-ret.js)
  a.push(Lg('казна накопит до '+fmtGold(afkRate()*afkCapH()),'the treasury piles up to '+fmtGold(afkRate()*afkCapH())));
  a.push(Lg('новые задания дня','new daily quests'));if(S.stars['0-5'])a.push(Lg('новое испытание дня','a new daily challenge'));
  return '<div class="goal tmr" data-fit="2"><b>'+Lg('📅 Завтра:','📅 Tomorrow:')+'</b> '+a.join(' · ')+'</div>';}
// почему проиграл — по тому, что осталось на поле (диагностика: новичок проигрывает с непотраченными монетами и не знает почему)
// code=1 — вернуть только код причины (поле y в end): few — мало застав, coin0/coin — монеты лежали, up — прокачка, fly — летучие, boss, lvl1 — без улучшений, other
function loseWhy(code){const tws=G.tw.filter(Boolean),empty=G.map.spots.length-tws.length;let cheap=1e9;for(const t of TW_ORDER)if(towerUnlocked(t))cheap=Math.min(cheap,buildCost(t));
  const n=Math.min(empty,Math.floor(G.coins/cheap)),canUp=tws.some(t=>t.lvl<3&&G.coins>=upCost(t)),air=tws.filter(t=>t.st.air).length;
  if(G.ci===0&&G.li<3&&!G.endless&&tws.length<=2)return code?'few':Lg('Застав было всего '+tws.length+', а нужно 4–5. Монеты за нечисть трать сразу, прямо в бою.','You only had '+tws.length+' '+(tws.length===1?'outpost':'outposts')+' — you need 4–5. Spend monster coins right away, during the battle.');   // PROK-2512
  if(n>=1&&tws.length<=4)return code?'coin0':Lg('В кошельке осталось '+coinsTxt(G.coins)+' — хватило бы ещё на '+n+' '+plw(n,'заставу','заставы','застав')+'. Монеты за нечисть для того и нужны: ставь заставы прямо во время боя!','You had '+coinsTxt(G.coins)+' left — enough for '+n+' more '+(n===1?'outpost':'outposts')+'. That’s what monster coins are for: build outposts right in the middle of the battle!');
  if(n>=1||canUp)return code?'coin':Lg('В кошельке осталось '+coinsTxt(G.coins)+'. Трать сразу: новая застава на свободном месте или улучшение — над заставой горит стрелка ▲.','You had '+coinsTxt(G.coins)+' left. Spend them right away: a new outpost on a free spot or an upgrade — look for the ▲ arrow above an outpost.');
  {const up=typeof difUpTip==='function'?difUpTip():'';if(up)return code?'up':up;}   // OB:DIF «прокачай X»: свободные звёзды кузницы / золото на постройку
  if((G.leakFly||0)>=G.leaks*.4&&G.leaks>0&&air<3)return code?'fly':Lg('Прорвались летучие. Пушка, изба и дуб их не достают — летучих бьют только стрельцы и колдун. Поставь их побольше.','The flyers got through. The cannon, the hut and the oak can’t reach them — only archers and the sorcerer hit flyers. Build more of those.');
  if(G.leakedBoss)return code?'boss':Lg('Босс дошёл до ворот. Ставь заставы вдоль всей дороги, улучшай их и бей по боссу Громом Перуна.','The boss reached the gate. Line the whole road with outposts, upgrade them and strike the boss with Perun’s Thunder.');
  if(tws.length>=4&&tws.every(t=>t.lvl===1))return code?'lvl1':Lg('Все заставы 1-го уровня. Улучшай: нажми на заставу со стрелкой ▲ — второй уровень бьёт почти вдвое сильнее.','All your outposts are level 1. Upgrade them: tap an outpost with the ▲ arrow — level 2 hits almost twice as hard.');
  return code?'other':pick(TIPS);}
/* ---------- итог Босса недели ---------- */
function weekEnd(dq0){const w=G.wk.w,b=CH[G.ci].boss,kill=!!G.wkKill;let pct=G.wkPct||0;
  if(!kill){const e=G.en.find(x=>!x.dead&&x.type===b);if(e)pct=Math.max(pct,1-e.hp/e.max);}
  const sc=weekScore(kill,pct,G.wkT||G.t);if(!S.wk||S.wk.w!==w)S.wk={w,best:0,got:0,runs:0};const W=S.wk;W.runs++;const rec=sc>W.best&&W.runs>1;W.best=Math.max(W.best,sc);
  const waves=Math.max(0,G.wave-(kill?0:1)),reward=siegeGold(waves);S.gold+=reward;ern('lvl',reward);let prize=0;
  if(kill&&!W.got){W.got=1;S.wkN=(S.wkN||0)+1;prize=weekReward();S.gold+=prize;ern('quest',prize);boostAdd(600);}
  const bref=boostRefund(1);G.win=true;save();if(W.best>0)LB.set('weekly',w*WEEK_SCORE+W.best);
  const txt=kill?Lg(EN[b].n+' '+defeatedWord(b)+' за ',EN[b].n+' defeated in ')+fmtTime(G.wkT||G.t)+'!':pct>0?Lg('Сняли ','You took ')+dnum(Math.floor(pct*1000)/10)+Lg('% здоровья. Прокачай заставы — и ещё раз!','% of its health. Upgrade your outposts — and try again!'):Lg('До босса не дошли. Кузница и деревня помогут — и ещё раз!','You didn’t reach the boss. The forge and the village will help — try again!');
  const wv=s=>fmtWeek(s).replace(/^(победа за|урон|won in|damage) /,'');
  showModal('<h3>'+(kill?Lg('Босс недели повержен!','Boss of the Week defeated!'):Lg('Бой с Боссом недели','Boss of the Week battle'))+'</h3>'+(rec?'<p class="sub">'+Lg('🏆 Новый рекорд недели!','🏆 New weekly record!')+'</p>':'')+
    '<div class="say"><img src="'+ic(b)+'" alt=""><div>'+txt+'</div></div>'+
    '<div class="stats"><div><b>'+wv(sc)+'</b>'+(sc>=10000?Lg('победа за','won in'):Lg('урон по боссу','boss damage'))+'</div><div><b>'+wv(W.best)+'</b>'+Lg('лучшее за неделю','best this week')+'</div><div><b>'+G.kills+'</b>'+Lg('одолели','defeated')+'</div></div>'+bestTwHTML()+
    '<div class="card treasury" style="text-align:center"><b>+'+fmtGold(reward)+'</b>'+(prize?'<br><b>'+Lg('Награда недели: +'+fmtGold(prize)+' и +10 мин ⏩','Weekly reward: +'+fmtGold(prize)+' and +10 min ⏩')+'</b>':'')+(bref>=1?'<br><span style="font-size:13px">'+BREF()+fmtBoost(bref)+'</span>':'')+'</div>'+dqNote(dq0)+
    '<div class="btns stick">'+(reward>0&&goldWanted()&&adOk()?'<button class="btn ad" id="rX2">'+Lg('🎬 Удвоить за рекламу: ещё +','🎬 Double for an ad: +')+fmtNum(reward)+'</button>':'')+(LB.ok()&&PLAT!=='vk'?'<button class="btn ghost" id="rWkLb">'+Lg('🏆 Таблица недели','🏆 Weekly leaderboard')+'</button>':'')+
    '<button class="btn big" id="rAgain">'+Lg('Ещё раз','Play again')+'</button><button class="btn ghost" id="rMap">'+Lg('В меню','Menu')+'</button></div>');
  {let x2d=0;const bt=$('rX2'),pay=()=>{x2d=1;S.gold+=reward;ern('ad',reward);META_HK('X2',G,reward);save();if(bt&&bt.parentNode)bt.parentNode.removeChild(bt);};
  adOn('rX2','x2w',()=>showRewarded(()=>{if(x2d)return;pay();toast('+'+fmtGold(reward));},null,
    ()=>{if(x2d)return '';pay();SND.coin();setPills();return Lg('удвоено: +','doubled: +')+fmtGold(reward);}));} /* поздний зачёт (adt): всегда, один раз */
  on('rWkLb',()=>afterAd(kill,()=>{lbSeg='weekly';toMenu('Siege');setTimeout(()=>{const x=$('lbBox');if(x)x.scrollIntoView({block:'center'});},60);}));
  on('rAgain',()=>afterAd(kill,startWeekly));on('rMap',()=>afterAd(kill,()=>toMenu('Siege')));}
/* ---------- итог испытания дня ---------- */
function dchEnd(win,dq0){const D=S.dch||{},R=DCH_RULES.find(r=>r.k===G.rule)||DCH_RULES[0],prize=!!(G.dchPrize&&win);let g=0;
  if(win){S.wins++;dqAdd('win',1);}
  if(G.dchPrize&&D.day===dayKey()){if(win){D.res=1;S.dchN=(S.dchN||0)+1;g=dchGold();S.gold+=g;ern('quest',g);boostAdd(300);}else D.res=2;}
  const bref=boostRefund(win?1:.5);if(win)G.win=true;save();
  showModal('<h3>'+(win?Lg('Испытание пройдено!','Challenge complete!'):Lg('Испытание не далось','Challenge failed'))+'</h3><p class="sub">'+Lg('«'+R.n+'»','“'+R.n+'”')+' · '+CH[G.ci].levels[G.li]+'</p>'+
    '<div class="say"><img src="'+ic('voevoda')+'" alt=""><div>'+(prize?Lg('Вот это воевода! Держи награду.','Now that’s a commander! Here’s your reward.'):win?Lg('Славно! Награда — за первую попытку дня, но умение дороже золота.','Glorious! The reward is for the first try of the day, but skill is worth more than gold.'):G.dchPrize?Lg('Не вышло. Награда была за первую попытку — завтра будет новое испытание.','No luck. The reward was for the first try — a new challenge comes tomorrow.'):Lg('Не вышло. Попробуй построить иначе!','No luck. Try building differently!'))+'</div></div>'+
    '<div class="stats"><div><b>'+G.kills+'</b>'+Lg('одолели','defeated')+'</div><div><b>'+G.leaks+'</b>'+Lg('прорвалось','got through')+'</div><div><b>'+fmtTime(G.t)+'</b>'+Lg('время','time')+'</div></div>'+bestTwHTML()+
    (prize?'<div class="card treasury" style="text-align:center"><b>+'+fmtGold(g)+Lg(' · ⏩ +5 мин',' · ⏩ +5 min')+'</b></div>':'')+(bref>=1?'<p class="sub">'+BREF()+fmtBoost(bref)+'</p>':'')+dqNote(dq0)+
    '<div class="btns stick"><button class="btn big" id="rMap">'+Lg('В меню','Menu')+'</button><button class="btn ghost" id="rAgain">'+Lg('Сыграть ещё (без награды)','Play again (no reward)')+'</button></div>');
  on('rAgain',()=>afterAd(win,startDaily));on('rMap',()=>afterAd(win,()=>toMenu('Siege')));}

/* ================= КУЗНИЦА ================= */
const FGO={};   // какие заставы раскрыты в кузнице (до перезагрузки)
function renderForge(){const el=$('tabForge'),free=starsFree();
  let h='<h2>'+Lg('Кузница','Forge')+'</h2><p class="sub">'+Lg('Звёзды за бои тратятся на вечные улучшения застав. Есть звёзд: <b style="color:var(--gold)">'+free+'</b> из '+starsTotal()+'. Нажми на ступень, чтобы купить — в любом порядке. Сбросить можно бесплатно.','Stars from battles buy permanent outpost upgrades. Stars available: <b style="color:var(--gold)">'+free+'</b> of '+starsTotal()+'. Tap a step to buy it — in any order. You can reset for free.')+'</p>'+powerHTML();
  h+='<div class="g2">';
  /* look1: перекомпоновка под крупный текст — застава сворачивается (заголовок: сколько выковано и можно ли ковать сейчас),
     внутри — пять ступеней строками: название, что даёт, цена. Раскрыта первая застава, где хватает звёзд (дальше — как оставил игрок) */
  if(!FGO.set){FGO.set=1;const f=TW_ORDER.find(t=>FORGE_ORDER[t].some(([k,c])=>forgeCan(t,k)&&c<=free));if(f)FGO[f]=1;}
  for(const t of TW_ORDER){const d=TW[t],u=TW_UNLOCK[t],open=chOpen(u[0])&&(u[0]>0||lvOpen(0,u[1]));const NF=FORGE_ORDER[t].length,own=FORGE_ORDER[t].filter(([k])=>fHas(t,k)).length,canN=FORGE_ORDER[t].filter(([k,c])=>forgeCan(t,k)&&c<=free).length;
    h+='<details class="card fgc" data-fg="'+t+'"'+(FGO[t]?' open':'')+'><summary><img class="ic" src="'+ic('ti_'+t+'_3',112)+'" alt=""'+(open?'':' style="filter:brightness(0) opacity(.4)"')+'><span class="t"><b>'+d.n+'</b><span>'+(own<NF?Lg('Выковано '+own+' из '+NF,'Forged '+own+' of '+NF):Lg('Всё выковано!','All forged!'))+'</span>'+
      '<span class="pips">'+FORGE_ORDER[t].map((q,i)=>'<i class="'+(i<own?'on':'')+'"></i>').join('')+'</span></span><u'+(canN?' class="can"':'')+'>'+(canN?Lg('Ковать','Forge'):own<NF?Lg('Ступени','Steps'):'✓')+'</u></summary>'+
      '<div class="tiers">'+FORGE_ORDER[t].map(([k,c])=>{const f=forgeInfo(t,k),has=fHas(t,k),can=forgeCan(t,k),lk=forgeLocked(k);   // OB:CH: Кузница II — подзаголовок и замок до своей главы
        return (k===FORGE2_FIRST?'<div class="note f2h">'+Lg('Кузница II — ','Forge II — ')+(lk?Lg('откроется после главы «'+CH[FORGE_T[k].lock].name+'»','opens after “'+CH[FORGE_T[k].lock].name+'”'):Lg('медные мастера','copper masters'))+'</div>':'')+
          '<button class="'+(has?'on':can&&c<=free?'can':'')+'" data-t="'+t+'" data-k="'+k+'"><span><b>'+f.n+'</b><small>'+forgeShort(t,k)+'</small></span><i>'+(has?'✓':(can?'★ '+c:'🔒'))+'</i></button>';}).join('')+'</div></details>';}
  h+='</div><h2>'+Lg('Чары и запасы','Spells and supplies')+'</h2><div class="g2">';
  for(const x of FORGE_EXTRA){const n=forgeN(x.k),max=x.cost.length;
    if(x.k==='bul')h+='</div><h2>'+Lg('Кузница III — булатные мастера','Forge III — damascus masters')+'</h2><p class="sub">'+(fxLocked(x)?Lg('Откроется после главы «'+CH[x.lock].name+'»: ступени на все заставы сразу.','Opens after “'+CH[x.lock].name+'”: steps for all outposts at once.'):Lg('Ступени на все заставы сразу.','Steps for all outposts at once.'))+'</p><div class="g2">';   // OB:MERGE Кузница III
    if(fxLocked(x)){h+='<div class="card"><div class="row"><img class="ic" src="'+ic(x.ic)+'" style="filter:brightness(0) opacity(.4)"><div class="t"><b>'+x.n+'</b><span>'+x.d[0]+'</span></div><span class="tag">🔒</span></div></div>';continue;}
    h+='<div class="card"><div class="row"><img class="ic" src="'+ic(x.ic)+'"><div class="t"><b>'+x.n+'</b><span>'+(n<max?Lg('Дальше: ','Next: ')+x.d[n]:Lg('Всё выковано!','All forged!'))+'</span><div class="pips">'+x.cost.map((_,i)=>'<i class="'+(i<n?'on':'')+'"></i>').join('')+'</div></div>'+
      (n<max?'<button class="btn gold" data-f="'+x.k+'" '+(free<x.cost[n]?'disabled':'')+'><img src="'+ic('star',40)+'">'+x.cost[n]+'</button>':'<span class="tag ok">'+Lg('Готово','Done')+'</span>')+'</div></div>';}
  h+='</div>'+(typeof bgsHTML==='function'?bgsHTML():'')+'<button class="btn ghost big" id="fReset" style="margin-top:6px">'+Lg('Сбросить кузницу','Reset the forge')+'</button>';
  el.innerHTML=h;
  for(const d of el.querySelectorAll('[data-fg]'))d.addEventListener('toggle',()=>{FGO[d.getAttribute('data-fg')]=d.open?1:0;});
  for(const b of el.querySelectorAll('[data-k]'))b.onclick=()=>{const t=b.dataset.t,k=b.dataset.k,f=forgeInfo(t,k),c=FORGE_ORDER[t].find(q=>q[0]===k)[1];
    if(fHas(t,k)){toast(f.n+': '+f.d);return;}if(forgeLocked(k)){toast(Lg('Кузница II откроется после главы «'+CH[FORGE_T[k].lock].name+'»','Forge II opens after “'+CH[FORGE_T[k].lock].name+'”'));return;}if(!forgeCan(t,k)){toast(Lg('Сначала «'+FORGE_T[FORGE_T[k].need].n+'»','First “'+FORGE_T[FORGE_T[k].need].n+'”'));return;}
    if(starsFree()<c){toast(f.n+' ('+f.d+Lg(') — нужно звёзд: ',') — stars needed: ')+c);return;}const p0=powerNow(),d0=forgeSnap(t);fT(t)[k]=1;STAT.ev('spend',{k:'f:'+t+'.'+k,c:c,v:'st'});S.forgeT=nowMs();save();SND.up();toast(TW[t].n+': '+forgeDiff(t,d0,f.d)+powerToast(p0));renderForge();setPills();};
  for(const b of el.querySelectorAll('[data-f]'))b.onclick=()=>{const k=b.dataset.f,n=forgeN(k);const x=FORGE_EXTRA.find(q=>q.k===k);const cost=x.cost[n];
    if(starsFree()<cost||fxLocked(x))return;const p0=powerNow();S.forge[k]=n+1;STAT.ev('spend',{k:'fx:'+k+(n+1),c:cost,v:'st'});S.forgeT=nowMs();save();SND.up();toast(x.n+': '+x.d[n]+powerToast(p0));renderForge();setPills();};
  if(typeof endgForgeBind==='function')endgForgeBind(el);   // OB:ENDG богатырские ступени и вход в «Мастерство»
  on('fReset',()=>{if(!starsSpent())return;S.forge={};S.forgeT=nowMs();save();toast(Lg('Кузница сброшена — звёзды вернулись','Forge reset — your stars are back'));renderForge();setPills();});}

/* ---------- boost: видимый рост силы — «было → стало» в кузнице и деревне, число «Сила застав» ---------- */
function forgeShort(t,k){if(FORGE_T[k]&&FORGE_T[k].lock!=null)return forgeShort2(t,k);   // OB:CH: Кузница II
  return k==='dmg1'?Lg('урон +10%','damage +10%'):k==='dmg2'?Lg('урон +15%','damage +15%'):k==='rng'?Lg('дальность +10%','range +10%'):k==='cheap'?Lg('цена −10%','cost −10%'):
  ({arch:Lg('крит 15%','crit 15%'),pushka:Lg('взрыв +25%','blast +25%'),izba:Lg('лужа +1,5 с','pool +1.5 s'),mag:Lg('+1 цель','+1 target'),dub:Lg('оглуш. +0,3 с','stun +0.3 s')})[t];}
// «Сила застав» — одно число, растёт с каждой покупкой в кузнице и деревне (только для наглядности, на бой не влияет)
function powerNow(){let n=100+3*starsSpent();for(const b of BLD)n+=4*(S.village[b.id]||0);return n;}
function powerHTML(){return '<div class="power"><span>'+Lg('⚔ Сила застав','⚔ Outpost power')+'</span><b>'+powerNow()+'</b></div>';}
function powerToast(p0){const p=powerNow();return p>p0?Lg(' · ⚔ сила ',' · ⚔ power ')+p0+' → '+p:'';}
function forgeSnap(t){const q=tstat(t,1,0);return {dmg:q.dmg!=null?q.dmg:q.dps,rng:q.rng,cost:buildCost(t)};}
function forgeDiff(t,a,def){const b=forgeSnap(t),f=v=>dnum(String(Math.round(v*10)/10));
  if(b.dmg!==a.dmg)return Lg('урон ','damage ')+f(a.dmg)+' → '+f(b.dmg);if(b.rng!==a.rng)return Lg('дальность ','range ')+f(a.rng)+' → '+f(b.rng);if(b.cost!==a.cost)return Lg('цена ','cost ')+a.cost+' → '+b.cost;return def;}
// что даст следующий уровень постройки: [подпись, сейчас, будет]
function bldDelta(id,l){const p=n=>n+'%';
  return ({wall:[Lg('жизней в бою','lives per battle'),20+l+3*forgeN('lives'),21+l+3*forgeN('lives')],fair:[Lg('монет на старте','starting coins'),'+'+25*l,'+'+25*(l+1)],
    range:[Lg('урон застав','outpost damage'),'+'+p(4*l),'+'+p(4*l+4)],smith:[Lg('цены застав','outpost prices'),'−'+p(4*l),'−'+p(4*l+4)],herb:[Lg('перезарядка чар','spell cooldown'),'−'+p(8*l),'−'+p(8*l+8)],
    mint:[Lg('казна в час','treasury per hour'),afkRate(),afkRateAt(1,0)],kop:[Lg('казна в час','treasury per hour'),afkRate(),afkRateAt(0,1)],dubl:[Lg('чары сильнее','spells stronger'),'+'+p(10*l),'+'+p(10*l+10)],mel:[Lg('золото за победы','gold for victories'),'+'+p(10*l),'+'+p(10*l+10)],arsn:[Lg('урон застав','outpost damage'),'+'+p(8*l),'+'+p(8*l+8)],barn:[Lg('казна вмещает, ч','treasury holds, h'),afkCapH(),afkCapH()+2]})[id];}

/* ================= ДЕРЕВНЯ ================= */
function giftReady(){return S.runs>0&&nowMs()-(S.gift||0)>4*3600e3;}
// ближайшая постройка, на которую не хватает золота (для подсказок «в момент нужды»)
function nextBld(){let best=null;for(const b of BLD){const l=S.village[b.id]||0;if(l<b.cost.length&&(!best||b.cost[l]<best.c))best={n:b.name,c:b.cost[l]};}return best;}
function needV(){const b=nextBld();return b&&b.c>S.gold?{n:b.n,d:b.c-S.gold}:null;}
function needB(extra){const b=nextBld();return b&&b.c>S.gold&&b.c<=S.gold+extra?b.n:'';}
/* adt: поздний зачёт в деревне. afkTk — последнее «забрать казну» (от какой отметки S.afkT, сколько, ×1/×2; только в памяти).
   «Казна ×2»: казна с той же отметки ещё не взята → забрать ×2; её уже забрали ×1 → доплатить вторую половину (один раз); забрали ×2 другим роликом → ничего */
let afkTk=null;
function afkLate(t0){if(S.afkT===t0){const g=afkGold();if(g<=0)return '';afkTk={t:t0,g:g,m:2};S.gold+=g*2;ern('chest',g);ern('ad',g);S.afkT=nowMs();save();SND.coin();vilRe();return Lg('казна ×2: +','treasury ×2: +')+fmtGold(g*2);}
  if(afkTk&&afkTk.t===t0&&afkTk.m===1){afkTk.m=2;S.gold+=afkTk.g;ern('ad',afkTk.g);save();SND.coin();vilRe();return Lg('казна ×2, доплата: +','treasury ×2, the rest: +')+fmtGold(afkTk.g);}
  return '';}
/* перерисовать деревню после поздней награды — только если она на экране и окна нет */
function vilRe(){setPills();if(!G&&curTab==='Village'&&!$('modal').classList.contains('on'))renderVillage();}
function renderVillage(){const el=$('tabVillage');const giftAmt=giftGold();
  let h='<h2>'+Lg('Деревня','Village')+'</h2><p class="sub">'+Lg('Золото из боёв тратим тут: постройки усиливают заставу во всех боях.','Spend battle gold here: buildings make your outposts stronger in every battle.')+'</p>'+powerHTML()+'<canvas id="vilCv" class="vilcv" aria-label="'+Lg('Твоя деревня','Your village')+'"></canvas>';
  {const g=afkGold(),cap=afkCapH(),h2=Math.max(0,Math.min(cap,(nowMs()-S.afkT)/3600e3));
    h+='<div class="card treasury"><div class="row"><img class="ic" src="'+ic('ingot')+'"><div class="t"><b>'+Lg('Казна: ','Treasury: ')+fmtGold(g)+'</b><span>'+Lg('Копится, пока тебя нет: '+afkRate()+' в час, вмещает '+cap+' ч','Fills up while you’re away: '+afkRate()+' per hour, holds '+cap+' h')+'</span><div class="bar"><i style="width:'+Math.round(h2/cap*100)+'%"></i></div></div>'+
      (g>=10?'<button class="btn gold" id="afkTake">'+Lg('Забрать','Collect')+'</button>':'')+'</div></div>';}
  h+='<div class="blds rows">';
  for(const b of BLD){const l=S.village[b.id]||0,max=b.cost.length,cost=b.cost[l];
    if(b.ch!=null&&!S.stars[b.ch+'-5']){h+='<div class="card bld brow"><img src="'+ic(b.ic,112)+'" alt="" style="filter:grayscale(1) opacity(.5)"><div class="t"><b>'+b.name+'</b><span>'+b.about+'</span><em class="delta">'+Lg('🔒 Откроется после главы «'+CH[b.ch].name+'»','🔒 Opens after “'+CH[b.ch].name+'”')+'</em></div></div>';continue;}   // OB:CH: постройка новой темы
    const dl=l<max?bldDelta(b.id,l):null;h+='<div class="card bld brow'+(l?' has':'')+'"><img src="'+ic(b.ic,112)+'" alt=""><div class="t"><b>'+b.name+'</b><span>'+b.about+'</span>'+(dl?'<em class="delta">'+dl[0]+': '+dl[1]+' → <b>'+dl[2]+'</b></em>':'')+
      '<div class="pips">'+Array.from({length:max},(_,i)=>'<i class="'+(i<l?'on':'')+'"></i>').join('')+'</div></div>'+
      (l>=max?'<span class="tag ok">'+Lg('Готово','Done')+'</span>':'<button class="btn gold" data-b="'+b.id+'" '+(S.gold<cost?'disabled':'')+'><img src="'+ic('ingot',40)+'">'+fmtNum(cost)+'</button>')+'</div>';}
  h+='</div>';
  h+=bannersHTML();
  h+=cosmeticsHTML();
  // все предложения за рекламу — одной карточкой ниже построек; за золото — только пока золоту есть куда идти (goldWanted)
  /* OB:META1 (07-stats п.6, 03-meta §6): вечные «Казна ×2», «+2 часа казны» и «Гостинец Яги» за рекламу убраны — их жали в ~1 % показов.
     Казна ×2 за ролик — теперь один раз при входе, в окне «Пока тебя не было…» (js/meta-ret.js). Тут осталось только ускорение за ролик */
  const offers=[];
  if(adOk())offers.push('<button class="btn ad" id="vBoost">'+Lg('🎬 +10 мин ускорения за рекламу','🎬 +10 min of speed-up for an ad')+'</button>');
  if(offers.length)h+='<h2>'+Lg('Ускорение','Speed-up')+'</h2><div class="card gift"><div class="row" style="margin-bottom:8px"><img class="ic" src="'+ic('tetka')+'"><div class="t"><b>'+Lg('По желанию — за короткую рекламу','Optional — for a short ad')+'</b><span>'+
    Lg('Реклама не обязательна — всё можно заработать в боях.','Ads are optional — you can earn everything in battle.')+'</span></div></div><div class="btns" style="margin-top:0">'+offers.join('')+'</div></div>';
  el.innerHTML=h;
  {const c=$('vilCv');if(c)drawVillage(c,c.clientWidth||Math.min(520,el.clientWidth||340),Math.round(Math.min(170,Math.max(120,(c.clientWidth||340)*.36))));}
  cosmeticsBind();bannersBind(el);META_HK('VIL',el); // OB:META1 розетка меты: своя карточка в деревне
  const takeAfk=m=>{const g=afkGold();if(g<=0)return;afkTk={t:S.afkT,g:g,m:m};S.gold+=g*m;ern('chest',g);ern('ad',g*(m-1));S.afkT=nowMs();save();SND.coin();toast('+'+fmtGold(g*m)+Lg(' из казны',' from the treasury'));renderVillage();setPills();};
  on('vBoost',()=>openBoostOffer());
  on('afkTake',()=>takeAfk(1)); // OB:META1 казна ×2 / +2 часа / гостинец за рекламу убраны из деревни
  for(const b of el.querySelectorAll('[data-b]'))b.onclick=()=>{const bd=BLD.find(x=>x.id===b.dataset.b),l=S.village[bd.id]||0,cost=bd.cost[l];if(S.gold<cost)return;
    const dl=bldDelta(bd.id,l),p0=powerNow();S.gold-=cost;STAT.ev('spend',{k:'b:'+bd.id+(l+1),c:cost});S.village[bd.id]=l+1;save();SND.build();renderVillage();setPills();vilAnim(bd.id,bd.name+(l?': '+lvLbl(l+1):Lg(' построен'+({wall:'',herb:'а',range:'о',smith:'а',fair:'а',kop:'а',mel:'а'}[bd.id]||'')+'!',' built!')));
    toast(bd.name+' — '+dl[0]+': '+dl[1]+' → '+dl[2]+powerToast(p0));};}
// купил постройку — она «вырастает» на картинке деревни с искрами (вместо сухого тоста); картинка — сверху вкладки
function vilAnim(id,txt){const c=$('vilCv');if(!c){toast(txt);return;}const W=c.clientWidth,H=parseFloat(c.style.height)||c.clientHeight,t0=performance.now();
  if(c.getBoundingClientRect().bottom<60)c.scrollIntoView({block:'nearest'});
  const f=t=>{if(!c.isConnected)return;const q=Math.min(1,(t-t0)/1100);drawVillage(c,W,H,{id,q,txt});if(q<1)requestAnimationFrame(f);else drawVillage(c,W,H);};requestAnimationFrame(f);}

/* ---------- облики застав и украшения деревни (только внешний вид; открываются, когда деревня отстроена) ---------- */
function fbCard(){if(!skinFb()&&!(typeof payHere==='function'&&payHere()&&PAY.item('skins_firebird')))return '';
  const on=TW_ORDER.some(t=>skinOf(t)==='firebird');
  return '<div class="card"><div class="row"><img class="ic" src="'+ic('ti_arch_3~firebird',112)+'" alt=""><div class="t"><b>'+Lg('🔥 Облик «Жар-птица»','🔥 “Firebird” look')+'</b><span>'+Lg('Огненные перья на всех заставах. Только вид — сила та же.','Fiery feathers on every outpost. Looks only — same strength.')+'</span></div></div>'+
    (skinFb()?'<button class="btn" id="fbAll" style="width:100%;margin-top:8px">'+(on?Lg('Снять со всех застав','Remove from all outposts'):Lg('Надеть на все заставы','Put on all outposts'))+'</button>':payHtml(['skins_firebird']))+'</div>';}
// OB:META1 облики — награды (вход, праздники): какие показывать роду заставы t — все, кроме праздничных, которых нет и праздник не идёт
function skinsVis(t){return SKINS.filter(k=>!k.fest||S.skins[t+'.'+k.id]||typeof FEST!=='undefined'&&FEST.on(k.fest));}
function cosmeticsHTML(){
  if(!vilDone()){let n=0;for(const b of BLD)n+=b.cost.length-(S.village[b.id]||0);
    return fbCard()+'<div class="card" style="text-align:center"><b>'+Lg('🎨 Украшения деревни','🎨 Village decorations')+'</b><br><span class="note">'+Lg('Украшения и «Золочёный» облик за золото откроются, когда деревня будет отстроена: осталось '+n+' '+plural(n,'улучшение','улучшения','улучшений')+'. Только для красоты — сил не прибавляют.','Decorations and the “Gilded” look for gold unlock when the village is fully built: '+n+' '+(n===1?'upgrade':'upgrades')+' to go. Just for beauty — they add no strength.')+'</span></div>'+skinsHTML();}   // OB:SLAVA облики — награды, видны и до полной деревни
  let h='<h2>'+Lg('Украшения деревни','Village decorations')+'</h2><p class="sub">'+Lg('Только для красоты — видно на картинке деревни.','Just for beauty — you’ll see them in the village picture.')+'</p><div class="blds">';
  for(const d of DECO){const has=S.deco[d.id];
    h+='<div class="card bld'+(has?' has':'')+'"><img src="'+ic('dc_'+d.id,112)+'" alt=""><b>'+d.n+'</b>'+(has?'<span class="tag ok">'+Lg('Стоит','Built')+'</span>':'<button class="btn gold" data-dc="'+d.id+'" '+(S.gold<d.cost?'disabled':'')+'><img src="'+ic('ingot',40)+'">'+fmtNum(d.cost)+'</button>')+'</div>';}
  return h+'</div>'+skinsHTML();}
// OB:META1+SLAVA облики застав — отдельным блоком (награды: вход, праздники, Слава — data.js SKINS.get/fame)
function skinsHTML(){if(!S.wins&&!TW_ORDER.some(t=>SKINS.some(k=>S.skins[t+'.'+k.id])))return '';let h='<h2>'+Lg('Облики застав','Outpost looks')+'</h2><p class="sub">'+Lg('Наряд для всех застав одного рода — в бою и на значках. Сила та же. Облики — награды за Славу воеводы, вход и праздники.','An outfit for every outpost of one kind — in battle and on the icons. Same strength. Looks are rewards for the Commander’s Fame, logins and holidays.')+'</p>';
  for(const t of TW_ORDER){const cur=skinOf(t),vs=skinsVis(t),own=vs.filter(k=>S.skins[t+'.'+k.id]).length;
    h+='<div class="card"><div class="row"><img class="ic" src="'+ic('ti_'+t+'_3'+(cur?'~'+cur:''),112)+'" alt=""><div class="t"><b>'+TW[t].n+'</b><span>'+(cur?Lg('Облик: ','Look: ')+skinName(cur):Lg('Обычный облик','Standard look'))+Lg(' · есть ',' · owned ')+own+Lg(' из ',' of ')+vs.length+'</span></div><button class="btn" data-sk="'+t+'">'+Lg('Выбрать','Choose')+'</button></div></div>';}
  return h;}
function cosmeticsBind(){
  const fa=$('fbAll');if(fa)fa.onclick=()=>{SND.click();const on=TW_ORDER.some(t=>skinOf(t)==='firebird');for(const t of TW_ORDER)if(on){if(S.skin[t]==='firebird')S.skin[t]='';}else S.skin[t]='firebird';save();renderVillage();};
  if(typeof PAY!=='undefined'&&PAY.on){payPl='vil';PAY.bind($('tabVillage'));}
  for(const b of document.querySelectorAll('[data-dc]'))b.onclick=()=>{const d=DECO.find(x=>x.id===b.dataset.dc);if(!d||S.deco[d.id]||S.gold<d.cost)return;
    S.gold-=d.cost;STAT.ev('spend',{k:'d:'+d.id,c:d.cost});S.deco[d.id]=1;save();SND.build();toast(d.n+Lg(' — красота!',' — lovely!'));renderVillage();setPills();};
  for(const b of document.querySelectorAll('[data-sk]'))b.onclick=()=>{SND.click();openSkins(b.dataset.sk);};}
function openSkins(t){STAT.screen('skins');
  const cur=skinOf(t),opts=[{id:'',n:Lg('Обычный','Standard'),about:Lg('как построили','as built'),cost:0}].concat(skinsVis(t)),fb=skinFb()||!!S.skins[t+'.firebird']||typeof payHere==='function'&&payHere()&&!!PAY.item('skins_firebird');   /* ob2-LAVKA: Жар-птица на один род (узелок) */
  if(fb)opts.push(SKIN_FB);
  showModal('<h3>'+TW[t].n+Lg(': облик',': look')+'</h3><p class="sub">'+Lg('Только внешний вид: сила заставы не меняется. Есть у тебя: ','Looks only: the outpost’s strength doesn’t change. You have: ')+fmtGold(S.gold)+'.</p><div class="blds">'+
    opts.map(k=>{const has=!k.id||(k===SKIN_FB?skinFb()||!!S.skins[t+'.firebird']:S.skins[t+'.'+k.id]),on=k.id===cur;
      if(k===SKIN_FB&&!has)return '<div class="card bld pv"><img src="'+ic('ti_'+t+'_3~firebird',112)+'" alt=""><b>'+k.n+'</b><span>'+k.about+Lg(' — покупка',' — purchase')+'</span>'+payHtml(['skins_firebird'])+'</div>';
      return '<div class="card bld pv'+(on?' has':'')+'"><img src="'+ic('ti_'+t+'_3'+(k.id?'~'+k.id:''),112)+'" alt=""><b>'+k.n+'</b><span>'+k.about+'</span>'+
        (on?'<span class="tag ok">'+Lg('Надет','On')+'</span>':has?'<button class="btn" data-sw="'+k.id+'">'+Lg('Надеть','Wear')+'</button>':k.cost&&!k.get&&vilDone()?'<button class="btn gold" data-sb="'+k.id+'" '+(S.gold<k.cost?'disabled':'')+'><img src="'+ic('ingot',40)+'">'+fmtNum(k.cost)+'</button>':'<span class="note">🎁 '+skinHow(k)+(k.cost&&!k.get?Lg(' или за золото — когда деревня отстроена',' or for gold — once the village is fully built'):'')+'</span>')+'</div>';}).join('')+   // OB:META1+SLAVA облики-награды (вход/праздник/Слава) не продаются; «Золочёный» — ещё и за золото
    '</div><div class="btns"><button class="btn ghost" id="skClose">'+Lg('Закрыть','Close')+'</button></div>');
  for(const b of document.querySelectorAll('[data-sw]'))b.onclick=()=>{SND.click();S.skin[t]=b.dataset.sw;save();openSkins(t);renderVillage();};
  for(const b of document.querySelectorAll('[data-sb]'))b.onclick=()=>{const k=SKINS.find(x=>x.id===b.dataset.sb);if(!k||k.get||S.gold<k.cost)return; // OB:META1 облики-награды не продаются
    S.gold-=k.cost;STAT.ev('spend',{k:'s:'+t+'.'+k.id,c:k.cost});S.skins[t+'.'+k.id]=1;S.skin[t]=k.id;save();SND.up();toast(TW[t].n+Lg(': облик «'+k.n+'»',': “'+k.n+'” look'));openSkins(t);renderVillage();setPills();};
  on('skClose',()=>{hideModal();renderVillage();});
  if(typeof PAY!=='undefined'&&PAY.on){payPl='skin';PAY.bind($('mBody'));PAY.re=()=>openSkins(t);}}

/* ================= ИСПЫТАНИЯ: Босс недели, испытание дня, осада, летопись ================= */
let lbSeg='weekly';
function wkMine(){const w=weekNo();return S.wk&&S.wk.w===w?S.wk:{w,best:0,got:0,runs:0};}
// доля летучих (по здоровью) на уровне — «Без стрельцов» только там, где колдун справится
function flyShare(c,l){let f=0,t=0;for(const w of mkWaves(c,l))for(const g of w.g){const d=EN[g.t],h=d.hp*g.n;t+=h;if(d.fly)f+=h;}return t?f/t:0;}
function magAt(c,l){const u=TW_UNLOCK.mag;return c>u[0]||(c===u[0]&&l>=u[1]);}
// испытание дня выбираем один раз в день и запоминаем: иначе после новой победы оно поменялось бы посреди дня
function dchToday(){const d=dayKey();if(S.dch&&S.dch.day===d)return S.dch;
  const done=Object.keys(S.stars).filter(k=>{if(!S.stars[k]||!/^\d+-\d+$/.test(k))return false;const q=k.split('-').map(Number);return dchLevelOk(q[0],q[1]);}).sort();if(!done.length)return null;
  const R=mulberry(+d.replace(/-/g,'')*7+3);let pick0=null;
  for(let n=0;n<40&&!pick0;n++){const k=done[Math.floor(R()*done.length)],cl=k.split('-').map(Number),r=DCH_RULES[Math.floor(R()*DCH_RULES.length)];
    if(r.need==='star3'&&S.stars[k]<3)continue;if(r.need==='mag'&&(!magAt(cl[0],cl[1])||flyShare(cl[0],cl[1])>.25))continue;pick0={c:cl[0],l:cl[1],rule:r.k};}
  S.dch=Object.assign({day:d,res:0,tried:0},pick0||{c:0,l:0,rule:'nospell'});save();return S.dch;}
function eventsReady(){if(!S.stars['0-5'])return false;const D=S.dch&&S.dch.day===dayKey()?S.dch:null;return !wkMine().runs||!D||!D.tried;}
function startWeekly(){hideModal();if(G&&!G.win&&!G.over){boostRefund(.5);save();}newBattle({week:weekNo()});enterBattle();
  if(!S.introSeen.wk){S.introSeen.wk=1;save();voice(Lg('Босс недели! '+EN[CH[G.ci].boss].n+' ведёт войско. В 9-й волне — сам босс, в 2,5 раза крепче обычного. Кто одолеет быстрее — того в летопись!','Boss of the Week! '+EN[CH[G.ci].boss].n+' leads the army. Wave 9 brings the boss himself, 2.5 times tougher than usual. The fastest victory goes into the chronicle!'),VOEV(),'voevoda',9);}}
function startDaily(){const D=dchToday();if(!D)return;hideModal();if(G&&!G.win&&!G.over){boostRefund(.5);save();}
  const prize=!D.tried&&!D.res;newBattle({ci:D.c,li:D.l,rule:D.rule});G.dchPrize=prize;enterBattle();
  const R=DCH_RULES.find(r=>r.k===D.rule)||DCH_RULES[0];voice(Lg('Испытание дня: «'+R.n+'». ','Daily challenge: “'+R.n+'”. ')+R.d,VOEV(),'voevoda',7);}
function renderSiege(){const el=$('tabSiege'),open=!!S.stars['0-5'];
  // Босс недели
  const w=weekNo(),wc=weekCh(w),wb=CH[wc].boss,m=wkMine(),lh=weekLeftH(),left=lh>=24?Math.floor(lh/24)+Lg(' дн. ','d ')+(lh%24)+Lg(' ч','h'):lh+Lg(' ч','h');
  const lockBtn='<button class="btn big" disabled>'+Lg('🔒 Освободи ','🔒 Free the ')+CH[0].name+'</button>';
  let h='<div class="g2"><div><h2>'+Lg('Босс недели','Boss of the Week')+'</h2><div class="card"><div class="row"><img class="ic" src="'+ic(wb)+'" alt=""><div class="t"><b>'+EN[wb].n+'</b><span>'+CH[wc].name+Lg('. 9 волн, в последней — сам босс, в 2,5 раза крепче обычного. Одолей быстрее всех — или сними побольше здоровья. Новый босс через ','. 9 waves, the last one brings the boss himself, 2.5 times tougher than usual. Win the fastest — or take off as much health as you can. New boss in ')+left+'.</span></div></div>'+
    '<div class="stats"><div><b>'+(m.best?fmtWeek(m.best).replace(/^(победа за|урон|won in|damage) /,''):'—')+'</b>'+(m.best>=10000?Lg('победа за','won in'):Lg('лучшее','best'))+'</div><div><b>'+m.runs+'</b>'+plw(m.runs,'попытка','попытки','попыток','try','tries')+'</div><div><b>'+(m.got?'✓':'+'+fmtNum(weekReward()))+'</b>'+(m.got?Lg('награда взята','reward taken'):Lg('за победу','for a win'))+'</div></div>'+
    '<div class="btns" style="margin-top:0">'+(open?'<button class="btn big" id="wkGo">'+swordImg()+Lg(' Сразиться',' Fight')+'</button>':lockBtn)+'</div></div>';
  // испытание дня
  const D=open?dchToday():null;
  if(D){const R=DCH_RULES.find(r=>r.k===D.rule)||DCH_RULES[0],ch=CH[D.c],en=levelEnemies(D.c,D.l);
    h+='</div><div><h2>'+Lg('Испытание дня','Daily challenge')+'</h2><div class="card"><div class="row"><img class="ic" src="'+ic(EN[en[en.length-1]].art||en[en.length-1])+'" alt=""><div class="t"><b>'+Lg('«'+R.n+'»','“'+R.n+'”')+' · '+ch.levels[D.l]+'</b><span>'+R.d+Lg(' Глава '+(D.c+1)+', уровень '+(D.l+1)+'.',' Chapter '+(D.c+1)+', level '+(D.l+1)+'.')+'</span></div></div>'+
      '<p class="sub" style="margin:8px 2px 0">'+(D.res===1?Lg('✅ Пройдено! Новое испытание — завтра.','✅ Complete! A new challenge comes tomorrow.'):D.tried?Lg('Награда была за первую попытку — завтра новое испытание. Сыграть можно для себя.','The reward was for the first try — a new challenge comes tomorrow. You can still play for fun.'):Lg('Награда за победу с первой попытки: +'+fmtGold(dchGold())+' и +5 мин ⏩','Reward for winning on the first try: +'+fmtGold(dchGold())+' and +5 min ⏩'))+'</p>'+
      '<div class="btns">'+(D.tried?'<button class="btn ghost big" id="dchGo">'+Lg('Сыграть для себя','Play for fun')+'</button>':'<button class="btn big" id="dchGo">'+swordImg()+Lg(' Принять вызов',' Accept the challenge')+'</button>')+'</div></div>';}
  h+='</div><div><h2>'+Lg('Бесконечная осада','Endless siege')+'</h2><p class="sub">'+Lg('Калинов мост. Нечисть идёт без конца, с каждой волной злее, каждые 10 волн — босс. Сколько продержишься?','Kalinov Bridge. Monsters keep coming, each wave nastier, a boss every 10 waves. How long can you hold?')+'</p>';
  h+='<div class="card"><div class="row"><img class="ic" src="'+ic('b_siege')+'" alt=""><div class="t"><b>'+Lg('Рекорд: ','Record: ')+(S.endBest||0)+' '+plw(S.endBest||0,'волна','волны','волн','wave','waves')+'</b><span>'+Lg('Золото за каждую волну. Жизни, кузница и деревня работают и тут.','Gold for every wave. Lives, the forge and the village work here too.')+'</span></div></div>'+
    '<div class="btns">'+(open?'<button class="btn big" id="endGo">'+swordImg()+Lg(' На Калинов мост',' To Kalinov Bridge')+'</button>':lockBtn)+'</div></div>';
  const crowns=difStarsN('s'),hells=difStarsN('h');   // OB:DIF звёзды ⚔/🔥 (короны «Богатырской» перенесены в Сложный)
  h+='</div><div><h2>'+Lg('Летопись','Chronicle')+'</h2><div class="stats"><div><b>'+starsTotal()+'</b>'+Lg('звёзд','stars')+'</div><div><b>'+fmtNum(S.kills)+'</b>'+Lg('нечисти','monsters')+'</div><div><b>'+S.wins+'</b>'+Lg('побед','wins')+'</div>'+(crowns?'<div><b>⚔ '+crowns+'</b>'+Lg('звёзд Сложного','Hard stars')+'</div>':'')+(hells?'<div><b>🔥 '+hells+'</b>'+Lg('звёзд Адского','Hell stars')+'</div>':'')+(S.dchN?'<div><b>'+S.dchN+'</b>'+Lg(plural(S.dchN,'испытание','испытания','испытаний')+' дня',S.dchN===1?'daily challenge':'daily challenges')+'</div>':'')+'</div>'+chronicleBtns()+'</div></div>';
  if(PLAT==='vk'&&LB.vkOk()){h+='<h2>Рекорды друзей</h2><div class="card"><p class="sub" style="margin:0 0 8px">Кто из друзей дольше держит Калинов мост?</p><button class="btn ghost big" id="vkLb">🏆 Таблица друзей</button></div>';}
  if(PLAT!=='vk'){h+='<h2>'+Lg('Рекорды Руси','Records of Rus')+'</h2>'+(LB.ok()?'<div class="seg"><button data-lb="weekly" class="'+(lbSeg==='weekly'?'on':'')+'">'+Lg('Босс недели','Boss of the Week')+'</button><button data-lb="endless" class="'+(lbSeg==='endless'?'on':'')+'">'+Lg('Осада','Siege')+'</button></div>':'')+
    '<div class="card" id="lbBox"><p class="sub" style="margin:0">'+(LB.ok()?Lg('Загружаем…','Loading…'):Lg('Общая таблица рекордов работает в Яндекс Играх.','The shared leaderboard works on Yandex Games.'))+'</p></div>';}
  el.innerHTML=h;META_HK('SIEGE',el);achAfter();on('endGo',startEndless); // OB:META1 крючок SIEGE — своя карточка во вкладке «Испытания»
 on('wkGo',startWeekly);on('dchGo',startDaily);on('vkLb',()=>LB.vkFriends(S.endBest||0));chronicleBind();
  for(const b of el.querySelectorAll('[data-lb]'))b.onclick=()=>{SND.click();lbSeg=b.dataset.lb;for(const x of el.querySelectorAll('[data-lb]'))x.classList.toggle('on',x===b);loadLB();};
  if(LB.ok()&&PLAT!=='vk')loadLB();}
const esc=t=>String(t==null?'':t).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
function loadLB(){const name=lbSeg,wn=weekNo(),box0=$('lbBox');if(!box0)return;box0.innerHTML='<p class="sub" style="margin:0">'+Lg('Загружаем…','Loading…')+'</p>';
  LB.get(name).then(r=>{const box=$('lbBox');if(!box||lbSeg!==name)return;let es=(r&&r.entries)||[];
    // таблица недели — одна на все недели: показываем только записи этой недели (счёт = неделя×100000 + очки)
    if(name==='weekly')es=es.filter(e=>Math.floor(e.score/WEEK_SCORE)===wn);
    const val=e=>name==='weekly'?fmtWeek(e.score):fmtNum(e.score);
    box.innerHTML=(es.length?es.map(e=>'<div class="lbrow'+(r.userRank===e.rank?' me':'')+'"><b>'+e.rank+'</b><span>'+esc((e.player&&e.player.publicName)||Lg('Воевода','Commander'))+'</span>'+val(e)+'</div>').join(''):'<p class="sub" style="margin:0">'+Lg('Пока пусто — будь первым!','Empty so far — be the first!')+'</p>')+
      (LB.authed()?'':'<button class="btn ghost" id="lbIn" style="margin-top:8px">'+Lg('Войти, чтобы попасть в таблицу','Sign in to get on the leaderboard')+'</button>');
    on('lbIn',async()=>{if(await LB.login()){LB.set('endless',S.endBest);const W=wkMine();if(W.best)LB.set('weekly',wn*WEEK_SCORE+W.best);renderSiege();}});});}
// кнопки книги нечисти и достижений (под летописью)
function chronicleBtns(){return typeof openBook==='function'?'<div class="btns h" style="margin-top:0"><button class="btn ghost" id="bookBtn">'+Lg('📖 Книга нечисти','📖 Monster book')+'</button><button class="btn ghost" id="achBtn">'+Lg('🏆 Достижения','🏆 Achievements')+'</button></div>':'';}
function chronicleBind(){if(typeof openBook==='function'){on('bookBtn',openBook);on('achBtn',openAch);}}
/* ---------- достижения ---------- */
function achCheck(){const got=[];for(const a of ACH){if(S.ach[a.id])continue;let v=0;try{v=a.v();}catch(e){}if(v>=a.goal){S.ach[a.id]=1;S.gold+=a.r;ern('quest',a.r);got.push(a);}}if(got.length){save();setPills();}return got;}
function achAfter(){const got=achCheck();if(!got.length)return;const g=got.reduce((x,a)=>x+a.r,0);
  setTimeout(()=>{SND.star(2);toast('🏆 '+(got.length===1?Lg('Достижение «'+got[0].n+'»','Achievement “'+got[0].n+'”'):Lg('Достижения: ','Achievements: ')+got.length)+' — +'+fmtGold(g));},1400);}
function openAch(){STAT.screen('ach');const n=ACH.filter(a=>S.ach[a.id]).length,list=ACH.slice().sort((a,b)=>(S.ach[a.id]?1:0)-(S.ach[b.id]?1:0));
  let h='<h3>'+Lg('🏆 Достижения','🏆 Achievements')+'</h3><p class="sub">'+Lg('Получено '+n+' из '+ACH.length+'. Награда — золото, приходит сразу.','Earned '+n+' of '+ACH.length+'. The reward is gold, paid right away.')+'</p>';
  for(const a of list){const got=!!S.ach[a.id];let v=0;try{v=Math.min(a.v(),a.goal);}catch(e){}
    h+='<div class="card ach'+(got?' got':'')+'"><div class="t"><b>'+(got?'✅ ':'')+a.n+'</b><span>'+a.d+Lg(' · награда ',' · reward ')+fmtGold(a.r)+'</span>'+
      (got||a.goal===1?'':'<div class="bar"><i style="width:'+Math.round(v/a.goal*100)+'%"></i></div><span>'+fmtNum(v)+' / '+fmtNum(a.goal)+'</span>')+'</div></div>';}
  showModal(h+'<div class="btns stick"><button class="btn big" id="achOk">'+Lg('Закрыть','Close')+'</button></div>');on('achOk',hideModal);}
/* ---------- Книга нечисти ---------- */
function bookStars(id){const n=(S.bk||{})[id]||0,t=EN[id].boss||id==='egg'?[1,5,20]:[10,100,1000];return t.filter(x=>n>=x).length;}
function openBook(){STAT.screen('book');const n=BOOK.filter(bookKnown).length;
  let h='<h3>'+Lg('📖 Книга нечисти','📖 Monster book')+'</h3><p class="sub">'+Lg('Встретил в бою — записано в книгу. Открыто '+n+' из '+BOOK.length+'. Звёзды — за число одолённых. Нажми на картинку.','Meet it in battle — and it goes into the book. Discovered '+n+' of '+BOOK.length+'. Stars are for how many you defeat. Tap a picture.')+'</p>';
  for(const [title,list] of[[Lg('Нечисть','Monsters'),BOOK.filter(id=>!EN[id].boss&&id!=='egg')],[Lg('Боссы','Bosses'),BOOK.filter(id=>EN[id].boss||id==='egg')]]){
    h+='<div style="font-weight:900;margin:8px 2px 4px;color:#ffe7a0">'+title+'</div><div class="bgrid">';
    for(const id of list){const k=bookKnown(id),st=bookStars(id);
      h+='<button class="bcell'+(k?'':' lock')+'" data-bi="'+id+'"><img src="'+ic(EN[id].art||id,96)+'" alt=""><b>'+(k?EN[id].n:'???')+'</b>'+(k?'<i>'+'★'.repeat(st)+'<u>'+'★'.repeat(3-st)+'</u></i>':'')+'</button>';}
    h+='</div>';}
  showModal(h+'<div class="btns stick"><button class="btn big" id="bkOk">'+Lg('Закрыть книгу','Close the book')+'</button></div>');on('bkOk',hideModal);
  for(const b of document.querySelectorAll('[data-bi]'))b.onclick=()=>{SND.click();openBeast(b.dataset.bi);};}
function openBeast(id){const d=EN[id],k=bookKnown(id),n=(S.bk||{})[id]||0,boss=d.boss||id==='egg';
  const spd=d.spd===0?Lg('не ходит','doesn’t'):d.spd<30?Lg('медленно','slowly'):d.spd<45?Lg('не спеша','steadily'):d.spd<60?Lg('шустро','briskly'):Lg('очень быстро','very fast');
  const goal=(boss?[1,5,20]:[10,100,1000]).find(x=>n<x);
  let h='<div class="beast'+(k?'':' lock')+'"><img src="'+ic(d.art||id,200)+'" alt=""></div><h3>'+(k?d.n:Lg('Неведомая нечисть','Unknown monster'))+'</h3>';
  if(k){h+='<p class="sub" style="color:#e8e4f4">'+(LORE[id]||d.about)+'</p><div class="stats"><div><b>'+fmtNum(n)+'</b>'+Lg('одолено','defeated')+'</div><div><b>'+fmtNum(d.hp)+'</b>'+Lg('здоровье (глава 1)','health (chapter 1)')+'</div><div><b style="font-size:15px">'+spd+'</b>'+Lg('ходит','moves')+'</div></div>'+
      '<div class="card"><b style="color:#ffe7a0">'+Lg('Что умеет','What it does')+'</b><br>'+d.about+'<br><b style="color:#ffe7a0">'+Lg('Совет воеводы','Commander’s tip')+'</b><br>'+bookTip(id)+'</div>'+
      '<p class="sub">'+Lg('Где водится: ','Found in: ')+bookWhere(id)+'. '+(goal?Lg('До следующей звезды: одолей ещё '+fmtNum(goal-n)+'.','Next star: defeat '+fmtNum(goal-n)+' more.'):Lg('Все три звезды — нечисть тебя боится!','All three stars — the monsters fear you!'))+'</p>';}
  else h+='<p class="sub">'+Lg('Эта нечисть тебе ещё не встречалась. Говорят, водится здесь: ','You haven’t met this monster yet. Rumor has it, it lives here: ')+bookWhere(id)+'.</p>';
  showModal(h+'<div class="btns stick"><button class="btn big" id="bstBack">'+Lg('К книге','Back to the book')+'</button></div>');on('bstBack',openBook);}

/* ================= настройки ================= */
// VK: друзья, избранное, сообщество, «Ещё игры» (модуль SOC); наград нет (правила VK 2.6.2)
function openSocial(){if(!SOC.ok()){openSettings();return;}STAT.screen('social');
  showModal('<h3>'+(OK?'Друзья':'Друзья и игры')+'</h3>'+SOC.settingsHtml()+'<div class="btns"><button class="btn ghost" id="socBack">← Назад</button></div>');
  SOC.bind($('mBody'),openSocial);on('socBack',openSettings);socStat();}
// STAT: какие соц-кнопки жмут (модуль SOC не трогаем — слушаем клики рядом; «Ещё игры» перерисовывает окно — навешиваем снова)
function socStat(){for(const b of $('mBody').querySelectorAll('[data-soc],[data-g]'))b.addEventListener('click',()=>{const k=b.getAttribute('data-soc');
  STAT.ev('mod',{m:'soc',a:k?k:'app'});if(k==='more')setTimeout(socStat,50);});}
function updMore(){const b=$('btnMore');if(b){const m=SOC.can('more');b.style.display=m?'':'none';b.parentNode.classList.toggle('more',m);hdrFit();}}   // .more — в шапке четыре кнопки (на 320 px название уступает им место)
function openSettings(){STAT.screen('settings');const oo=v=>v?Lg('Вкл','On'):Lg('Выкл','Off');showModal('<h3>'+Lg('Настройки','Settings')+'</h3>'+
  // OB-ERR 17.10: в ОК «Поддержка» — сразу под заголовком (на m.ok.ru экран бывает ниже 600 px — внизу окна её было не видно без прокрутки)
  (OK&&OK_GROUP_LINK?'<p class="sub" id="sSup" style="margin:4px 0 10px"><b>'+Lg('Поддержка.','Support.')+'</b> '+Lg('Вопросы и пожелания — в группе «Игры во дворе» в Одноклассниках.','Questions and feedback — in the “Yard Games” group on OK.')+'<br><a class="btn ghost" id="sGrp" href="'+OK_GROUP_LINK+'" target="_blank" rel="noopener" style="display:inline-flex;margin-top:8px;text-decoration:none;color:inherit">'+Lg('Открыть группу поддержки','Open the support group')+'</a></p>':'')+
  // язык: в VK всегда русский — переключателя нет
  (LANG_VK?'':'<div class="tg">'+Lg('Язык','Language')+' <div class="seg" style="margin:0;flex:none"><button data-lang="ru" class="'+(LANG==='ru'?'on':'')+'" style="padding:4px 14px">RU</button><button data-lang="en" class="'+(LANG==='en'?'on':'')+'" style="padding:4px 14px">EN</button></div></div>')+
  '<div class="tg">'+Lg('Звуки','Sounds')+' <button class="btn '+(S.sound?'green':'ghost')+'" id="sSnd">'+oo(S.sound)+'</button></div>'+
  '<div class="tg">'+Lg('Музыка','Music')+' <button class="btn '+(S.music?'green':'ghost')+'" id="sMus">'+oo(S.music)+'</button></div>'+
  '<div class="tg">'+Lg('Тряска экрана','Screen shake')+' <button class="btn '+(S.shake?'green':'ghost')+'" id="sShk">'+oo(S.shake)+'</button></div>'+
  // STAT: выключатель анонимной статистики (строки нет, пока модуль молчит — мак, headless)
  (STAT.available()?'<div class="tg" style="border:0;padding-bottom:0">'+Lg('📊 Анонимная статистика','📊 Anonymous statistics')+' <button class="btn '+(STAT.enabled()?'green':'ghost')+'" id="sStat">'+oo(STAT.enabled())+'</button></div><p class="sub" style="margin:2px 0 8px;font-size:14px">'+STAT.note()+'</p>':'')+
  (LK&&LOOK.list().filter(t=>LOOK.owned(t.id)).length>1?'<div class="tg" style="border:0;padding-bottom:0">'+Lg('Оформление','Look')+'</div><div class="seg">'+LOOK.list().filter(t=>LOOK.owned(t.id)).map(t=>'<button data-th="'+t.id+'" class="'+(LOOK.cur()===t.id?'on':'')+'">'+Lg(t.ru,t.en)+'</button>').join('')+'</div>':'')+
  '<p class="sub" style="margin-top:12px">'+Lg('Тридевятая оборона: защита башен.<br>Реклама за награду — по желанию. Между боями иногда бывает короткая реклама.','Thrice-Nine Defense: fairy-tale tower defense.<br>Rewarded ads are optional. A short ad sometimes plays between battles.')+'</p>'+
  (SOC.ok()?'<button class="btn ghost" id="sSoc" style="width:100%;margin-top:8px;justify-content:center">👥 '+(OK?'Друзья':'Друзья и игры')+' ›</button>':'')+
  '<div class="btns stick"><button class="btn ghost" id="sCred">'+Lg('🎻 Благодарности','🎻 Credits')+'</button><button class="btn big" id="sOk">'+Lg('Готово','Done')+'</button></div>');
  for(const b of document.querySelectorAll('[data-lang]'))b.onclick=()=>{SND.click();setLang(b.dataset.lang,true);openSettings();};
  for(const b of document.querySelectorAll('[data-th]'))b.onclick=()=>{SND.click();LOOK.set(b.dataset.th);openSettings();};
  on('sSnd',()=>{S.sound=S.sound?0:1;save();sndEv('snd',S.sound);openSettings();});on('sMus',()=>{S.music=S.music?0:1;save();sndEv('mus',S.music);musicSync();openSettings();});on('sOk',hideModal);
  on('sShk',()=>{S.shake=S.shake?0:1;save();openSettings();});on('sStat',()=>{STAT.toggle();openSettings();});on('sCred',openCredits);on('sSoc',openSocial);
  // покупки Яндекса (js/pay.js) — только в меню; нет платежей — раздела нет
  if(typeof payHere==='function'&&payHere()){STAT.screen('shop');const c=document.createElement('div');  // STAT v1.2: покупки — в ⚙ (своего магазина нет)
    c.innerHTML=payHtml()+'<button class="btn ghost" id="payRe" style="width:100%;margin-top:4px">'+Lg('↻ Восстановить покупки','↻ Restore purchases')+'</button>';
    const b=$('mBody').querySelector('.btns');b.parentNode.insertBefore(c,b);payPl='set';PAY.bind(c);PAY.re=openSettings;on('payRe',()=>PAY.again());}}

/* ================= благодарности: музыка чужая, подпись авторов обязательна по лицензии =================
   Ссылок нет: правила площадок запрещают кликабельные ссылки; адреса автора и лицензии — обычным текстом (так требует CC BY). */
const CREDITS=[
  {t:'Medieval: Market Day',w:'меню, деревня, кузница',we:'menu, village, forge',a:'RandomMind',l:'CC0 (общественное достояние)',le:'CC0 (public domain)'},
  {t:'Zombies also love to play the fool',w:'бой (из альбома «In Russian Style»)',we:'battle (from the album “In Russian Style”)',a:'Alexandr Zhelanov, soundcloud.com/alexandr-zhelanov',l:'CC BY 3.0: creativecommons.org/licenses/by/3.0/'},
  {t:'Brave Soldiers',w:'бой с боссом',we:'boss battle',a:'Alexandr Zhelanov, soundcloud.com/alexandr-zhelanov',l:'CC BY 3.0: creativecommons.org/licenses/by/3.0/'}];
function openCredits(){STAT.screen('credits');
  showModal('<h3>'+Lg('Благодарности','Credits')+'</h3><p class="sub">'+Lg('Музыка, под которую застава держит оборону. Спасибо авторам!','The music our outpost holds the line to. Thanks to the authors!')+'</p>'+
    CREDITS.map(c=>'<div class="card cred"><b>'+Lg('«'+c.t+'»','“'+c.t+'”')+'</b> <span class="mutd">— '+Lg(c.w,c.we)+'</span><br>'+
      Lg('Автор: ','Author: ')+c.a+'<br>'+Lg('Лицензия: ','License: ')+Lg(c.l,c.le||c.l)+'<br>'+Lg('Источник: OpenGameArt (opengameart.org). Перекодировано в AAC, моно.','Source: OpenGameArt (opengameart.org). Re-encoded to AAC, mono.')+'</div>').join('')+
    (PLAT==='vk'&&!OK?'<div class="card cred"><b>VK Bridge</b> — библиотека'+' для VK Игр'+'. © 2017-present, V Kontakte, LLC. Лицензия MIT.</div>':'')+
    '<div class="btns stick"><button class="btn big" id="credOk">'+Lg('Назад','Back')+'</button></div>');on('credOk',openSettings);}

/* ================= задания дня (3) и награда за вход (7 дней) =================
   Задания выбираются по дате, прогресс — по итогам боя (onBattleEnd). Все три — ещё +5 мин ускорения.
   Вход: день серии засчитывается с первой победы; пропуск одного дня серию не рвёт, двух и больше — с начала. */
function dqToday(){const d=dayKey();if(!S.dq||S.dq.day!==d){const R=mulberry(+d.replace(/-/g,'')),pool=QUESTS.filter(q=>!q.need||q.need()),list=[];
    while(list.length<3&&pool.length){const q=pool.splice(Math.floor(R()*pool.length),1)[0];list.push({k:q.k,goal:q.goal[Math.floor(R()*q.goal.length)],n:0,got:0});}
    S.dq={day:d,list,bonus:0};}return S.dq;}
function dqDone(){return dqToday().list.filter(q=>q.n>=q.goal).length;}
function dqAdd(k,v){if(!v)return;const q=dqToday().list.find(x=>x.k===k);if(q&&q.n<q.goal)q.n=Math.min(q.goal,q.n+v);}
function dqClaimable(){if(!S.wins)return false;const D=dqToday();return D.list.some(q=>q.n>=q.goal&&!q.got)||(!D.bonus&&D.list.every(q=>q.got));}
function dqNote(before){const n=dqDone();return n>before&&S.wins?'<p class="sub" data-fit="1" style="margin:8px 0 0">'+Lg('✅ Задание дня выполнено ('+n+' из 3) — награда на карте','✅ Daily quest done ('+n+' of 3) — claim the reward on the map')+'</p>':'';}
function renderQuests(){const box=$('dqBox');if(!box)return;if(!S.wins){box.innerHTML='';return;}const D=dqToday();
  let h='<div class="card"><b style="font-size:17px">'+Lg('Задания дня','Daily quests')+'</b>';
  for(let i=0;i<D.list.length;i++){const q=D.list[i],Q=QUESTS.find(x=>x.k===q.k),ok=q.n>=q.goal;
    h+='<div class="qrow"><div class="t"><b>'+Q.n+': '+fmtNum(q.goal)+'</b><div class="bar"><i style="width:'+Math.round(q.n/q.goal*100)+'%"></i></div><span>'+fmtNum(q.n)+' / '+fmtNum(q.goal)+'</span></div>'+
      (q.got?'<span class="tag ok">✓</span>':'<button class="btn gold" data-q="'+i+'" '+(ok?'':'disabled')+'><img src="'+ic('ingot',40)+'">'+questGold(Q)+'</button>')+'</div>';}
  if(!D.bonus)h+=dlyChestRow(D); // OB:META1 сундук дня с серией (js/meta-ret.js)
  h+='<span class="note">'+Lg('Новые задания — завтра.','New quests tomorrow.')+'</span></div>';box.innerHTML=h;
  for(const b of box.querySelectorAll('[data-q]'))b.onclick=()=>{const q=D.list[+b.dataset.q],Q=QUESTS.find(x=>x.k===q.k);if(q.got||q.n<q.goal)return;q.got=1;const g=questGold(Q);S.gold+=g;ern('quest',g);save();SND.coin();toast(Lg('Задание дня: +','Daily quest: +')+fmtGold(g));renderQuests();setPills();};
  on('dqBonus',()=>{if(D.bonus||!D.list.every(q=>q.got))return;D.bonus=1;dlyChestOpen();renderQuests();setPills();});} // OB:META1 сундук дня (js/meta-ret.js)
// OB:META1 вход 30 дней: loginAvail/loginGive/loginFirst/loginTomorrow/loginTomorrowDay/loginOffer ПЕРЕОПРЕДЕЛЕНЫ в js/meta-ret.js (грузится после ui.js)
function dayDiff(a,b){const p=s=>{const x=s.split('-').map(Number);return new Date(x[0],x[1]-1,x[2]).getTime();};return Math.round((p(b)-p(a))/864e5);}
// что можно забрать сегодня: {idx — день серии 0..6, cont — серия продолжается}; null — уже забрано или серия ещё не начата
function loginAvail(){const L=S.login;if(!L||!L.day)return null;const d=dayKey();if(L.day===d)return null;const gap=dayDiff(L.day,d),cont=gap>=1&&gap<=2;return {idx:cont?(L.n||0)%7:0,cont};}
function loginGive(idx){const g=LOGIN_GOLD[idx];S.gold+=g;ern('gift',g);if(idx===6)boostAdd(600);return g;}
function loginFirst(){S.login={day:dayKey(),n:1};return loginGive(0);}
function loginTomorrow(){const L=S.login,x=loginAvail();const n=L&&L.day===dayKey()?L.n:x&&x.cont?(L.n||0)+1:1;return LOGIN_GOLD[n%7];}
function loginOffer(){const x=loginAvail();if(!x||$('modal').classList.contains('on'))return false;
  const cells=LOGIN_GOLD.map((g,i)=>'<div class="dcell'+(i<x.idx?' got':'')+(i===x.idx?' now':'')+'"><small>'+Lg((i+1)+' день','Day '+(i+1))+'</small><b>'+g+'</b>'+(i===6?'<small>'+Lg('+10 мин ⏩','+10 min ⏩')+'</small>':'')+'</div>').join('');
  showModal('<h3>'+Lg('Награда за вход','Daily login reward')+'</h3><p class="sub">'+(x.cont?Lg('День '+(x.idx+1)+' из 7. Заходи каждый день — награда растёт.','Day '+(x.idx+1)+' of 7. Come back every day — the reward grows.'):Lg('Серия началась заново — заходи каждый день, награда растёт. Один пропуск прощаем.','The streak starts over — come back every day and the reward grows. One missed day is forgiven.'))+'</p>'+
    '<div class="days">'+cells+'</div><div class="btns"><button class="btn gold big" id="lgGet"><img src="'+ic('ingot',40)+'">'+Lg('Забрать +','Collect +')+LOGIN_GOLD[x.idx]+'</button></div>');
  on('lgGet',()=>{const L=S.login||{n:0};S.login={day:dayKey(),n:(x.cont?(L.n||0):0)+1};const g=loginGive(x.idx);save();SND.up();toast('+'+fmtGold(g)+(x.idx===6?Lg(' и +10 мин ускорения',' and +10 min of speed-up'):''));hideModal();openTab(curTab);});
  return true;}
/* ярлык, оценка, избранное — не чаще одного предложения за сессию, после победы, с 3-й победы и не в первые 2 минуты; спросили — запомнили */
let retAsked=false;
// ntf: три вопроса воеводы про напоминания VK (n — какой показ по счёту; расписание 1/3/7-й день — в модуле SOC). Наград за разрешение нет
function ntfText(n){return n<=1?Lg('Завтра готовлю новые задания и награду за вход. Напомнить?','New quests and a daily bonus are coming tomorrow. Remind you?'):
  n===2?Lg('Каждый день у застав новые задания. Напоминать о них?','There are new quests at the outposts every day. Remind you?'):
  Lg('Изредка буду звать к заставам, коли нечисть у ворот. Звать?','Now and then I’ll call you to the outposts when monsters are at the gates. Shall I?');}
// строка предложения SOC под кнопками окна победы; напоминания — репликой воеводы (lite — без портрета, одной строкой)
function socRow(o,lite){const n=o.k==='ntf';
  return '<div class="soc-o'+(n?' ntf':'')+'">'+(n&&!lite?'<div class="say"><img src="'+ic('voevoda')+'" alt=""><div><b class="who">'+VOEV()+'</b>'+o.t+'</div></div>':'<span>'+(n?'<b>'+Lg('Воевода','Commander')+':</b> ':'')+o.t+'</span>')+'<button class="btn ghost" id="mSoc">'+o.b+'</button></div>';}
/* UP-OV (24.10): «Завтра — подарок» — одно окно за всё время, после 3-й победы в кампании, при уходе из окна победы (rNext/rMap/rAgain/rWall → TMR.go).
   Только VK и ОК (js/tmr.js сам проверяет площадку и мост); метка — S.ret.tmr (облако: объединение S.ret). В VK-местах тексты только по-русски. */
function tmrBody(){const L=S.login||{},n=L.day===dayKey()?(L.n||1):0;
  return '<div class="goal tmr"><b>🎁 Завтра за вход:</b> '+loginTmrText()+'</div>'+
    '<div class="goal"><b>📜 Новые наказы дня</b> — за все три сундук дня</div>'+
    '<div class="goal"><b>🔥 Серия:</b> '+(n?n+' '+plw(n,'день','дня','дней','day','days')+' — ':'')+'заходи завтра, не потеряй серию'+(n?'':' (награда растёт 30 дней)')+'</div>';}
TMR.init({ready:()=>(S.wins||0)>=3&&(+(S.soc&&S.soc.ses)||0)>=2,   /* rules2510: окно — только со 2-го захода, в первый никогда (п. 2.6.3) */ done:()=>!!(S.ret&&S.ret.tmr),mark:()=>{if(!S.ret)S.ret={};S.ret.tmr=1;save();},body:tmrBody,
  modal:h=>{showModal(h,'tmr');return $('mBody');},close:()=>hideModal(),toast:t=>toast(t),cls:'btn',main:'big',now:()=>nowMs(),
  ok:'Так точно! Завтра напомню.'});
async function retOffer(){if(G||retAsked||S.wins<3||Date.now()-BOOT_T<120000||Date.now()-lastAdT<60000||$('modal').classList.contains('on'))return;const R=S.ret;
  const ask=(k,fn)=>{retAsked=true;R[k]=1;save();try{const p=fn();p&&p.catch&&p.catch(()=>{});}catch(e){}};
  try{if(ysdk){
      if(!R.review&&S.wins>=5&&ysdk.feedback){const c=await ysdk.feedback.canReview();if(c&&c.value)return ask('review',()=>ysdk.feedback.requestReview());}
      if(!R.short&&ysdk.shortcut){const c=await ysdk.shortcut.canShowPrompt();if(c&&c.canShow)return ask('short',()=>ysdk.shortcut.showPrompt());}}
    // VK: избранное, экран «Домой», друзья, сообщество — через SOC.offer в окне победы (п. 2.6.3), тут только Яндекс
  }catch(e){}}
// силуэт закрытой главы — один раз, без медленного canvas filter на каждом кадре карты
function silhouette(key){const id='sil:'+key;if(mapCache[id])return mapCache[id];const s=artCanvas(key,128),c=document.createElement('canvas');c.width=c.height=128;
  const g=c.getContext('2d');g.drawImage(s,0,0);g.globalCompositeOperation='source-in';g.fillStyle='rgba(0,0,0,.45)';g.fillRect(0,0,128,128);return mapCache[id]=c;}

/* ================= запуск ================= */
// PROK-2512 nvback: ушёл из первого боя без победы и вернулся — снова сразу в бой 1-1, а не на пустую карту (метка S.tut ставится на СТАРТЕ боя). Есть любой прогресс — карта, как раньше
function nvBack(){return nvOn('nvback')&&!S.wins&&!Object.keys(S.stars||{}).length&&!S.endBest&&!S.endRuns;}
function onSaveMerged(n){if(LK)LOOK.sync();if(n&&$('modal').classList.contains('on')){setPills();return;}/* сверка посреди захода: открытое окно не трогаем */if(!G){openTab(curTab);if(!loginOffer())META_HK('MENU');}} // OB:META1 MENU — окно модуля меты после облака
// язык сменился (js/lang.js): меню и HUD перерисовать; окна перерисовывает тот, кто сменил (настройки)
function onLang(){for(const k in HUDC)delete HUDC[k];if(typeof cv==='undefined'||!cv)return;if(G)hudTick(true);else if($('menu'))openTab(curTab);}
function onReady(){
  cv=$('cv');ctx=cv.getContext('2d');
  $('btnMore').onclick=()=>{SND.click();STAT.ev('mod',{m:'soc',a:'more'});SOC.showMore();setTimeout(socStat,50);};updMore();
  $('hLives').querySelector('span').id='hLivesT';$('hCoins').querySelector('span').id='hCoinsT';
  $('icHeart').src=ic('heart',64);$('icCoin').src=ic('coin',64);$('icThunder').src=ic('sp_thunder',112);$('icCat').src=ic('sp_cat',112);
  $('pStarIc').src=ic('star',48);$('pGoldIc').src=ic('ingot',48);
  $('nav1').src=ic('b_map');$('nav2').src=ic('b_forge');$('nav3').src=ic('b_vil');$('nav4').src=ic('b_siege');
  for(const b of document.querySelectorAll('nav button'))b.onclick=()=>{SND.click();openTab(b.dataset.tab);};
  on('setBtn',openSettings);
  layout();initInput();let rsT=0;const rsKey=()=>window.innerWidth+'x'+window.innerHeight+'x'+(window.devicePixelRatio||1)+'x'+document.documentElement.clientHeight+'x'+cv.clientWidth+'x'+cv.clientHeight;let rsK=rsKey();window.addEventListener('resize',()=>{clearTimeout(rsT);rsT=setTimeout(()=>{   // ob2:SPEED П2 resize — через 150 мс и только при настоящей смене размера окна
    const k=rsKey();if(k===rsK)return;rsK=k;hmk('rs');
    layout();fitModal();hdrK='';hdrFit();if(!G&&curTab==='Map'){drawMap();if(LK)renderChCard();}if(ringI>=0)ringBuild();},150);});
  mapSel=S.lastCh||0;
  /* первый шаг — после облака: на новом устройстве у игрока может быть весь прогресс в облаке. Есть SDK или настоящий VK —
     ждём облако до 3 с (заставка ещё на экране), потом решаем: новичок — сразу в бой 1-1, иначе меню и «Награда за вход»
     (награда за вход до облака дала бы забрать её второй раз на втором устройстве) — аудит 14 */
  const t0=Date.now(),wait=!!ysdk||VK_REAL;
  const go=()=>{if(wait&&!cloudLoaded&&Date.now()-t0<3000){setTimeout(go,100);return;}
    if(S.tut&&typeof O3LZ!=='undefined'&&O3LZ.wait()&&Date.now()-t0<2500){setTimeout(go,100);return;}   // o3:FIX меню 3.0 (Карта/Рапорт) — ждать ленивую часть js/o3-tropa.js до 2,5 с, чтобы не мигать; новичок — сразу в бой
    dailyBoost();openTab('Map');$('loading').style.display='none';
    // новичок — сразу в первый бой, без окна и стены текста (разблокировка звука — в core.js, на любое касание)
    if(!S.tut||nvBack()){S.tut=1;save();setTimeout(()=>{if(!G){if(window.SP)SP.go(()=>{if(!G)startLevel(0,0);},1);else startLevel(0,0);}},250);   /* ob2:SPEED первый бой новичка — под шторкой */}
    else if(!loginOffer()&&!META_HK('MENU')&&afkGold()>=afkReadyAt())toast(Lg('В казне накопилось ','Your treasury has piled up ')+fmtGold(afkGold())+'!');};
  go();
  window.addEventListener('orientationchange',()=>setTimeout(()=>window.dispatchEvent(new Event('resize')),300));
  requestAnimationFrame(loop);
  setInterval(()=>{if(!G&&curTab==='Village')renderVillage();setPills();},30000);
  if(/[?&](bot|shot)/.test(location.search))loadScript('tools/bot.js').then(()=>SHOT&&loadScript('tools/promo.js')).catch(()=>{});
  window.__test={get G(){return G;},update,render,layout,newBattle,startLevel,startEndless,tryBuild,tryUpgrade,callWave};
}
/* STAT: покупки — обёртка снаружи общего модуля PAY (сам модуль не меняем). Все товары постоянные: «ok» — флаг появился после покупки.
   v1.2: buy {i, r:try|ok|cancel|fail, v: голоса из PAY_ITEMS (= hobby-pay/catalog.json)}; отказ игрока (VK код 4, success:false, cancel/closed/denied) — cancel, остальные ошибки — fail */
function payWhy(e){const d=e&&e.error_data||{},s=String(d.error_reason||d.error_msg||(e&&(e.message||e.code||e.error_type))||e||'');return +d.error_code===4||/cancel|close|denied|reject|user/i.test(s)?'cancel':'fail';}
/* OB:FINAL аудит STAT покупок: p — место (set ⚙ / vil деревня / skin окно обликов), показ карточки товара buy{r:'show'} (раз за сеанс на товар+место),
   n — номер попытки этого товара за сеанс (повтор после отказа/ошибки) */
let payPl='set';const payShown={},payTry={};
{const bd0=PAY.bind;PAY.bind=function(root){const pl=payPl,r=bd0.apply(PAY,arguments);try{(root||document).querySelectorAll('.pbuy').forEach(b=>{const id=b.dataset.pid,k=id+'|'+pl;
    const oc=b.onclick;b.onclick=function(){payPl=pl;return oc&&oc.apply(this,arguments);};
    if(!payShown[k]){payShown[k]=1;STAT.ev('buy',{i:id,r:'show',v:(PAY_ITEMS[id]||{}).vk|0,p:pl});}});}catch(e){}return r;};}
function payCode(e){const d=e&&e.error_data||{};return String(d.error_code||d.error_reason||(e&&(e.error_type||e.code||e.message))||'').slice(0,16);}   // OB:FINAL код ошибки площадки → buy.c
{const b0=PAY.buy;PAY.buy=function(id){if(PAY.busy||!PAY.on||((PAY_ITEMS[id]||{}).perm&&PAY.own(id)))return b0.call(PAY,id);const had=PAY.own(id),g0=PAY.gv|0;let why='',wc='';   /* ob2-LAVKA: расходуемые (квас, ящик) — успех по счётчику выдач PAY.gv */const v=(PAY_ITEMS[id]||{}).vk|0,o=PAY.v,p=PAY.p,ov=o&&o.order,pp=p&&p.purchase;
  if(ov)o.order=function(){return Promise.resolve(ov.apply(o,arguments)).then(r=>{if(!r||!r.success)why='cancel';return r;},e=>{why=payWhy(e);wc=payCode(e);throw e;});};
  if(pp)try{p.purchase=function(){return Promise.resolve(pp.apply(p,arguments)).catch(e=>{why=payWhy(e);wc=payCode(e);throw e;});};}catch(e){}
  const back=()=>{if(ov)o.order=ov;if(pp)try{p.purchase=pp;}catch(e){}};
  const pl=payPl,n=payTry[id]=(payTry[id]|0)+1;STAT.ev('buy',{i:id,r:'try',v:v,p:pl,n:n});
  return Promise.resolve(b0.call(PAY,id)).then(()=>{back();const ok=!had&&PAY.own(id)||(PAY.gv|0)>g0,q={i:id,r:ok?'ok':why||'fail',v:v,p:pl,n:n};if(!ok&&wc)q.c=wc;STAT.ev('buy',q);},e=>{back();const q={i:id,r:'fail',v:v,p:pl,n:n},c=wc||payCode(e);if(c)q.c=c;STAT.ev('buy',q);throw e;});};}
// OB:META1 запуск — после ВСЕХ скриптов страницы (js/meta-*.js грузятся после ui.js и должны успеть встать в META_MODS)
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initSDK);else initSDK();
