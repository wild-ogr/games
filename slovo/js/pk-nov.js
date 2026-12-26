'use strict';
(function(){
if(!window.ZB||!window.ZB2||!window.ZBNB||window.PKN)return;
var N=window.PKN={},D=document;
var SET=ZB2.reg('set23',{t:'Уроки 2–3: никто не застревает',who:'pk'}),POD=ZB2.reg('podar8',{t:'Буква-подарок на уроках 8–10',who:'pk'}),TMR=ZB2.reg('zavtra1',{t:'«Завтра у Зины» в первый день',who:'pk'});
function $(i){return D.getElementById(i);}
function ev(n,o){try{STAT.ev(n,o);}catch(e){}}
function drag(){return typeof dragging!=='undefined'&&dragging;}
function first(a,b){return typeof G!=='undefined'&&!!G&&!G.daily&&!G.mode&&G.idx===(+S.lv||0)&&G.idx>=a&&G.idx<=b;}
function live(){return first(1,2)&&!G.won&&$('game').classList.contains('on')&&!$('modal').classList.contains('on')&&!D.hidden&&!(typeof paused!=='undefined'&&paused);}
function open(){return G.words.filter(function(w){return!w.found;}).sort(function(a,b){return a.w.length-b.w.length;});}
var T={g:null,n:0,m:0,s:0,done:0};
function sync(){var n=G.words.length-open().length;if(T.g!==G)T={g:G,n:n,m:0,s:0,done:0};else if(n!==T.n){T.n=n;T.m=0;T.s=0;}}
function lastOpen(wd){
var c=wordCells(wd).filter(function(x){return!x.open;});if(c.length<2)return false;
c.slice(0,-1).forEach(function(x,i){openCell(x,i*250,'cat');x.gift=true;});if(typeof saveCur==='function')saveCur();
zina('Последнее слово! Почти всё открыла — осталась одна буква.','happy',7);return true;}
function help(why){var L=open(),wd=L[0],g=G,m=T.m;if(!wd)return;T.done=1;
if(L.length===1){if(lastOpen(wd))ev('nb2',{a:'auto1',l:G.idx+1,w:'last',m:m,ms:Date.now()-(G.t0||Date.now())});return;}
Promise.resolve(window.ZB2N&&ZB2N.x&&ZB2N.x()).then(function(){if(typeof G==='undefined'||G!==g||g.won||wd.found||!ZB2N.X||!ZB2N.X.spell)return;
if(drag()){T.done=0;return;}ZB2N.X.spell(wd,why,m,function(){if(G===g&&!g.won)zina('Вот так! Остальные — сами.','happy',6);});},function(){T.done=0;});}
if(SET){setInterval(function(){if(!live()||drag())return;ZB.safe('pk:set23',function(){sync();T.s+=.5;if(T.done)return;
var h=ZBNB.handed?ZBNB.handed():1;if((T.m>=4||T.s>=45)&&(h||T.s>=60))help(T.m>=4?'miss':'idle');});},500);
var sub0=window.submit;window.submit=function(w){var g=typeof G!=='undefined'?G:null,on=g&&first(1,2)&&!g.won,b0=0;if(on){sync();b0=g.bonus?g.bonus.size:0;}
var n0=T.n,r=sub0.apply(this,arguments);
if(on&&G===g&&w&&w.length>=2){var n=g.words.length-g.words.filter(function(x){return!x.found;}).length;if(n===n0&&!(g.bonus&&g.bonus.size>b0))T.m++;}return r;};
var us0=window.updSel,tt=0;window.updSel=function(){var r=us0.apply(this,arguments);clearTimeout(tt);
ZB.safe('pk:auto',function(){if(!G||!G.tap||G.sel.length<2||!live())return;var w=G.sel.map(function(i){return G.letters[i];}).join(''),L=open(),g=G;
if(!L.some(function(x){return x.w===w;})||L.some(function(x){return x.w!==w&&x.w.indexOf(w)===0;}))return;
tt=setTimeout(function(){if(G!==g||!G.tap||drag()||!live()||G.sel.map(function(i){return G.letters[i];}).join('')!==w)return;ev('nb2',{a:'auto',l:G.idx+1});tapSubmit();},350);});return r;};}
if(POD)ZB.on('start',function(){ZB.safe('pk:podar8',function(){if(!first(7,9)||G.won||G.giftN||G.words.some(function(w){return w.found;}))return;
var cs=[];G.words.forEach(function(w){cs=cs.concat(wordCells(w));});if(cs.some(function(c){return c.open||c.gift;}))return;
var wd=G.words.slice().sort(function(a,b){return b.w.length-a.w.length;})[0],c=wordCells(wd)[0];if(!c)return;
openCell(c,500,'cat');c.gift=true;if(typeof saveCur==='function')saveCur();zina('Слов стало больше — первую букву открыла.','happy',5);ev('nb',{a:'pod',l:G.idx+1});});});
function tk(){return+todayKey();}
function day1(){var z=S.z2n;return!!z&&+z.d1===tk();}
var NAME={penal:'Пенал',dnevnik:'Дневник',posylka:'Посылка от внука',klyuch:'Ключ от кабинета',zapiska:'Записка от соседки',lentochka:'Ленточка',tabel:'Табель'};
function tmr1(){var C=window.ZB2CAL;if(!C||!C.c||!C.w1g)return'';var o=C.c(),k=(+o.w||0)+1,g=C.w1on&&k<=7?C.w1g(k):null;if(!g)return'';
var a=[];if(g.c)a.push(g.c+' '+plural(g.c,'монета','монеты','монет'));if(g.hb)a.push(g.hb+' '+plural(g.hb,'буква','буквы','букв')+' 💡');
return'✉️ конверт «'+(NAME[g.k]||'Подарок')+'»'+(a.length?' — '+a.join(' и '):'');}
function shown(l,d,w){var k=d+w+l;if(shown[k])return;shown[k]=1;ev('nb',{a:'tmr',l:l,d:d,w:w});}
N.tmr=function(g,r){if(!TMR||!g||g.daily||g.mode||!r||!r.first||g.idx<5)return'';
var d1=day1(),t='',n=S.tip.nbW&&+S.tip.nbW.d===tk()?+S.tip.nbW.n||0:0;
if(d1)t=tmr1();else if(+S.tip.nbT!==tk()&&n>=6&&window.ZB2CAL&&ZB2CAL.tomorrow&&ZB2CAL.c&&+ZB2CAL.c().g===tk()){
t=ZB2CAL.tomorrow().replace(/^Завтра у Зины: /,'');if(t)S.tip.nbT=tk();}
if(!t)return'';setTimeout(function(){var e=D.querySelector('#mcard .pk-tmr');if(e&&e.offsetParent)shown(g.idx+1,d1?1:2,'win');},900);
return'<p class="tmr pk-tmr" style="margin:8px auto 2px;max-width:460px;font-size:16px;line-height:1.35">Завтра у Зины: '+t+'</p>';};
if(TMR)ZB.add(ZB.homeSlots,{id:'pk-tmr',order:20,zone:'rs-today',render:function(){if(!window.RSD||RSD.open('today')||!day1()||(+S.lv||0)<6)return'';var t=tmr1();if(!t)return'';
setTimeout(function(){var e=$('pkTmr');if(e&&e.offsetParent)shown(0,1,'home');},900);
return'<div id="pkTmr" style="padding:12px 14px;border-radius:16px;background:#fbf7ec;box-shadow:0 3px 0 #e4d9c2,0 6px 14px rgba(39,50,74,.08);color:#27324a"><b style="font-size:17px;color:#2563c9">Завтра у Зины</b><p style="margin:4px 0 0;font-size:17px;line-height:1.35">'+t+'</p></div>';}});
if(ZB2.reg('big2',{t:'Крупные буквы — и в окнах',who:'pk'}))(function(){var s=D.createElement('style'),h='html body.big ';s.id='pkBig';
function m(a,css){return a.map(function(x){return h+x;}).join(',')+'{'+css+'}';}
s.textContent=m(['.mcard p','.mcard li','.mcard .defcard .def','.mcard .setrow>span','.mcard small','.pk-tmr','.rst-hl','.rst-hh small','.rst-hh b','.rst-b small','.rst-dt','.rst-f','.rst-g','.rst-m','.rst-sw','.rse-b span','.rse-b small','.rse-m','#pkDom span+span','#pkTmr p','.rsx-p','.z3p p','.z3p li','.z3p small','.z3p .btn','.dcard .def'],'font-size:18px!important')+
m(['.mcard .btn','.rst-go','.rst-hb','.rst-sw','.rst-g','.rse-m','.rs-back','.rsh-do','.setrow'],'min-height:52px!important')+m(['.mcard .btn','.rst-go','.rst-hb'],'font-size:19px!important')+m(['.rsh-say #mSay'],'font-size:17px!important')+'@media (min-height:701px){'+m(['.zina .say'],'font-size:17px!important')+'}'+m(['.side.r .hb .lbl'],'font-size:15px!important')+
m(['.rsw-l','.rsw-react .bb','.setrow b','#zb-z3paper p','#zb-z3paper .row span','#zb-z3paper h3','#zb-z3paper h4','#zb-z3paper .row b','#zb-z3paper small','#zb-z3paper .z3p-fn','#zb-z3paper .z3p-fr','#zb-z3paper .z3p-sm','#zb-z3paper .z3p-note','#zb-z3paper .z4u-sm','#zb-z3paper .z4u-bt','#zb-z3paper .z4r-p','#zb-z3paper .z4r-sp b','#zb-z3paper .z3p-rt b','#zb-z3paper .z4r-ob button','#zb-z3paper .rs-tab','#zb-z3paper .rs-back'],'font-size:18px!important;line-height:1.35')+m(['#zb-z3paper .rs-tab','#zb-z3paper .z4r-ob button','#zb-z3paper .rs-back'],'min-height:52px!important');
D.head.appendChild(s);})();
(function(){var n=0,LT=[],can=false,last=performance.now(),hid=last,rd=last;
function send(at,ms,w){if(n>=3)return;n++;var e=D.querySelector('.screen.on');ev('hng',{sc:e?e.id:'',ms:Math.round(ms),t:Math.round(at/1000),w:w});}
try{can=(PerformanceObserver.supportedEntryTypes||[]).indexOf('longtask')>=0;
if(can)new PerformanceObserver(function(l){l.getEntries().forEach(function(x){if(x.startTime<rd&&x.duration>=1500)send(x.startTime,x.duration,'start');LT.push([x.startTime,x.duration]);if(LT.length>40)LT.shift();});}).observe({type:'longtask',buffered:true});}catch(e){can=false;}
D.addEventListener('visibilitychange',function(){hid=performance.now();});
setInterval(function(){var t=performance.now(),a=last,g=t-a-500;last=t;if(g<1500||D.hidden||hid>=a-1000||n>=3)return;
setTimeout(function(){if(hid>=a-1000)return;var s=0;LT.forEach(function(x){s+=Math.max(0,Math.min(t,x[0]+x[1])-Math.max(a,x[0]));});
send(a,g,typeof interOn!=='undefined'&&interOn||typeof adBusy!=='undefined'&&adBusy?'ad':!can?'?':s>g/2?'js':'sys');},700);},500);
})();
var OKN_ON=false;
if(typeof OK!=='undefined'&&OK&&!ZB2.off('oknap')&&(OKN_ON||/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&/[?&]okn=1/.test(location.search)))ZB.load('js/pk-okn.js').catch(function(){});
if((+S.lv||0)>=99)ZB.load('js/pk-dom.js').catch(function(){});
ZB.refresh();
})();
