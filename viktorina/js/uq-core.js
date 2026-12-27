/* uq-core.js — платные новинки «Викторины» (ветка platnoe-2612, 27.12.2026). Журнал: hobby-analytics/prokachka-2512/platnoe/ВИКТОРИНА.md.
   Товары (навсегда, S.buy[id]): vecher «Вечер у Михалыча» 7 · samovar «Кто унёс самовар?» 11 · tablich «Табличка знатока» 5 ·
   promenya «Угадай про меня» 7 · kniga «Книга знатока» 7. Строки товаров — PAY_ITEMS в index.html (vk:0, цена — uq / ok).
   ВЫКЛЮЧАТЕЛИ: ?off=uq — всё; ?off=uq.vecher (uq.samovar, uq.tablich, uq.promenya, uq.kniga) — продажа и показ этого товара
   (у купивших он остаётся). То же — localStorage 'uq-off' и флаг Яндекса uq_off.
   КОГДА ТОВАР ВИДЕН: ВК и ОК — только если касса ответила, что знает его и цена та же (POST ?op=goods {app, ok:0|1} → {ok:1, g:{id: цена}}, один запрос на все игры); старая касса — товара нет.
   Яндекс — если он есть в каталоге. Мак: ?paytest=1.
   СОХРАНЕНИЕ: одно поле S.uq, появляется, только когда есть что хранить:
     v [вопрос, 'биты верных', пройдено раз, лучший счёт] · m [вопрос, 'биты верных', раскрыто 1|0, ошибок в обвинении]
     t [минута, вид 0-3, титул 0-3, имя ≤12] · k {d:день начала, h:[id, сколько из 10], m:{тема:'было.день.день'}}
     p {s:[зёрна моих загадок, до 5], a:код ответов, w:кто я, r:['кто счёт метка длина(3|a)', до 12]} · o {товар:[показов, день]} · od день последнего предложения · f биты «уже считали»
   Грузится ДО основного скрипта (нужен слиянию облака); S, PAY, modal берёт в момент вызова. */
(function(){'use strict';
var W=window,D=document,IDS=['vecher','samovar','tablich','promenya','kniga'],R={},gate={},okOn=false;
var PAYURL='https://functions.yandexcloud.net/d4e7egf62asn7suf30m0?op=goods',LS='vik-uqi';
function $(i){return D.getElementById(i);}
function ok(f,d){try{return f();}catch(e){return d;}}
function isO(v){return !!v&&typeof v==='object'&&!Array.isArray(v);}
function int(v,a,b){v=Math.floor(+v);return isFinite(v)?Math.min(b,Math.max(a,v)):a;}
function day(){return Math.floor((Date.now()+108e5)/864e5);} // сутки по Москве
function min(){return Math.floor(Date.now()/6e4);}
function e(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function clean(s,n){return String(s==null?'':s).replace(/[^0-9A-Za-zА-Яа-яЁё .\-]/g,'').replace(/\s+/g,' ').replace(/^\s/,'').slice(0,n);}
function pl(n,a,b,c){var x=n%10,y=n%100;return x===1&&y!==11?a:x>=2&&x<=4&&(y<12||y>14)?b:c;}

/* ---------- выключатели ---------- */
var OFF='';ok(function(){var m=/[?&#]off=([^&#]*)/.exec(location.search+'&'+location.hash);OFF=(m?decodeURIComponent(m[1]):'')+','+(localStorage.getItem('uq-off')||'');});
function part(id){var a=OFF.split(',');for(var i=0;i<a.length;i++){var x=a[i].trim();if(x==='uq'||id&&x==='uq.'+id)return false;}return true;}

/* ---------- поле S.uq ---------- */
var BIT=/^[01]{0,30}$/,RP=/^[0-9a-f][0-9a][0-9a-z]{2}[3a]$/;
function fix(v){if(!isO(v))return undefined;var r={},a,k,n=0;
  if(Array.isArray(a=v.v)){r.v=[int(a[0],0,30),BIT.test(a[1])?String(a[1]):'',int(a[2],0,999),int(a[3],0,30)];if(r.v[1].length!==r.v[0])r.v[1]=(r.v[1]+'000000000000000000000000000000').slice(0,r.v[0]);}
  if(Array.isArray(a=v.m)){r.m=[int(a[0],0,20),BIT.test(a[1])?String(a[1]).slice(0,20):'',a[2]?1:0,int(a[3],0,99)];if(r.m[1].length!==r.m[0])r.m[1]=(r.m[1]+'00000000000000000000').slice(0,r.m[0]);}
  if(Array.isArray(a=v.t))r.t=[int(a[0],0,1e9),int(a[1],0,3),int(a[2],0,3),clean(a[3],12).trim()];
  if(isO(a=v.k)){r.k={d:int(a.d,0,1e6),m:{}};if(Array.isArray(a.h)&&typeof a.h[0]==='string'&&/^[\w-]{1,16}$/.test(a.h[0]))r.k.h=[a.h[0],int(a.h[1],0,10)];
    if(isO(a.m))for(k in a.m)if(n<48&&/^\w{1,10}$/.test(k)&&/^[0-3](\.[0-9a-z]{1,4}){0,3}$/.test(a.m[k])){r.k.m[k]=a.m[k];n++;}}
  if(isO(a=v.p)){r.p={s:(Array.isArray(a.s)?a.s:[]).filter(function(x){return typeof x==='number'&&x>0&&x<4e9;}).slice(-5),a:/^[0-9a-z]{1,8}$/.test(a.a)?a.a:'',w:int(a.w,0,15),
      r:(Array.isArray(a.r)?a.r:[]).filter(function(x){return RP.test(x);}).slice(-12)};}
  if(isO(a=v.o)){r.o={};IDS.forEach(function(k){if(Array.isArray(a[k]))r.o[k]=[int(a[k][0],0,99),int(a[k][1],0,1e6)];});}
  if(v.od>0)r.od=int(v.od,0,1e6);if(v.f>0)r.f=int(v.f,0,32767);
  for(k in r)return r;return undefined;}
function far(a,b){if(!a||!b)return a||b;var x=b[2]>a[2]||b[2]===a[2]&&b[0]>a[0]?b.slice():a.slice();return x;}
function merge(a,b){a=fix(a);b=fix(b);if(!a)return b;if(!b)return a;var k;
  if(a.v||b.v){var bs=Math.max(a.v?a.v[3]:0,b.v?b.v[3]:0);a.v=far(a.v,b.v);a.v[3]=bs;}
  if(a.m||b.m)a.m=far(a.m,b.m);
  if(b.t&&(!a.t||b.t[0]>a.t[0]))a.t=b.t;
  if(b.k){if(!a.k)a.k=b.k;else{a.k.d=Math.min(a.k.d,b.k.d);if(b.k.h&&(!a.k.h||b.k.h[1]<a.k.h[1]))a.k.h=b.k.h;for(k in b.k.m)if(!a.k.m[k]||cnt(b.k.m[k])>cnt(a.k.m[k]))a.k.m[k]=b.k.m[k];}}
  if(b.p){if(!a.p)a.p=b.p;else{var la=a.p.s[a.p.s.length-1],s=a.p.s.concat(b.p.s.filter(function(x){return a.p.s.indexOf(x)<0;}));
      if(b.p.a&&!a.p.a){a.p.a=b.p.a;a.p.w=b.p.w;}else if(la){s.splice(s.indexOf(la),1);s.push(la);} // последнее зерно остаётся парой к коду ответов
      a.p.s=s.slice(-5);b.p.r.forEach(function(x){if(a.p.r.indexOf(x)<0)a.p.r.push(x);});}}
  if(b.o){a.o=a.o||{};for(k in b.o){var p=a.o[k]||[0,0],q=b.o[k];a.o[k]=[Math.max(p[0],q[0]),Math.max(p[1],q[1])];}}
  if(b.od>(a.od||0))a.od=b.od;if(b.f)a.f=(a.f||0)|b.f;return fix(a);}
function cnt(s){s=String(s).split('.');return +s[0]+s.length-1;}
function U(){if(!isO(S.uq))S.uq={};return S.uq;}
function sv(){ok(function(){save();});}

/* ---------- товары, цена, касса ---------- */
function own(id){return ok(function(){return PAY.own(id);},false);}
function can(id){return part(id)&&!!R[id]&&(!R[id].on||R[id].on())&&ok(function(){return LANG!=='en'&&(PAY.on||okOn)&&!!PAY.item(id)&&!PAY.own(id);},false);}
function seenIt(id){return !!R[id]&&(own(id)&&(!R[id].on||R[id].on())||can(id));}
function price(id){return ok(function(){return OK?PAY_ITEMS[id].ok+' ОК':PAY.price(PAY.item(id));},'');}
function rub(id){return ok(function(){return PAY.v&&!OK?' (≈ '+PAY_ITEMS[id].uq*7+' ₽)':'';},'');}
function open(list){IDS.forEach(function(id){var it=ok(function(){return PAY_ITEMS[id];});if(!it)return;var y=list.indexOf(id)>=0&&(!OK||it.ok>0);
    if(y){it.vk=it.uq;gate[id]=1;if(!PAY.item(id))PAY.list.push({id:id});}
    else if(gate[id]){gate[id]=0;it.vk=0;PAY.list=PAY.list.filter(function(p){return p.id!==id;});}});}
// спросить кассу; f(список) — и на ответ из памяти, и на свежий
function ask(f){var c=ok(function(){return JSON.parse(localStorage.getItem(LS));},null),k=OK?'k':'i',d=day();
  if(isO(c)&&Array.isArray(c[k])){f(c[k]);if(c.d===d)return;}
  if(ask.b)return;ask.b=1;var x=new XMLHttpRequest();x.open('POST',PAYURL);x.timeout=8000;
  x.onload=function(){ask.b=0;var r=ok(function(){return JSON.parse(x.responseText);},null);if(x.status!==200||!isO(r)||r.ok!==1||!isO(r.g))return; // старая касса: товаров нет
    var o={d:d};o[k]=IDS.filter(function(q){return r.g[q]>0&&r.g[q]===ok(function(){return OK?PAY_ITEMS[q].ok:PAY_ITEMS[q].uq;});}); // цена в игре и в кассе должна совпасть
    ok(function(){localStorage.setItem(LS,JSON.stringify(o));});f(o[k]);};
  x.onerror=x.ontimeout=function(){ask.b=0;};x.send(JSON.stringify({app:'54794419',ok:OK?1:0}));}
// ВК: после запуска PAY; мак — без вопроса
function vkReady(){if(!part()||OK||!ok(function(){return PAY.v&&PAY.on;}))return;if(PAY.test&&!VK_REAL)open(IDS);else ask(open);}
// ОК: общий модуль покупок там выключен (index.html, initVK). Включаем его, только если касса знает наши товары, и только для них:
// PAY.on для остальной игры остаётся false — «Монеты», «Абонемент» и «Все покупки» не появляются. На iPhone в ОК не продаём.
function okPay(){if(!part()||/mobile_(iphone|ipad)/.test(location.search))return;
  ask(function(l){if(!l.length){open([]);okOn=false;return;}if(okOn){open(l);return;}
    var z={};Object.keys(PAY_ITEMS).forEach(function(k){z[k]=PAY_ITEMS[k].vk;PAY_ITEMS[k].vk=0;});
    PAY.init().then(function(){PAY.on=false;PAY.list=[];Object.keys(z).forEach(function(k){if(IDS.indexOf(k)<0)PAY_ITEMS[k].vk=z[k];});
      if(PAY.v){okOn=true;open(l);}},function(){});});}
function buy(id,after){if(!can(id)||PAY.busy)return;var on=PAY.on;if(okOn)PAY.on=true;
  try{Promise.resolve(PAY.buy(id)).then(function(){if(own(id)){if(R[id].got)ok(R[id].got);sv();}if(after)after(own(id));});}finally{PAY.on=on;}} // PAY.buy проверяет PAY.on сразу, до первого ожидания
function again(cb){if(!ok(function(){return PAY.p||PAY.v;}))return;Promise.resolve(PAY.again()).then(cb,cb);}
function buyBtn(id,t){return can(id)?'<button class="btn buy noenter uqBuy" data-uqb="'+id+'">'+t+' — <span class="nw">'+price(id)+'</span><span class="nw">'+rub(id)+'</span></button>':'';}
function bindBuy(root,pre,after){[].forEach.call(root.querySelectorAll('[data-uqb]'),function(b){b.onclick=function(){var id=b.getAttribute('data-uqb');if(PAY.busy)return;ok(function(){SND.tap();});if(pre&&pre()===false)return;buy(id,after);};});}

/* ---------- события: uniq {a:show|open|no, i:товар, f:1 — первый раз на этом сохранении} ---------- */
var AC={show:0,open:1,no:2};
function ev(a,id){var b=1<<(IDS.indexOf(id)*3+AC[a]),u=U(),p={a:a,i:id};if(!((u.f||0)&b)){u.f=(u.f||0)|b;p.f=1;sv();}ok(function(){STAT.ev('uniq',p);});}

/* ---------- экран ---------- */
var back=null,KEY=null,held=null; // held — своё поле до общего слияния (mergeSave сперва берёт всё «из более нового»)
function menu(){ok(function(){openMenu();});}
function ensure(){var s=$('scr-uq');if(s)return s;s=D.createElement('section');s.id='scr-uq';s.className='screen uqS';
  s.innerHTML='<header class="gh"><button class="icon" id="uqBack" aria-label="Назад">←</button><div class="gt"><div id="uqTitle"></div><div class="sub" id="uqSub"></div></div><span id="uqHd"></span></header><div class="uqBody" id="uqBody"></div>';
  var app=$('app')||D.body,ref=$('modal');if(ref&&ref.parentNode===app)app.insertBefore(s,ref);else app.appendChild(s);
  $('uqBack').onclick=function(){ok(function(){SND.tap();});goBack();};return s;}
function goBack(){var f=back;back=null;KEY=null;if(f)f();else menu();}
// page({t,s,hd,h,back,key,cls}) → тело страницы
function page(o){ensure();ok(function(){if(modalOn)hideModal();});ok(function(){G=null;});$('uqTitle').textContent=o.t||'';$('uqSub').textContent=o.s||'';$('uqHd').innerHTML=o.hd||'';
  var b=$('uqBody');b.className='uqBody '+(o.cls||'');b.innerHTML='<div class="uqW">'+o.h+'</div>';back=o.back||null;KEY=o.key||null;
  if(!$('scr-uq').classList.contains('on')){show('scr-uq');ok(function(){STAT.screen('uniq');});}
  ok(function(){if(W.LK&&LK.on())LK.scan($('scr-uq'));});b.scrollTop=0;return b;}
D.addEventListener('keydown',function(x){var s=$('scr-uq');if(!s||!s.classList.contains('on')||x.repeat||x.ctrlKey||x.metaKey||x.altKey||ok(function(){return modalOn;})||x.target&&x.target.tagName==='INPUT')return;
  if(x.key==='Escape'){goBack();return;}if(KEY)KEY(x);});
function say(who,m,t){return '<div class="say uqSay"><div class="av">'+portrait(who,m||'norm')+'</div><div class="sb">'+e(t)+'</div></div>';}
function who(id,m){return id==='cat'?'<span class="uqCat">'+(W.LK&&LK.on()?LK.ic('cat'):'🐈')+'</span>':portrait(id,m||'norm');}
var LET=['А','Б','В','Г'];
// один вопрос: o {t,s,hd,back,say:{who,m,t},n,all,bits,q:{q,a,x},pic,plate, done(ok) → {h,next,btn}}. Ответ один, без подсказок и монет
function ask4(o){var p=ok(function(){return shuffle([0,1,2,3]);},[0,1,2,3]),st=0;
  var dots='';for(var i=0;i<o.all;i++)dots+='<i class="'+(i<o.bits.length?(o.bits[i]==='1'?'y':'n'):i===o.n?'c':'')+'"></i>';
  var b=page({t:o.t,s:'Вопрос '+(o.n+1)+' из '+o.all,hd:o.hd,back:o.back,cls:'uqQ',key:function(x){var k=x.key;
      if(st){if(k==='Enter'||k===' '){x.preventDefault();var n=$('uqNx');if(n)n.click();}return;}
      var j={'1':0,'2':1,'3':2,'4':3,'а':0,'б':1,'в':2,'г':3}[k.toLowerCase()];if(j!=null){x.preventDefault();pick(j);}},
    h:'<div class="uqDots">'+dots+'</div>'+say(o.say.who,o.say.m,o.say.t)+'<div class="uqCard"><p class="uqQt">'+e(o.q.q)+'</p>'+(W.UQT?UQT.html():'')+'</div><div class="uqAs">'+
      p.map(function(a,j){return '<button class="ans noenter" data-j="'+j+'"><i>'+LET[j]+'</i><span>'+e(o.q.a[a])+'</span></button>';}).join('')+'</div><div id="uqAft"></div>'});
  function pick(j){if(st)return;st=1;var good=p[j]===0;ok(function(){SND[good?'right':'wrong']();buzz(good?25:[60,40,60]);});
    var r=o.done(good);[].forEach.call(b.querySelectorAll('.ans'),function(z,i){z.disabled=true;if(p[i]===0)z.classList.add('ok');else if(i===j)z.classList.add('no');else z.classList.add('uqGone');});
    var d=b.querySelector('.uqDots .c');if(d)d.className=good?'y':'n';b.classList.add('done');
    $('uqAft').innerHTML=r.h+'<button class="btn accent" id="uqNx">'+(r.btn||'Дальше →')+'</button>';ok(function(){LK.scan(b);});$('uqNx').onclick=function(){ok(function(){SND.tap();});r.next();};
    b.scrollTop=0;}
  [].forEach.call(b.querySelectorAll('.ans'),function(z){z.onclick=function(){pick(+z.getAttribute('data-j'));};});return b;}

/* ---------- спокойный список ---------- */
function vet(){return ok(function(){return ladFin()>=10&&(isO(S.soc)&&+S.soc.ses||0)>=10;},false);}
function list(){return IDS.filter(seenIt);}
function anyOwn(){return IDS.some(function(id){return R[id]&&own(id);});}
function shelf(from){var l=list(),h=say('mihalych','happy',l.length?'Тут у меня особенное. Смотри спокойно — это по желанию, игра и так вся твоя.':'Пока тут пусто. Загляни попозже!');
  h+=l.map(function(id){var it=PAY_ITEMS[id],o=own(id);return '<button class="awR uqRow noenter" data-uqo="'+id+'"><span class="awI">'+it.ic+'</span><span class="awT"><b>'+e(it.name)+'</b><small>'+e(it.desc)+'</small></span><span class="uqP">'+(o?'✓ твоё':price(id)+'<small>'+rub(id).replace(/^ \(|\)$/g,'')+'</small>')+'</span></button>';}).join('');
  if(ok(function(){return PAY.p||PAY.v;}))h+='<button class="lnk noenter" id="uqRe">↻ Восстановить покупки</button>';
  var b=page({t:'Особенное',s:'у Михалыча',back:from||null,h:h});var me=function(){shelf(from);};
  [].forEach.call(b.querySelectorAll('[data-uqo]'),function(x){x.onclick=function(){ok(function(){SND.tap();});go(x.getAttribute('data-uqo'),me);};});
  if($('uqRe'))$('uqRe').onclick=function(){again(me);};}
function go(id,bk){if(!R[id])return;if(!own(id))ev('open',id);R[id].open(bk||menu);}

/* ---------- одно предложение в итоге лестницы (js/rv-res.js, гнездо 'uq') ---------- */
var ORD=['vecher','samovar','tablich','promenya','kniga'];
function offerId(){if(!vet())return '';var u=isO(S.uq)?S.uq:{},d=day();if(u.od&&d-u.od<7)return '';
  for(var i=0;i<ORD.length;i++){var id=ORD[i],o=(u.o||{})[id];if(can(id)&&!(o&&(o[0]>1||d-o[1]<30)))return id;}return '';}
if(!Array.isArray(W.resultSlots))W.resultSlots=[];
W.resultSlots.push({id:'uq',order:80,render:function(c){if(!c||!c.G||c.G.mode!=='lad'||W.__demo)return null;var id=offerId();if(!id)return null;var it=PAY_ITEMS[id];
    return '<div class="goal tipl uqOff" data-uqid="'+id+'"><span>'+it.ic+' <b>'+e(it.name)+'</b><br>'+e(R[id].off||it.desc)+'</span><div class="uqOb"><button class="btn violet noenter" data-a="go">Посмотреть</button><button class="btn noenter" data-a="x">Не сейчас</button></div></div>';},
  mount:function(el){var x=el.querySelector('.uqOff');if(!x)return;var id=x.getAttribute('data-uqid'),u=U(),o=u.o||(u.o={}),p=o[id]||[0,0];o[id]=[p[0]+1,day()];u.od=day();sv();ev('show',id);
    x.querySelector('[data-a=go]').onclick=function(){ok(function(){SND.tap();hideModal();});go(id,menu);};
    x.querySelector('[data-a=x]').onclick=function(){ok(function(){SND.tap();});ev('no',id);x.parentNode.removeChild(x);ok(function(){fitCard();});};}});

W.UQ={IDS:IDS,R:R,reg:function(id,o){R[id]=o;},part:part,own:own,can:can,price:price,rub:rub,open:open,vkReady:vkReady,okPay:okPay,ask:ask,buy:buy,buyBtn:buyBtn,bindBuy:bindBuy,
  fix:function(){var v=fix(S.uq);if(v)S.uq=v;else delete S.uq;},hold:function(){held=isO(S.uq)?JSON.parse(JSON.stringify(S.uq)):null;},merge:function(d){if(!d||!isO(d.uq))return;var v=merge(held,d.uq);if(v)S.uq=v;held=null;},_fix:fix,_merge:merge,
  U:U,save:sv,ev:ev,day:day,min:min,e:e,clean:clean,pl:pl,ok:ok,page:page,ask4:ask4,say:say,who:who,go:go,shelf:shelf,list:list,vet:vet,anyOwn:anyOwn,offerId:offerId,menu:menu,cnt:cnt,okOn:function(){return okOn;}};
// цена появляется после запуска покупок: payAfter() без id — «PAY готов»
W.UQ.boot=function(){var p0=W.payAfter;W.payAfter=function(id){var r=p0.apply(this,arguments);if(!id)setTimeout(function(){ok(vkReady);},0);return r;};
  ok(function(){UI.screen('uniq',function(){shelf(null);});});ok(vkReady);};
})();
