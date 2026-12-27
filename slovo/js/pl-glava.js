'use strict';
(function(){
var P=window.PL;if(!P||P.X.gl_sunduk)return;
var esc=P.esc,F=P.F,IDX=102;
function up(w){return w.charAt(0).toUpperCase()+w.slice(1);}
function yo(w){return(typeof DEFS_YO!=='undefined'&&DEFS_YO[w])||(typeof GLOSS_YO!=='undefined'&&GLOSS_YO[w])||w;}
var CH={
s:{id:'gl_sunduk',n:10,free:3,ic:'🧰',t:'Бабушкин сундук',load:function(){return ZB.load('js/pl-lv-s.js');},get:function(i){var D=window.PL_S;return D&&{lv:D.lv[i],say:D['in'][i],st:D.st[i]};}},
m:{id:'gl_me',n:12,free:0,ic:'📘',t:'Глава про меня',load:function(){return ZB.load('js/pl-lv-m.js');},get:function(i){var D=window.PL_M,k=parseInt(F().m.charAt(i>>2),36),T=D&&D.t[k];return T&&{lv:T.lv[i%4],say:'Тема — «'+T.n+'». Это прямо про тебя!',st:T.st[i%4]};}}};
function has(k,i){return!!((F().g[k]|0)>>i&1);}
function cnt(k){var n=0;for(var i=0;i<CH[k].n;i++)if(has(k,i))n++;return n;}
function nxt(k){for(var i=0;i<CH[k].n;i++)if(!has(k,i))return i;return-1;}
function can(k,i){return i>=0&&i<CH[k].n&&(P.own(CH[k].id)||i<CH[k].free)&&(i===0||has(k,i-1)||has(k,i));}
P.CH=CH;P.has=has;P.cnt=cnt;P.nxt=nxt;
var A=null;
var o1=levelData;levelData=function(){return A?A.lv:o1.apply(this,arguments);};
var o2=levelKey;levelKey=function(){return A?'P'+A.k+A.i:o2.apply(this,arguments);};
var o3=ribbon;ribbon=function(){o3.apply(this,arguments);var q=A||typeof G!=='undefined'&&G&&G.pl;if(!q)return;var r=document.getElementById('gRib'),s=document.getElementById('gSub'),t=document.getElementById('gTitle'),c=CH[q.k];if(!r||!s)return;
r.style.setProperty('--rc','#f3e2c0');r.style.setProperty('--rb',typeof shade==='function'?shade('#f3e2c0',.28):'#d8c49a');s.dataset.full=c.ic+' '+c.t;s.dataset.short=c.ic+' '+(q.i+1)+'/'+c.n;s.title=c.t;if(t)t.textContent='Урок '+(q.i+1)+' из '+c.n;if(typeof fitSub==='function')fitSub();};
ZB.startHook.unshift(function(i){if(A){i.mode='pl';}});
var o4=wordInfo;wordInfo=function(w){var t=o4.apply(this,arguments);if(t)return t;var g=window.PL_S&&PL_S.gl[w]||window.PL_M&&PL_M.gl[w];return g?up(yo(w))+' — '+g+'.':'';};
var o5=foundWord;foundWord=function(){var g=G&&G.pl,n=S.found,r=o5.apply(this,arguments);if(g)S.found=n;return r;};
var o6=flashPreview;flashPreview=function(w,k){if(k==='bonus'&&G&&G.pl&&S.bonusAll>0)S.bonusAll--;return o6.apply(this,arguments);};
P.play=function(k,i){var c=CH[k];if(!can(k,i))return Promise.resolve();return c.load().then(function(){var d=c.get(i);if(!d||!d.lv)return;
if(P.shut)P.shut();try{hideModal();}catch(e){}
Object.keys(S.curs||{}).forEach(function(x){if(x.charAt(0)==='P'&&x!=='P'+k+i)delete S.curs[x];});
A={k:k,i:i,lv:d.lv};var L=STAT.lvl;STAT.lvl=function(){return L.call(STAT,i+1,'pl',{e:k});};
try{startLevel(IDX,false);if(G&&G.lv===d.lv){G.pl={k:k,i:i};G.mode='pl';G.zbd=1;if(G.rid){try{wordCells(G.rid).forEach(function(x){x.el.classList.remove('rid');});}catch(e){}G.rid=null;}}}finally{STAT.lvl=L;A=null;}
if(!G||!G.pl)return;ribbon(G.idx,false);var g=G;zina(d.say,'happy',9);setTimeout(function(){if(G===g&&!g.won&&!g.words.some(function(w){return w.found;}))zina(d.say,'happy',7);},900);
},function(){try{toast('Урок не загрузился — проверь интернет',2600);}catch(e){}});};
var o7=finishLevel;finishLevel=function(g){if(!g||!g.pl)return o7.apply(this,arguments);var q=g.pl,first=!has(q.k,q.i);
if(first){F().g[q.k]=(F().g[q.k]|0)|1<<q.i;}delete S.curs[g.key];P.save();
return{first:false,pl1:first,reward:0,base:0,dw:null,isNew:false,streak:0,sbonus:0,exc:!g.hinted,exBonus:0,exLoud:false,week:0,chap:0,dk:0,rankUp:'',test:false};};
var o8=winModal;winModal=function(g){if(!g||!g.pl)return o8.apply(this,arguments);return win(g.pl);};
function win(q){var c=CH[q.k],d=c.get(q.i),n=q.i+1,end=nxt(q.k)<0&&n===c.n,go=can(q.k,n),w=d.lv.d;
modal('<div class="win pl-win"><h2>'+(end?'Глава пройдена!':'Урок пройден!')+'</h2>'+(q.k==='s'?'<div class="pl-it">'+IC[q.i]+'</div>':'')+'<p class="pl-wd">'+esc(up(yo(w)))+'</p>'+
'<div class="pl-say"><span class="av">'+(typeof zinaSVG==='function'?zinaSVG('happy'):'')+'</span><p>'+esc(d.st)+'</p></div><p class="pl-note">'+c.ic+' '+c.t+': '+cnt(q.k)+' из '+c.n+'</p>'+
'<div class="btns"><button class="btn green" id="plN">'+(end?q.k==='s'?'Чем всё кончилось':'Письмо от Зины':go?'Дальше ▶':n<c.n?'Что в сундучке дальше?':'К главе')+'</button><button class="wmenu" id="plM">Домой</button></div></div>');
if(typeof fitWin==='function')ZB.safe('pl:fit',fitWin);
document.getElementById('plN').onclick=function(){P.tap();hideModal();if(go&&!end)P.play(q.k,n);else{home();P.open(c.id,'urok');}};
document.getElementById('plM').onclick=function(){P.tap();hideModal();home();};}
function home(){G=null;openMenu();}
function sv(s){return'<svg viewBox="0 0 64 64" aria-hidden="true">'+s+'</svg>';}
var IC=[
sv('<path d="M8 28Q8 12 32 12T56 28V32H8z" fill="#a4683a" stroke="#5f3818" stroke-width="2"/><rect x="8" y="32" width="48" height="22" rx="3" fill="#8a5228" stroke="#5f3818" stroke-width="2"/><path d="M17 15V54M47 15V54" stroke="#d9a94a" stroke-width="4"/><rect x="26" y="28" width="12" height="13" rx="3" fill="#e8c25a" stroke="#7a5716"/><circle cx="32" cy="34" r="2" fill="#5f3818"/>'),
sv('<circle cx="32" cy="32" r="25" fill="#fff" stroke="#b9c7dc" stroke-width="2"/><g fill="none" stroke="#9db1cf" stroke-width="2"><circle cx="32" cy="32" r="17" stroke-dasharray="4 3"/><circle cx="32" cy="32" r="8"/><path d="M32 7V57M7 32H57M14 14L50 50M50 14L14 50"/></g><circle cx="32" cy="32" r="4" fill="#9db1cf"/>'),
sv('<rect x="6" y="14" width="52" height="36" rx="3" fill="#fdf3dc" stroke="#b08a4a" stroke-width="2"/><path d="M10 40q6-4 11 0t11 0 11 0 11 0V46H10z" fill="#5fa3d8"/><path d="M16 33H46L41 40H21z" fill="#b8433a"/><path d="M24 26H38V33H24z" fill="#fff" stroke="#8a8a8a"/><path d="M28 18h5v8h-5z" fill="#3b3f52"/><path d="M33 18q8-3 13 1" stroke="#9aa3b5" stroke-width="3" fill="none"/>'),
sv('<g transform="rotate(-10 32 32)"><path d="M10 20Q32 8 54 20V30H10z" fill="#c98a3c" stroke="#7a4a16" stroke-width="2"/><path d="M13 30V50M19 30V52M25 30V52M31 30V52M37 30V52M43 30V52M50 30V50" stroke="#c98a3c" stroke-width="4" stroke-linecap="round"/><circle cx="22" cy="22" r="2.5" fill="#fff0c8"/><circle cx="32" cy="20" r="3" fill="#d0483a"/><circle cx="42" cy="22" r="2.5" fill="#fff0c8"/></g>'),
sv('<rect x="10" y="8" width="44" height="48" rx="2" fill="#f3e6cb" stroke="#a78a5c" stroke-width="2"/><rect x="15" y="13" width="34" height="32" fill="#c9a878"/><g fill="#7a5a38"><circle cx="26" cy="26" r="6"/><circle cx="39" cy="26" r="6"/><path d="M17 45q2-14 9-14t9 14zM30 45q2-14 9-14t9 14z"/></g><g fill="#f3dcc0"><circle cx="26" cy="27" r="4"/><circle cx="39" cy="27" r="4"/></g>'),
sv('<rect x="12" y="8" width="42" height="48" rx="3" fill="#6f9a5b" stroke="#41622f" stroke-width="2"/><path d="M19 8V56" stroke="#41622f" stroke-width="3"/><rect x="25" y="16" width="23" height="14" rx="2" fill="#fdf6e3"/><path d="M29 21H44M29 25H40" stroke="#8a6d3b" stroke-width="2"/><circle cx="42" cy="44" r="5" fill="#b33a4a" opacity=".75"/><circle cx="34" cy="48" r="2.5" fill="#b33a4a" opacity=".75"/>'),
sv('<rect x="6" y="16" width="52" height="34" rx="3" fill="#f6ead0" stroke="#a78a5c" stroke-width="2"/><path d="M6 18L32 38L58 18" fill="none" stroke="#a78a5c" stroke-width="2.5"/><circle cx="32" cy="38" r="6" fill="#b8433a"/>'),
sv('<path d="M16 6Q32 26 48 6" fill="none" stroke="#c99a35" stroke-width="2.5" stroke-dasharray="3 2"/><path d="M32 56C14 42 10 34 14 26C18 18 28 19 32 27L28 34L35 41L30 47z" fill="#ecc45c" stroke="#8a6420" stroke-width="2" stroke-linejoin="round"/><text x="17" y="39" font-size="14" font-weight="800" fill="#6b4a12" font-family="Georgia,serif">А</text>'),
sv('<path d="M6 22L32 12L58 22L32 34z" fill="#fff" stroke="#c2b59a" stroke-width="2"/><path d="M6 22V40L12 36L19 45L25 38L32 50V34zM58 22V40L52 36L45 45L39 38L32 50V34z" fill="#f4eddd" stroke="#c2b59a" stroke-width="2" stroke-linejoin="round"/><path d="M18 22L32 17L46 22L32 28z" fill="none" stroke="#c8483a" stroke-width="2" stroke-dasharray="3 2"/>'),
sv('<path d="M8 30L14 12H50L56 30z" fill="#8f4a5e" stroke="#54243a" stroke-width="2"/><rect x="8" y="30" width="48" height="24" rx="3" fill="#a85a70" stroke="#54243a" stroke-width="2"/><path d="M32 50C20 41 19 32 26 32C30 32 32 36 32 36S34 32 38 32C45 32 44 41 32 50z" fill="#ecc45c" stroke="#8a6420" stroke-width="1.5"/><path d="M32 36L30 41L34 44L32 50" stroke="#8a6420" stroke-width="1.5" fill="none"/>')];
P.IC=IC;
function ded(){return P.dedic?P.dedic():'';}
P.X.gl_sunduk={t:'Бабушкин сундук',
html:function(own){var n=nxt('s'),c=cnt('s'),D=window.PL_S,h=own?ded():'';
h+=c?'':'<p>Баба Зина нашла на антресолях сундучок. Чей он и кто такой «Т.» на крышке? Десять уроков — одна история.</p>';
h+='<div class="pl-ig">'+IC.map(function(x,i){var d=has('s',i),lk=!own&&i>=CH.s.free;return'<button type="button" data-i="'+i+'" class="'+(d?'ok':i===n?'on':'')+'" aria-label="Урок '+(i+1)+(d?', пройден':lk?', закрыт':'')+'">'+(d?x:'<b>'+(i+1)+'</b>'+(lk?'<small>🔒</small>':''))+'</button>';}).join('')+'</div>';
if(n>=0&&can('s',n))h+='<button type="button" class="btn green pl-go" id="plGo">▶ '+(c?'Урок '+(n+1):'Начать')+(own?'':' — бесплатно')+'</button>';
if(!own)h+='<p class="pl-note">'+(c<CH.s.free?'Первые 3 урока бесплатно.':'Три урока пройдены. Дальше — ещё семь, и всё раскроется.')+'</p>';
if(c&&D)h+='<h3>'+(n<0?'Вся история':'Что уже известно')+'</h3>'+IC.map(function(x,i){return has('s',i)?'<div class="pl-st" id="plSt'+i+'"><i>'+x+'</i><p>'+esc(D.st[i])+'</p></div>':'';}).join('');
if(n<0&&D)h+='<div class="pl-st"><p>'+esc(D.end)+'</p></div><button type="button" class="btn blue pl-go" id="plPic">Страница на память</button>';
return h+(own?'':'<ul class="pl-list"><li>10 новых уроков и одна история</li><li>Страница на память в конце — её можно сохранить</li><li>Проходить можно сколько угодно раз</li></ul>')+'<p class="pl-note">Глава отдельная: номер урока, звание и монеты она не меняет.</p>';},
mount:function(w,own){var g=w.querySelector('#plGo');if(!window.PL_S)CH.s.load().then(function(){if(cnt('s'))P.re('gl_sunduk');},function(){});
if(g)g.onclick=function(){P.tap();P.play('s',nxt('s'));};var p=w.querySelector('#plPic');if(p)p.onclick=function(){P.tap();picS();};
[].forEach.call(w.querySelectorAll('.pl-ig button'),function(b){b.onclick=function(){var i=+b.getAttribute('data-i');P.tap();
if(can('s',i))P.play('s',i);else try{toast(!own&&i>=CH.s.free&&nxt('s')>=CH.s.free?'Этот урок откроется после покупки главы':'Сначала пройди предыдущий урок',2200);}catch(e){}};});},
bought:function(){P.dress();}};
function top(){var D=window.PL_M;return F().m&&D?F().m.split('').map(function(c){return D.t[parseInt(c,36)];}):[];}
function book(n,T){var f=n.length>9?26:34;return'<svg viewBox="0 0 220 280" role="img" aria-label="Обложка: глава про меня, '+esc(n)+'"><rect x="14" y="8" width="198" height="266" rx="8" fill="#fffdf5" stroke="#d8cdb4"/><rect x="8" y="4" width="198" height="266" rx="8" fill="#24549c"/><path d="M8 12a8 8 0 0 1 8-8h8V270h-8a8 8 0 0 1-8-8z" fill="#183b70"/><rect x="34" y="16" width="162" height="242" rx="6" fill="none" stroke="#e8c76a" stroke-width="3"/>'+
'<text x="115" y="58" text-anchor="middle" font-size="18" font-weight="700" fill="#fdf3d0">Глава про меня</text><path d="M60 72H170" stroke="#e8c76a" stroke-width="2"/><text x="115" y="122" text-anchor="middle" font-size="'+f+'" font-weight="700" fill="#fff" style="font-family:var(--z3-font-hand,cursive)">'+esc(n)+'</text>'+
[0,1,2].map(function(i){return'<circle cx="'+(65+i*50)+'" cy="180" r="21" fill="#fdf3d0"/><text x="'+(65+i*50)+'" y="189" text-anchor="middle" font-size="24">'+(T[i]?T[i].ic:'')+'</text>';}).join('')+'<text x="115" y="238" text-anchor="middle" font-size="18" fill="#fdf3d0" style="font-family:var(--z3-font-hand,cursive)">школа бабы Зины</text></svg>';}
function letter(n,T){return[n+'! Пишу тебе на кухне, а Ять диктует.'].concat(T.map(function(x,i){return i?x.p.replace(/^Знаю, что /,i===1?'А ещё ':'И конечно, '):x.p;}),['Вот и вышла целая глава — вся про тебя. Двенадцать уроков, и ни одного лишнего.','Обнимаю крепко. Твоя баба Зина']);}
P.X.gl_me={t:'Глава про меня',book:function(){return book(F().n,top());},
html:function(own){var D=window.PL_M,f=F(),T=top(),n=nxt('m'),nm=f.n||'Твоё имя',h='';if(!D)return'<p class="pl-note">Открываю…</p>';
var pick=!own||T.length<3||P.pick;h='<div class="pl-tw"><div class="pl-cv" id="plBk2">'+book(nm,T)+'</div></div>';
if(pick){h=(own?'<p>Выбери три темы — и глава готова.</p>':'<p>Двенадцать новых уроков о том, что ты любишь. Выбери три темы.</p>')+h+P.nameHtml()+'<span class="pl-lb">Три темы <span id="plTn"></span></span><div class="pl-tg">'+D.t.map(function(t,i){return'<button type="button" data-t="'+i.toString(36)+'" aria-label="'+esc(t.n)+'"><i>'+t.ic+'</i>'+esc(t.n)+'</button>';}).join('')+'</div>'+
(own?'<button type="button" class="btn green pl-go" id="plOkT">Готово</button>':'<h3>В конце — письмо от Зины</h3><div class="pl-pg"><p id="plLt"></p></div><ul class="pl-list"><li>12 новых уроков: по 4 на каждую тему</li><li>Имя на обложке</li><li>Письмо от Зины в конце — его можно сохранить</li></ul><p class="pl-note">Глава отдельная: номер урока, звание и монеты она не меняет.</p>');return h;}
if(n>=0)h+='<button type="button" class="btn green pl-go" id="plGo">▶ '+(n?'Урок '+(n+1):'Начать')+'</button>';
h+=T.map(function(t,k){return'<h3>'+t.ic+' '+esc(t.n)+'</h3><div class="pl-ig pl-i4">'+[0,1,2,3].map(function(j){var i=k*4+j,d=has('m',i);return'<button type="button" data-i="'+i+'" class="'+(d?'ok':i===n?'on':'')+'" aria-label="Урок '+(i+1)+(d?', пройден':'')+'"><b>'+(i+1)+(d?' ✓':'')+'</b></button>';}).join('')+'</div>';}).join('');
if(n<0)h+='<h3>Письмо от Зины</h3><div class="pl-pg">'+letter(nm,T).map(function(x){return'<p>'+esc(x)+'</p>';}).join('')+'</div><button type="button" class="btn blue pl-go" id="plPic">Сохранить письмо</button>';
else h+='<p class="pl-note">В конце — письмо от Зины.</p>'+(cnt('m')?'':'<button type="button" class="btn ghost pl-go" id="plCh">Поменять темы или имя</button>');return h;},
mount:function(w,own){if(!window.PL_M){CH.m.load().then(function(){P.re('gl_me');},function(){});return;}
var q=function(s){return w.querySelector(s);};
function live(){var f=F(),T=top(),n=f.n||'Твоё имя',e=q('#plLt');q('#plBk2').innerHTML=book(n,T);if(q('#plTn'))q('#plTn').textContent='· выбрано '+SEL.length+' из 3';
if(e)e.textContent=n+'! '+(SEL.length?PL_M.t[parseInt(SEL[SEL.length-1],36)].p:'Знаю, что ты любишь…');[].forEach.call(w.querySelectorAll('[data-t]'),function(b){b.classList.toggle('on',SEL.indexOf(b.getAttribute('data-t'))>=0);});}
if(q('.pl-tg')){SEL=F().m?F().m.split(''):SEL;P.nameMount(w,live);
[].forEach.call(w.querySelectorAll('[data-t]'),function(b){b.onclick=function(){P.tap();var t=b.getAttribute('data-t'),i=SEL.indexOf(t);if(i>=0)SEL.splice(i,1);else{if(SEL.length>=3){try{toast('Уже три темы. Сними одну, чтобы взять другую',2400);}catch(e){}return;}SEL.push(t);}P.set({m:SEL.length===3?SEL.join(''):''});live();};});
var ok=q('#plOkT');if(ok)ok.onclick=function(){P.tap();if(P.X.gl_me.ready()){P.pick=0;P.re('gl_me');}};live();return;}
var g=q('#plGo'),c=q('#plCh'),p=q('#plPic');if(g)g.onclick=function(){P.tap();P.play('m',nxt('m'));};if(c)c.onclick=function(){P.tap();P.pick=1;P.re('gl_me');};if(p)p.onclick=function(){P.tap();picM();};
[].forEach.call(w.querySelectorAll('.pl-ig button'),function(b){b.onclick=function(){var i=+b.getAttribute('data-i');P.tap();if(can('m',i))P.play('m',i);else try{toast('Сначала пройди предыдущий урок',2200);}catch(e){}};});},
ready:function(){if(!F().n)return P.nameReady();if(F().m.length===3)return true;try{toast('Выбери три темы',2200);}catch(e){}var t=document.querySelector('.pl-tg');if(t)t.scrollIntoView({block:'center'});return false;},
bought:function(){P.pick=0;P.dress();}};
var SEL=[];
function picS(){P.sheet({h:'Бабушкин сундук',sub:F().n?'Сундучок открывали баба Зина и '+F().n:'Сундучок открывали вместе с бабой Зиной',svg:IC,text:['Две половинки медальона нашли друг друга.',PL_S.end],file:'babushkin-sunduk'});}
function picM(){P.sheet({h:'Глава про меня',svg:[book(F().n,top())],big:1,text:letter(F().n||'Дружок',top()),file:'pismo-ot-ziny'});}
function dress(){var w=document.getElementById('rsWin'),b=document.getElementById('plHomeG'),k='';if(!w)return;
if(nxt('s')>=0&&can('s',nxt('s'))&&(P.own('gl_sunduk')||cnt('s')))k='s';else if(P.own('gl_me')&&nxt('m')>=0)k='m';
if(!k){if(b)b.remove();return;}if(!b){b=document.createElement('button');b.type='button';b.id='plHomeG';w.appendChild(b);}
b.onclick=function(e){e.stopPropagation();P.tap();P.open(CH[k].id,'dom');};var t=(k==='s'?'<i>'+IC[0]+'</i>':'<i>📘</i>')+'<b>'+(k==='s'?'Сундук':'Про меня')+' · '+(nxt(k)+1)+'</b>';if(b.__h!==t){b.__h=t;b.innerHTML=t;b.setAttribute('aria-label',CH[k].t+', урок '+(nxt(k)+1));}}
var d0=P.dress;P.dress=function(){if(d0)d0();ZB.safe('pl:glava',dress);};P.dress();
})();
