(function(){'use strict';
var W=window,D=document;if(!W.UI||!W.VY||!W.VYREG||!VYREG.all)return;
if(W.V3&&V3.reg&&!V3.reg('atlas',{s:'V3-CORE',t:'Атлас: открытки краёв и имена дворов после 210-го'}))return;
var BASE=VYREG.all.length,en=function(){try{return LANG==='en';}catch(e){return false;}};
function T(a,b){return en()?b:a;}
function ev(k,i){try{V3.ev('atl',{k:k,i:i});}catch(e){}}
var RT=[
'city|Подмосковье|Around Moscow|Химки,Мытищи,Коломна,Серпухов,Клин,Дмитров,Звенигород,Можайск,Руза,Зарайск',
'church|Псков и Новгород|Pskov & Novgorod|Псков,Изборск,Печоры,Великие Луки,Остров,Старая Русса,Валдай,Боровичи,Великий Новгород,Тихвин',
'sea|Янтарный берег|The Amber Coast|Калининград,Светлогорск,Зеленоградск,Янтарный,Балтийск,Пионерский,Черняховск,Гусев,Советск,Куршская коса',
'river|Кама и Вятка|Kama & Vyatka|Казань,Елабуга,Чистополь,Набережные Челны,Нижнекамск,Сарапул,Воткинск,Кунгур,Соликамск,Чердынь',
'mount|Кавказские горы|The Caucasus|Нальчик,Терскол,Домбай,Архыз,Черкесск,Владикавказ,Цей,Дербент,Гуниб,Махачкала',
'steppe|Степи и Калмыкия|Steppe & Kalmykia|Элиста,Лагань,Сальск,Волгодонск,Камышин,Эльтон,Баскунчак,Ахтубинск,Оренбург,Орск',
'taiga|Сибирская тайга|The Siberian taiga|Томск,Колпашево,Асино,Енисейск,Лесосибирск,Дивногорск,Канск,Братск,Усть-Илимск,Усть-Кут',
'factory|Кузбасс|Kuzbass|Кемерово,Новокузнецк,Прокопьевск,Белово,Ленинск,Юрга,Мыски,Междуреченск,Анжерка,Шерегеш',
'taiga|Байкало-Амурская|The Baikal–Amur line|Тайшет-2,Чара,Тында,Нерюнгри,Беркакит,Февральск,Новый Ургал,Дуки,Комсомольская,Совгавань',
'north|Якутия|Yakutia|Якутск,Ленские столбы,Мирный,Удачный,Алдан,Олёкминск,Вилюйск,Оймякон,Верхоянск,Усть-Нера',
'mount|Камчатка|Kamchatka|Петропавловск,Елизово,Паратунка,Вилючинск,Мильково,Эссо,Ключи,Усть-Камчатск,Долина гейзеров,Халактырка',
'sea|Сахалин и Курилы|Sakhalin & the Kurils|Южно-Сахалинск,Холмск,Корсаков,Поронайск,Оха,Невельск,Южно-Курильск,Курильск,Северо-Курильск,Мыс Анива',
'sea|Приморье|Primorye|Владивосток,Находка,Уссурийск,Арсеньев,Дальнегорск,Славянка,Хасан,Артём,Лазо,Русский остров',
'north|Чукотка и Магадан|Chukotka & Magadan|Магадан,Ола,Сусуман,Палатка,Анадырь,Певек,Билибино,Провидения,Эгвекинот,Уэлен',
'river|Дон и Кубань|Don & Kuban|Ростов-на-Дону,Азов,Новочеркасск,Старочеркасская,Вёшенская,Краснодар,Тихорецк,Кропоткин,Армавир,Майкоп',
'village|Деревня у бабушки|Granny’s village|Калинка,Дубрава,Берёзовка,Сосновка,Малиновка,Ключи-Родники,Заречье,Липовка,Медовое,Бабушкин двор',
'city|Наукограды|Science towns|Дубна,Обнинск,Пущино,Королёв,Протвино,Троицк,Саров,Академгородок,Кольцово,Иннополис',
'space|Дорога к звёздам|Road to the stars|Звёздный городок,Монино,Калуга,Гагарин,Капустин Яр,Плесецк,Циолковский,Восточный,Стартовый стол,Орбита',
'village|Сказочный тракт|The fairy-tale road|Лукоморье,Тридевятое,Теремок,Репкино,Колобково,Курьи Ножки,Молочные Реки,Кисельный Берег,Царь-Пушкино,Жили-Были',
'city|Большой город|The big city|Центральная,Садовая,Школьная,Парковая,Заводская,Вокзальная,Речная,Солнечная,Мира,Юбилейная'
].map(function(s){var a=s.split('|');return{sc:a[0],n:a[1],en:a[2],y:a[3].split(',')};});
var SC={volga:'river',ural0:'factory',dv:'sea',world1:'city',world2:'city',zoloto:'church',piter:'city',chernozem:'steppe',moskva:'city',arktika:'north',karelia:'taiga',yug:'sea',baikal:'river',
zavod:'factory',dacha:'village',volga2:'river',altai:'mount',europe:'city',asia:'mount',trassib:'taiga',future:'space'};
function reg(k){if(k<BASE){var r=VYREG.all[k];return{n:r.name+(r.id==='world2'?'-2':''),en:r.en+(r.id==='world2'?' 2':''),sc:SC[r.id]||'city',c:0};}
var j=k-BASE,q=RT[j%RT.length],c=Math.floor(j/RT.length)+1;return{n:q.n,en:q.en,sc:q.sc,y:q.y,c:c};}
function rname(k){var r=reg(k);return(en()?r.en:r.n)+(r.c>1?T(' · круг ',' · lap ')+r.c:'');}
var yn0=VYREG.yardName;
VYREG.yardName=function(i,e){var n=yn0.call(VYREG,i,e);if(n||i<BASE*10)return n;var k=Math.floor(i/10),r=reg(k);return e?r.en+' · '+(i%10+1):r.y[i%10];};
var mr0=W.mapRegs,cache=null;
if(typeof mr0==='function'){W.mapRegs=function(){var o=mr0(),n=Math.floor(((VY.S&&VY.S.unlocked)||1)/10)+2;if(n<=BASE)return o;
if(cache&&cache.src===o&&cache.n===n)return cache.o;
var a=o.filter(function(r){return r.from<BASE*10;}),kk=a.length;for(var k=BASE;k<=n;k++)a.push({from:k*10,name:rname(k),vy:1,k:kk++});cache={src:o,n:n,o:a};return a;};}
function got(){return Math.max(0,Math.floor((((VY.S&&VY.S.unlocked)||1)-1)/10));}
function stars(k){var n=0,s=(VY.S&&VY.S.stars)||{};for(var i=k*10;i<k*10+10;i++)n+=Math.min(3,+s[i]||0);return n;}
function weak(k){var s=(VY.S&&VY.S.stars)||{};for(var i=k*10;i<k*10+10;i++)if((+s[i]||0)<3)return i;return-1;}
var PAL=[['#8fd3f4','#e9f8ff'],['#ffd3a5','#fff1dd'],['#a6c1ee','#fbe6f4'],['#9be3c5','#effcf3'],['#ffc3a0','#ffe9ee']];
function tri(x,y,w,h,c){return'<path fill="'+c+'" d="M'+x+' '+y+'l'+w/2+' '+-h+'l'+w/2+' '+h+'z"/>';}
function rect(x,y,w,h,c,r){return'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"'+(r?' rx="'+r+'"':'')+'/>';}
function circ(x,y,r,c){return'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';}
function fir(x,y,h,c){return rect(x-1,y-3,2,4,'#7a5538')+tri(x-h*.3,y-2,h*.6,h*.6,c)+tri(x-h*.23,y-h*.35,h*.46,h*.55,c);}
function house(x,y,w,h,c,roof){var s=rect(x,y-h,w,h,c);if(roof)s+=tri(x-2,y-h,w+4,h*.5,roof);for(var i=0;i<2;i++)s+=rect(x+w*(.2+.4*i),y-h*.7,w*.2,h*.3,'#fff3b0');return s;}
function block(x,y,w,h,c){var s=rect(x,y-h,w,h,c,1);for(var a=0;a<Math.floor(h/9);a++)for(var b=0;b<Math.floor(w/7);b++)s+=rect(x+3+b*7,y-h+4+a*9,3.5,4.5,(a*3+b*5+w)%4?'#fff3b0':'#5f7c93');return s;}
var DR={
city:function(v){return rect(0,78,160,26,'#8fcf79')+block(12,80,26,40+v*4,'#d98f6c')+block(42,80,32,28,'#7fb0d6')+block(80,80,22,50-v*3,'#e8c07a')+block(108,80,38,34,'#b79ad6')+fir(76,86,16,'#3d8f55');},
church:function(v){var s=rect(0,78,160,26,'#8fcf79')+rect(56,46,48,34,'#fff')+rect(74,62,12,18,'#7a5538',5);[[60,44,7],[100,44,7],[80,36,10]].forEach(function(a,i){s+=rect(a[0]-a[2]*.55,a[1]-6,a[2]*1.1,12,'#fff')+'<path fill="'+(i===2?'#f0b429':['#3b82c4','#3f9d63'][v%2])+'" d="M'+(a[0]-a[2])+' '+(a[1]-5)+'q0 -'+a[2]*1.3+' '+a[2]+' -'+a[2]*2+'q'+a[2]+' '+a[2]*.7+' '+a[2]+' '+a[2]*2+'z"/>'+rect(a[0]-.7,a[1]-a[2]*2-11,1.4,7,'#c98a12')+rect(a[0]-2.5,a[1]-a[2]*2-9,5,1.4,'#c98a12');});return s+fir(28,84,30,'#3d8f55')+fir(134,84,34,'#3d8f55')+fir(118,86,20,'#4aa564');},
sea:function(v){return rect(0,58,160,46,'#3f9fd0')+'<path fill="#f2dca6" d="M0 104V88q50 -14 160 6v10z"/><path stroke="#fff" stroke-width="2" fill="none" opacity=".7" d="M10 68q8 -5 16 0t16 0M100 74q8 -5 16 0t16 0"/>'+(v%2?'<path fill="#fff" d="M84 34l22 26H84z"/><path fill="#e4573d" d="M80 40v20H64z"/><path fill="#7a5538" d="M60 62h50l-8 9H68z"/>':rect(116,28,12,46,'#fff')+rect(116,38,12,8,'#e4573d')+rect(116,54,12,8,'#e4573d')+rect(114,22,16,8,'#f6c945',2)+'<path fill="#8a7a66" d="M104 76q18 -10 38 0z"/>');},
river:function(v){return rect(0,62,160,42,'#8fcf79')+'<path fill="#4aa6d6" d="M0 74q50 -12 80 2t80 0v16q-50 10 -84 -2t-76 2z"/>'+'<path fill="#fff" d="M52 76h44l-6 9H58z"/>'+rect(62,68,24,8,'#fff')+rect(70,60,6,8,'#e4573d')+fir(20,66,24+v,'#3d8f55')+fir(36,65,18,'#4aa564')+house(112,68,18,13,'#e8c07a','#b5533a')+fir(146,67,26,'#3d8f55');},
mount:function(v){return tri(-10,82,90,62,'#7d8fb0')+tri(23,36.5,24,17,'#fff')+tri(60,82,104,72-v*2,'#64789c')+tri(100,27+v*1.4,24,17,'#fff')+rect(0,80,160,24,'#7fc06d')+fir(18,88,24,'#2f7d4a')+fir(60,86,20,'#3d8f55')+fir(140,90,28,'#2f7d4a');},
steppe:function(){var s='<path fill="#e9c767" d="M0 72q80 -16 160 0v32H0z"/>';for(var i=0;i<9;i++)s+=rect(10+i*17,84+(i%3)*4,1.6,12,'#b98a2c')+circ(10.8+i*17,83+(i%3)*4,3,'#f7a823');return s+rect(112,48,14,24,'#c98f63')+tri(110,48,18,10,'#9a5b3c')+'<path stroke="#7a5538" stroke-width="2.5" d="M104 34l30 22M134 34l-30 22"/>';},
taiga:function(v){var s=rect(0,76,160,28,'#7fc06d'),i;for(i=0;i<9;i++)s+=fir(8+i*18,80+(i%2)*4,34+((i*7+v*5)%16),i%2?'#2f7d4a':'#3d8f55');return s+rect(0,90,160,3,'#7a6a5a')+rect(0,97,160,3,'#7a6a5a')+rect(44,76,38,13,'#e4573d',3)+rect(86,78,34,11,'#3f7fc0',2)+circ(54,90,3.5,'#333')+circ(72,90,3.5,'#333')+circ(94,90,3.5,'#333')+circ(112,90,3.5,'#333');},
factory:function(v){return rect(0,78,160,26,'#a9b98a')+rect(30,52,64,28,'#b5533a')+tri(30,52,21,11,'#8c3f2b')+tri(51,52,21,11,'#8c3f2b')+tri(72,52,21,11,'#8c3f2b')+rect(104,28-v,10,52+v,'#c98f63')+rect(122,36,10,44,'#c98f63')+circ(114,20,7,'#fff')+circ(124,13,9,'#fff')+circ(136,8,7,'#fff')+rect(40,60,10,8,'#fff3b0')+rect(56,60,10,8,'#fff3b0')+rect(72,60,10,8,'#fff3b0');},
north:function(v){return rect(0,0,160,78,'#1d3a5f')+'<path fill="#57e0a4" opacity=".65" d="M0 34q40 -30 80 -8t80 -14v16q-40 14 -80 2t-80 20z"/>'+circ(30,16,1.4,'#fff')+circ(70,10,1.2,'#fff')+circ(126,40,1.4,'#fff')+circ(150,14,1.2,'#fff')+'<path fill="#fff" d="M0 78q60 -14 160 0v26H0z"/>'+(v%2?'<path fill="#dcecf7" d="M56 86a24 22 0 0 1 48 0z"/>'+rect(74,74,12,12,'#1d3a5f',5):tri(56,86,40,34,'#c98f63')+tri(70,86,12,16,'#5b3a26'))+fir(130,86,22,'#4d8f86');},
village:function(v){return rect(0,74,160,30,'#8fcf79')+house(26,82,34,20,'#c98f63','#b5533a')+house(84,80,28,18,'#7fb0d6','#5f6b8c')+circ(134,62,14,'#4aa564')+rect(132,72,4,14,'#7a5538')+circ(129,60,2.4,'#e4573d')+circ(139,66,2.4,'#e4573d')+'<path stroke="#fff" stroke-width="2.4" d="M6 92h50M10 87v10M20 87v10M30 87v10M40 87v10M50 87v10"/>'+(v%2?circ(70,88,3.4,'#fff')+circ(74,85,2.2,'#fff'):'');},
space:function(){return rect(0,0,160,104,'#2b2a63')+circ(128,24,13,'#f6e3a1')+circ(123,21,3,'#dcc57c')+circ(24,20,1.4,'#fff')+circ(48,42,1.2,'#fff')+circ(104,52,1.3,'#fff')+circ(16,60,1.2,'#fff')+'<path fill="#fff" d="M70 78V42q10 -22 20 0v36z"/>'+circ(80,48,5,'#6cc3f0')+'<path fill="#e4573d" d="M70 60l-10 20h10zM90 60l10 20h-10z"/><path fill="#ffb52e" d="M73 79h14l-7 18z"/>'+rect(0,96,160,8,'#4f4d94');}
};
function pic(k,lock){var r=reg(k),p=PAL[k%PAL.length],id='vyA'+k,gold=!lock&&stars(k)>=30;
if(lock)return'<svg viewBox="0 0 160 104" width="100%" aria-hidden="true">'+rect(0,0,160,104,'#dfe8ee',8)+'<text x="80" y="64" text-anchor="middle" font-size="34">✉️</text></svg>';
return'<svg viewBox="0 0 160 104" width="100%" aria-hidden="true"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+p[0]+'"/><stop offset="1" stop-color="'+p[1]+'"/></linearGradient><clipPath id="'+id+'c"><rect x="4" y="4" width="152" height="96" rx="5"/></clipPath></defs>'+
rect(0,0,160,104,gold?'#f0b429':'#fff',8)+'<g clip-path="url(#'+id+'c)">'+rect(0,0,160,104,'url(#'+id+')')+circ(22+(k*37)%60,20,8,'#fff3b0')+DR[r.sc]((k*7)%5)+'</g></svg>';}
var SAY={city:['Дворы тут большие, а мест всё равно нет!','Big yards here, and still nowhere to park!'],church:['Колокола с утра звонят. Красота, хоть и не выспалась.','Bells ring from early morning. Lovely, though I hardly slept.'],sea:['Ноги намочила, чайку покормила. Пирожком.','Got my feet wet and fed a seagull. A pie.'],
river:['Каталась на теплоходе. Капитан паркуется лучше Толика!','Took a river boat. The captain parks better than Tolik!'],mount:['Высоко! Зато машин наверху почти нет.','So high up! Hardly any cars at the top, though.'],steppe:['Простор такой, что и парковать не надо.','So much space there’s no need to park at all.'],
taiga:['Кругом ёлки. Одну чуть не увезла домой.','Fir trees everywhere. Nearly took one home.'],factory:['Гудок в семь утра. Наш человек гудит!','The factory whistle blows at seven. My kind of place!'],north:['Небо зелёное светится! Барсик бы обалдел.','The sky glows green! Barsik would be amazed.'],
village:['Огурцы свои, молоко своё, стоянка у забора.','Home-grown cucumbers, fresh milk, parking by the fence.'],space:['Тут даже ракеты выезжают по очереди!','Even the rockets take turns leaving here!']};
var PER=innerHeight<700?4:6;
function css(){if(D.getElementById('vyAcss'))return;var s=D.createElement('style');s.id='vyAcss';s.textContent=
'.vyAg{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0}.vyAc{border:0;padding:5px 5px 7px;border-radius:12px;background:#eef5f9;color:#17324a;font:600 14px/1.2 Rubik,Arial,sans-serif;cursor:pointer;min-width:0}'+
'.vyAc svg,.vyAb svg{display:block;border-radius:8px}.vyAc b{display:block;margin-top:5px;min-height:34px;overflow-wrap:break-word}.vyAc small{font-size:14px;color:#4b6273}.vyAc[disabled]{opacity:.75;cursor:default}'+
'.vyAn{display:flex;align-items:center;justify-content:space-between;gap:8px;font:700 16px Rubik,Arial,sans-serif}.vyAn .btn{min-width:52px;min-height:48px}.vyAn .btn[disabled]{opacity:.35}'+
'.vyAb{max-width:290px;margin:8px auto}.vyAp{max-width:190px;margin:4px auto 6px}.vyAp svg{display:block}';D.head.appendChild(s);}
function left(){return 10-(((VY.S&&VY.S.unlocked)||1)-1)%10;}
function leftTxt(){var n=left();return en()?n+(n===1?' yard':' yards'):n+' '+(n===1?'двор':n<5?'двора':'дворов');}
function open(pg){css();var g=got(),last=Math.floor(g/PER),i,h='';if(pg===undefined){pg=Math.floor(Math.max(0,g-1)/PER);ev('open',g);}pg=Math.max(0,Math.min(last,pg));
for(i=pg*PER;i<pg*PER+PER;i++){var lk=i>=g;h+='<button class="vyAc noenter" type="button" data-k="'+i+'"'+(lk?' disabled':'')+'>'+pic(i,lk)+'<b>'+UI.esc(rname(i))+'</b><small>'+(lk?(i===g?T('ещё ','in ')+leftTxt():T('впереди','ahead')):'⭐ '+stars(i)+T(' из 30',' of 30'))+'</small></button>';}
var m=VY.modal('<h2>🗺 '+T('Атлас','Atlas')+'</h2><p>'+T('Открытка за каждые 10 дворов. Все 30 звёзд — золотая рамка.','A postcard for every 10 yards. All 30 stars earn a gold frame.')+'</p><div class="vyAg">'+h+'</div>'+
'<div class="vyAn"><button class="btn noenter" id="vyAl"'+(pg<1?' disabled':'')+' aria-label="'+T('Раньше','Earlier')+'">‹</button><span>'+(pg+1)+T(' из ',' of ')+(last+1)+'</span><button class="btn noenter" id="vyAr"'+(pg>=last?' disabled':'')+' aria-label="'+T('Дальше','Later')+'">›</button></div><div class="row"><button class="btn green" id="vyAx">'+T('Закрыть','Close')+'</button></div>');
if(!m)return;[].forEach.call(m.querySelectorAll('[data-k]'),function(b){b.onclick=function(){card(+b.getAttribute('data-k'),pg);};});
D.getElementById('vyAl').onclick=function(){open(pg-1);};D.getElementById('vyAr').onclick=function(){open(pg+1);};D.getElementById('vyAx').onclick=function(){VY.hide();};}
function card(k,pg){var w=weak(k),t=SAY[reg(k).sc],n=stars(k);ev('card',k+1);
var m=VY.modal('<h2>'+UI.esc(rname(k))+'</h2><div class="vyAb">'+pic(k)+'</div><p>'+T('Баба Шура: «'+t[0]+'»','Granny Shura: “'+t[1]+'”')+'</p><p><b>⭐ '+n+T(' из 30',' of 30')+'</b>'+(w<0?' · '+T('золотая рамка!','gold frame!'):'')+'</p><div class="row">'+
(w>=0?'<button class="btn green" id="vyAgo">'+T('Добрать звёзды · двор ','Get the stars · yard ')+(w+1)+'</button>':'')+'<button class="btn" id="vyAx">'+T('Назад','Back')+'</button></div>');
if(!m)return;var b=D.getElementById('vyAgo');if(b)b.onclick=function(){ev('go',k+1);VY.hide();VY.start(w);};D.getElementById('vyAx').onclick=function(){open(pg);};}
mapSlots.push({id:'vy-atlas',order:2,zone:'top',render:function(){var g=got();if(((VY.S&&VY.S.unlocked)||1)<4)return null;
return'<div class="rpRt vyAt"><button class="rpLine noenter" type="button"><span class="rpLi">🗺</span><span class="rpLt"><b>'+T('Атлас: ','Atlas: ')+(g?T('открыток ','postcards ')+g:T('первая открытка','first postcard'))+'</b><small>'+T('следующая — через ','next one in ')+leftTxt()+'</small></span><i class="rpLg">›</i></button></div>';},
mount:function(el){var b=el.querySelector('button');if(b)b.onclick=function(){try{SND.tap();}catch(e){}open();};}});
var rp0=W.regionParty;
if(typeof rp0==='function')W.regionParty=function(k){var r=rp0.apply(this,arguments);try{var c=D.getElementById('mcard'),t=c&&c.querySelector('.trip');if(t){css();var d=D.createElement('div');d.className='vyAp';d.innerHTML=pic(k);t.parentNode.insertBefore(d,t);
var p=D.createElement('p');p.textContent=T('✉️ Новая открытка в Атласе','✉️ A new postcard in the Atlas');t.parentNode.insertBefore(p,t);}}catch(e){}return r;};
W.VYATL={open:open,card:card,got:got,reg:reg,pic:pic,name:rname};
})();