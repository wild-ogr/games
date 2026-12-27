'use strict';
(function(){
var P=window.PL;if(!P||P.X.tetr)return;
var esc=P.esc,F=P.F,INK=[['Синие','#1d4b9e'],['Фиолетовые','#6b2fa0'],['Зелёные','#1f6b3a']],COV=['Зелёная','Синяя','Вишнёвая','Ситцевая'];
var N=['{n}, глава сдана! Почерк твёрдый, мысли ясные.','{n}, ставлю пять. Чернил на тебя не жалко.','Проверено. {n}, ошибок не нашла, хотя искала в двух очках.','{n}, за эту главу — пирожок. С капустой, как положено.','Работа аккуратная. {n}, так держать!',
'{n}, показала твою тетрадь завучу. Завуч попросила почитать ещё.','Ещё одна глава! {n}, твоя тетрадь скоро не влезет в портфель.','{n}, кот Ять сел на эту страницу. Считай, одобрил.','Читаю и радуюсь. {n}, сорок лет таких тетрадей жду.','{n}, глава закрыта. Можно и чаю.',
'Поля чистые, слова верные. {n}, любо-дорого смотреть!','{n}, поставила бы шесть, да в журнале клетки нет.','Соседка Галя спросила, чья тетрадь. Говорю: «Это {n}!» Гордо так говорю.','{n}, тут придраться не к чему. Я пробовала.','Глава позади. {n}, отдохни, а слова никуда не денутся.',
'{n}, за усидчивость — отдельная пятёрка.','Красная ручка скучает: {n}, исправлять нечего.','{n}, эту страницу я бы повесила на доску почёта.','Ни одной кляксы! {n}, поделись секретом.','{n}, вот что значит — голова на плечах и чай под рукой.',
'Проверяла вечером, заснула с улыбкой. {n}, спасибо.','{n}, слова у тебя ложатся ровно, как петли в хорошем носке.','Ещё двадцать уроков в копилку. {n}, это уже характер!','{n}, дед Семён просил списать. Не дала.','Глава сдана в срок. А срока и не было. {n}, молодец!',
'{n}, твоя тетрадь лежит у меня сверху. На самом видном месте.','Старательно и с душой. {n}, сразу видно руку мастера.','{n}, если бы за слова давали варенье, ты бы уже открыли лавку.','Отложила вязание, чтобы дочитать. {n}, оно того стоило!','{n}, эту главу буду ставить в пример.',
'Записываю на полях: {n} — гордость класса.','{n}, пятёрка с плюсом. Плюс — от кота.','Тетрадь толстеет, ума прибавляется. {n}, хорошо идём!','{n}, я уже и подчёркивать устала: всё верно и верно.','Вот и ещё глава. {n}, с тобой и зима короче.',
'{n}, такую работу не стыдно и в музей.','Проверено до последней буквы. {n}, всё на месте!','{n}, напомни мне потом похвалить тебя ещё раз.','За эту главу — печать, подпись и конфета. {n}, конфета в кармане халата.','{n}, листаю назад — и сама удивляюсь, сколько уже пройдено.'];
N[27]='{n}, если бы за слова давали варенье, пришлось бы открывать лавку.';
var K=['{n}, хорошо пошло!','{n}, вижу старание. Ставлю галочку.','На полях: {n} — умница.','{n}, половина главы, не меньше!','{n}, спину ровно — и дальше.','Чисто сработано. {n}, продолжаем!','{n}, это слово даже я не сразу увидела.','{n}, чай остывает, а ты всё решаешь. Уважаю.',
'Пометка на полях: {n} молодцом!','{n}, рука лёгкая, слово меткое.','{n}, ещё урок — и на прогулку.','Кот Ять кивает. {n}, это редкость.','{n}, так и до профессора недалеко.','Ровно, чётко, грамотно. {n}, пять!','{n}, очки не нужны — и так видно: отлично.','{n}, задача решена, пирожок заслужен.',
'Приятно проверять. {n}, спасибо!','{n}, слово за слово — и глава готова.','{n}, у доски бы тебе цены не было.','{n}, запомню этот урок.'];
K[3]='{n}, глава так и тает!';
function fill(t){return t.replace(/\{n\}/g,F().n||'Тетрадь без имени');}
function note(c){return fill(N[(c*7+3)%N.length]);}
function cov(o,nm,ink){var f=nm.length>10?21:nm.length>7?26:31,col=INK[ink][1],bg=['#4f9a63','#3b6fb5','#a43a4c','#f4e3cf'][o],dk=['#3b7a4c','#2b5490','#7e2838','#d8b996'][o],s='';
if(o===0)for(var i=0;i<9;i++)s+='<path d="M12 '+(18+i*29)+'h180" stroke="#58a56d" stroke-width="7" opacity=".55"/>';
if(o===1)s='<path d="M12 40L70 6M12 100L176 6M12 160L196 54M12 220L196 114M50 258L196 174M154 258L196 234" stroke="#4c80c6" stroke-width="6" opacity=".6"/>';
if(o===2)s='<rect x="22" y="16" width="164" height="232" rx="6" fill="none" stroke="#d9a24a" stroke-width="3"/><path d="M22 40l24-24M186 40l-24-24M22 224l24 24M186 224l-24 24" stroke="#d9a24a" stroke-width="3"/>';
if(o===3){var C=['#c8483a','#2f7d8a','#d98a1f'];for(var y=0;y<5;y++)for(var x=0;x<4;x++){var a=30+x*48+(y%2?20:0),b=28+y*52;if(a<186)s+='<g transform="translate('+a+' '+b+')"><path d="M0 4q8 8 4 18" stroke="#5a8a4a" stroke-width="2.5" fill="none"/><g fill="'+C[(x+y)%3]+'"><circle cx="0" cy="-6" r="5"/><circle cx="6" cy="-1" r="5"/><circle cx="4" cy="6" r="5"/><circle cx="-4" cy="6" r="5"/><circle cx="-6" cy="-1" r="5"/></g><circle r="4" fill="#ffe08a"/></g>';}}
return'<svg viewBox="0 0 208 264" role="img" aria-label="Обложка тетради: '+esc(nm||'без имени')+'"><rect x="10" y="7" width="192" height="252" rx="9" fill="#fffdf5" stroke="#d8cdb4"/><rect x="6" y="4" width="192" height="254" rx="9" fill="'+bg+'"/>'+s+'<path d="M15 4h-1a8 8 0 0 0-8 8v238a8 8 0 0 0 8 8h1z" fill="'+dk+'"/>'+
'<rect x="30" y="66" width="150" height="104" rx="8" fill="#fffdf5" stroke="'+dk+'" stroke-width="2.5"/><text x="105" y="93" text-anchor="middle" font-size="19" font-weight="800" fill="#3a2a22" style="font-family:var(--z3-font-head,Georgia,serif)">ТЕТРАДЬ</text>'+
'<path d="M42 133h126M42 158h126" stroke="#c9bfa8" stroke-width="1.5"/><text x="105" y="129" text-anchor="middle" font-size="'+f+'" font-weight="700" fill="'+col+'" style="font-family:var(--z3-font-hand,cursive)">'+esc(nm)+'</text><text x="105" y="154" text-anchor="middle" font-size="17" font-weight="700" fill="#5d4a3c" style="font-family:var(--z3-font-hand,cursive)">школа бабы Зины</text></svg>';}
P.cover=function(){var f=F();return cov(f.c,f.n,f.k);};
var T=P.X.tetr={cov:cov,N:N,K:K};
T.html=function(own){var f=F(),L=INK.map(function(x,i){return'<button type="button" data-k="'+i+'" class="'+(f.k===i?'on':'')+'"><b class="pl-hand" style="color:'+x[1]+';font-size:24px">'+x[0]+'</b></button>';}).join(''),
C=COV.map(function(x,i){return'<button type="button" data-c="'+i+'" class="'+(f.c===i?'on':'')+'" aria-label="'+x+'">'+cov(i,'',0)+'</button>';}).join(''),lv=(+S.lv||0)+1;
var h=(own?'':'<p>Подпиши свою тетрадь — и посмотри, как она будет выглядеть.</p>')+
'<div class="pl-tw"><div class="pl-cv" id="plCv">'+cov(f.c,f.n,f.k)+'</div></div>'+P.nameHtml()+
'<span class="pl-lb">Обложка</span><div class="pl-cs">'+C+'</div><span class="pl-lb">Чернила</span><div class="pl-ch">'+L+'</div>';
if(!own)return h+'<h3>Так будет в каждом уроке</h3><div class="pl-hd">Урок '+lv+'<span class="pl-nm" id="plHd"></span></div><h3>А так Зина пишет на полях</h3><div class="pl-pg"><p id="plNt"></p><small>'+P.date(P.day())+'</small></div>'+
'<ul class="pl-list"><li>Имя на обложке — на главном экране</li><li>Имя в шапке каждого урока</li><li>Запись Зины с датой в конце каждой главы, записи хранятся в тетради</li><li>Короткие пометки Зины по ходу главы</li><li>Обложку и чернила можно менять сколько угодно</li></ul><p class="pl-note">Слова и подсказки тетрадь не меняет.</p>';
var z=f.z,A=[];for(var i=0;i+5<=z.length;i+=5)A.unshift([parseInt(z.substr(i,2),36),parseInt(z.substr(i+2,3),36)]);
h='<h3 style="margin-top:0">Записи Зины</h3>'+(A.length?A.map(function(a){var c=a[0]?ZB.chap(a[0]-1):null;return'<div class="pl-pg"><p>'+esc(c?note(a[0]-1):fill('{n}, тетрадь заведена. Пиши смело, поля широкие!'))+'</p><small>'+(c?'«'+esc(c.name)+'» · ':'')+P.date(a[1])+'</small></div>';}).join(''):'<p>Первая запись появится в конце главы.</p>')+'<h3>Обложка и имя</h3>'+h;
return h;};
T.mount=function(w,own){var f=F(),q=function(s){return w.querySelector(s);};
function live(){f=F();q('#plCv').innerHTML=cov(f.c,f.n,f.k);var h=q('#plHd'),n=q('#plNt');if(h){h.textContent=f.n||'твоё имя';h.style.color=INK[f.k][1];}if(n)n.textContent=note(1).replace('Тетрадь без имени',f.n||'Имя');}
P.nameMount(w,live);
[].forEach.call(w.querySelectorAll('[data-c],[data-k]'),function(b){b.onclick=function(){P.tap();var c=b.getAttribute('data-c'),o={};if(c!=null)o.c=+c;else o.k=+b.getAttribute('data-k');P.set(o);
[].forEach.call(b.parentNode.children,function(x){x.classList.toggle('on',x===b);});live();P.dress();};});live();};
T.ready=P.nameReady;
function rec(c){var f=F(),k=P.b36(c,2);for(var i=0;i<f.z.length;i+=5)if(f.z.substr(i,2)===k)return;f.z=(f.z+k+P.b36(P.day(),3)).slice(-200);P.save();}
T.bought=function(){rec(0);P.dress();};
function on(){return P.own('tetr');}
function dress(){var o=on(),f=F(),w=document.getElementById('rsWin'),b=document.getElementById('plHomeT');
if(w&&o){if(!b){b=document.createElement('button');b.type='button';b.id='plHomeT';b.setAttribute('aria-label','Моя тетрадь');b.onclick=function(e){e.stopPropagation();P.tap();P.open('tetr','dom');};w.appendChild(b);}
var k=f.c+'|'+f.n+'|'+f.k;if(b.getAttribute('data-k')!==k){b.setAttribute('data-k',k);b.innerHTML=cov(f.c,f.n,f.k);}}else if(b)b.remove();
var t=document.getElementById('gTitle'),h=document.getElementById('plGN');if(!t)return;
if(o&&f.n){if(!h){h=document.createElement('span');h.id='plGN';h.className='pl-nm';h.onclick=function(){P.tap();P.open('tetr','urok');};t.parentNode.insertBefore(h,t.nextSibling);}h.textContent=f.n;h.style.color=INK[f.k][1];}else if(h)h.remove();}
var d0=P.dress;P.dress=function(){if(d0)d0();ZB.safe('pl:tetr',dress);};
ZB.on('start',P.dress);ZB.on('home',P.dress);
ZB.add(ZB.chapSlots,{id:'pl-tetr',order:1,render:function(c){if(!on()||!c.r||c.g&&c.g.daily)return'';rec(c.c+1);c.r.chapSay='<span class="pl-pg" style="display:block;text-align:left"><span class="pl-hand" style="display:block;font-size:23px;line-height:28px;color:#c0281c">'+esc(note(c.c))+'</span><small>'+P.date(P.day())+'</small></span>';return'';}});
var f0=window.finishLevel;if(typeof f0==='function')window.finishLevel=function(g){var r=f0.apply(this,arguments);
ZB.safe('pl:k',function(){if(r&&r.first&&g&&!g.daily&&!g.fest&&!g.pl&&!g.mode&&on()&&F().n&&(g.idx+1)%5===0&&(g.idx+1)%20)r.rsSay=fill(K[Math.floor(g.idx/5)%K.length]);});return r;};
P.dress();
})();
