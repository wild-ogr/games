'use strict';
/* ob2-mail — окно «Написать воеводе Потапу» (поток VKT, буст_в2.0, бэклог Б5). Грузится по требованию: OB2.need из js/ob2-vkt.js (входы, флаг mail — там).
   Текст ≤ 500 знаков (ссылки, почта, телефоны вычищаются) → STAT mail {a:'send', f, n, l} + куски fb {m ≤ 40, n, of, k, l}
   (как у Зины и «Книги жалоб» Гастронома; report.py склеивает «Отзывы игроков»; модуль STAT режет строки до 40). Не чаще раза в 20 с. Без ?. ?? */
window.O2M_INIT=function(){   /* uq 26.12: файл теперь несёт и «Памятное» (ниже) и может прийти раньше OB2MAIL — письмо заводит js/ob2-vkx.js */
  var M=window.OB2MAIL;if(!M||M.open)return;
  var MAX=500,CH=40,sentT=0;
  function el(id){return document.getElementById(id);}
  function click(){try{SND.click();}catch(e){}}
  function scrub(t){t=String(t==null?'':t).replace(/[\u0000-\u001f]+/g,' ');
    // LTG-OB 24.10: как у Зины + «голые» домены и мессенджеры (vk.com/…, t.me/…, ok.ru, что-то.ru/.рф/.com/.net/.org/.su/.me/.io) и @ник
    t=t.replace(/(?:https?:\/\/|www\.)\S+/gi,'[ссылка]').replace(/\S+@\S+\.\S+/g,'[почта]')
      .replace(/(^|[^a-zа-яё0-9@.\-])((?:[a-zа-яё0-9-]+\.)+(?:ru|рф|com|net|org|su|me|io)(?![a-zа-яё0-9])(?:\/\S*)?)/gi,'$1[ссылка]')
      .replace(/(^|\s)@[a-z0-9_]{3,}/gi,'$1[ссылка]').replace(/(?:\+?\d[\d\s()-]{5,}\d)/g,'#');
    return t.replace(/\s+/g,' ').replace(/^\s+|\s+$/g,'').slice(0,MAX);}
  function send(txt,o){var t=scrub(txt),i,n=0,l=typeof S!=='undefined'?Math.floor(+S.wins||0):0;if(t.length<2)return 0;
    if(Date.now()-sentT<20e3)return -1;sentT=Date.now();o=o||{};
    M.st('send',o.f,o.k?{n:t.length,k:o.k}:{n:t.length});
    for(i=0;i<t.length;i+=CH)n++;
    for(i=0;i<n;i++){var p={m:t.slice(i*CH,i*CH+CH),n:i+1,of:n};if(!i){if(o.k)p.k=o.k;p.l=l;}try{STAT.ev('fb',p);}catch(e){}}
    try{if(STAT.flush)STAT.flush();}catch(e){}
    return n;}
  var TOP=[['like',Lg('👍 Хвалю','👍 Praise')],['bug',Lg('🐞 Ошибка','🐞 Bug')],['idea',Lg('💡 Идея','💡 Idea')],['hard',Lg('⚔ Трудно','⚔ Too hard')]];
  function css(){if(el('o2mCss'))return;var c=document.createElement('style');c.id='o2mCss';c.textContent=
    '.o2m-say{font-size:16px;margin:0 0 10px;text-align:left}'+
    '.o2m-top{display:flex;flex-wrap:wrap;justify-content:center;margin:0 0 8px}.o2m-top button{margin:3px}'+
    '.o2m-chip{font:inherit;font-size:14.5px;font-weight:700;min-height:44px;padding:6px 12px;border-radius:999px;border:2px solid #b89a6a;background:#fff8e8;color:#4a2f14;cursor:pointer}'+
    '.o2m-chip.on{border-color:#2f6a3a;background:#2f6a3a;color:#fff}'+
    '.o2m-txt{display:block;box-sizing:border-box;width:100%;min-height:110px;max-height:34vh;padding:10px 12px;border-radius:12px;border:2px solid #b89a6a;font:inherit;font-size:16px;resize:vertical;background:#fff;color:#2a1c0c;-webkit-user-select:text;user-select:text}'+
    '.o2m-txt:focus{outline:none;border-color:#2f6a3a}'+
    '.o2m-cnt{display:flex;justify-content:space-between;align-items:flex-start;margin:6px 0 4px;font-size:13.5px;text-align:left}.o2m-cnt b{white-space:nowrap;margin-left:8px}'+
    '@media (max-height:600px){.o2m-say{font-size:14.5px;margin-bottom:6px}.o2m-txt{min-height:80px}}';
    (document.head||document.documentElement).appendChild(c);}
  // f — откуда: about (⚙, «Об игре»; старое 'set' → about) | win (окно победы); back — куда вернуться (без него — закрыть окно)
  function open(f,back){css();f=f==='win'?'win':'about';var k='',sent=0;
    try{STAT.screen('mail');}catch(e){}M.st('open',f);
    showModal('<h3>'+Lg('✉️ Письмо воеводе Потапу','✉️ A letter to Commander Potap')+'</h3>'+
      '<p class="o2m-say">'+Lg('Пиши как есть: что по душе, что не так, где нечисть совсем распоясалась. Прочитаю всё — между двумя набегами.',
        'Tell it straight: what you like, what is wrong, where the monsters got out of hand. I will read every word — between two raids.')+'</p>'+
      '<div class="o2m-top">'+TOP.map(function(t){return '<button class="o2m-chip" data-k="'+t[0]+'">'+t[1]+'</button>';}).join('')+'</div>'+
      '<textarea id="o2mTxt" class="o2m-txt" maxlength="'+MAX+'" rows="5" placeholder="'+Lg('Здравия желаю, воевода! …','Greetings, Commander! …')+'"></textarea>'+
      '<div class="o2m-cnt"><small>'+Lg('Имя, телефон и почту не пиши — гонец всё равно не запомнит.','No name, phone or e-mail, please — the messenger forgets them anyway.')+'</small><b id="o2mCnt">0 / '+MAX+'</b></div>'+
      '<div class="btns"><button class="btn ghost" id="o2mNo">'+Lg('Не сейчас','Not now')+'</button><button class="btn big" id="o2mSend" disabled>'+Lg('Отправить ✉️','Send ✉️')+'</button></div>','mail');
    var ta=el('o2mTxt'),bs=el('o2mSend'),cn=el('o2mCnt');
    function upd(){var n=ta.value.replace(/^\s+|\s+$/g,'').length;cn.textContent=Math.min(ta.value.length,MAX)+' / '+MAX;bs.disabled=n<2;}
    ta.oninput=upd;
    var chips=[].slice.call(document.querySelectorAll('#mBody .o2m-chip'));
    chips.forEach(function(b){b.onclick=function(){click();var on=!b.classList.contains('on');chips.forEach(function(x){x.classList.remove('on');});
      if(on)b.classList.add('on');k=on?b.getAttribute('data-k'):'';};});
    function done(){if(back)back();else hideModal();}
    el('o2mNo').onclick=function(){click();if(!sent)M.st('cancel',f);done();};
    bs.onclick=function(){click();var r=0;try{r=send(ta.value.slice(0,MAX),{f:f,k:k});}catch(e){r=1;}
      if(r===-1){try{toast(Lg('Гонец ещё в пути с прошлым письмом — подожди минутку','The messenger is still on the road — wait a minute'));}catch(e){}return;}
      if(!r)return;sent=1;M.mem('n',M.mem('n')+1);M.mem('d',M.day());
      showModal('<h3>'+Lg('Спасибо, прочитаем!','Thank you, we will read it!')+'</h3><p class="o2m-say" style="text-align:center">'+
        Lg('Гонец ускакал — даже коня не забыл. Письмо у меня — прочитаю между набегами. Лично ответить не смогу, но каждое письмо читаю сам.',
           'The messenger rode off — and even remembered his horse. I will read it between raids. I cannot answer in person, but I read every letter myself.')+
        '</p><div class="btns"><button class="btn big" id="o2mOk">'+Lg('Так точно!','Yes, sir!')+'</button></div>','mail');
      el('o2mOk').onclick=function(){click();done();};};
  }
  M.open=open;M.send=send;M.scrub=scrub;
};
/* >>>KIT копия js/hero-kit.js из игры «Богатырь»: здесь не править, обновлять скриптом platnoe/oborona-skripty/kit.py */
/* ===== hero-kit.js — «СБОРНЫЙ ГЕРОЙ»: рисунок человека из частей. НИ ОТ ЧЕГО НЕ ЗАВИСИТ (ни от игры, ни от других файлов), старый синтаксис (ES5).
   Берут: Богатырь («Свой богатырь»), Оборона («Свой воин»). Правки — только здесь, в другую игру файл копируется целиком.
   HERO_KIT.draw(g, герой, {step:0|1, gear:{h,a,m}, bust:1}) — рисует в «мировых» единицах: центр (0,0), ступни y≈22, макушка y≈-21 (в шлеме до -36), кисти (12,10) и (-12,11), лицом вправо.
        step — фаза шага; gear — ступени снаряжения 0–2 (щит за спиной, наплечники, наручи; не нужно — не передавать).
   HERO_KIT.canvas(герой, пиксели, {bust, step, gear}) → <canvas> · HERO_KIT.code(герой) → строка из 18 знаков для сохранения · HERO_KIT.parse(строка) → герой (любой мусор → исправный герой)
   HERO_KIT.rand(пол 0|1) → случайный складный герой · HERO_KIT.FACES — готовые лица · HERO_KIT.P — части: [{k:'ключ', n:'Название', o:[…названия или цвета], c:1 — цвета}].
   Герой — объект чисел: s пол(0 м,1 ж) a возраст k кожа f лицо e глаза b брови n нос m рот h волосы c цвет волос d борода t шапка o наряд u цвет наряда v второй цвет w плащ x приметы (сумма: 1 очки, 2 веснушки, 4 родинка, 8 шрам, 16 серьги, 32 бусы). */
var HERO_KIT=(function(){'use strict';
var TAU=Math.PI*2,KEYS='sakfebnmhcdtouvwx';
var SKIN=['#fbdcc2','#f4c9a3','#e9b78b','#d29a6c','#a8734a','#7a4e33'];
var HAIR=['#2a1c16','#4a2f1e','#7a4a28','#a8622c','#c9822f','#e0b050','#f0d68c','#b03a1c','#8d8b8a','#eeeae2'];
var EYES=['#5a3a1e','#2f6fb0','#3d8a4a','#6b7480','#1d1b2a'];
var COL=['#c8392f','#e07a2a','#e6b53a','#4f9a45','#1f7a6a','#2d6fd6','#2f3f8a','#7a3a9a','#d2578f','#f0ece0','#8a6a44','#34343e'];
var GD='#e6b53a',ST='#c2ccd8';
var P=[
 {k:'s',n:'Кто',en:'Who',o:['Он','Она'],eo:['He','She']},
 {k:'a',n:'Возраст',en:'Age',o:['Молодой','Взрослый','В годах','Почтенный'],of:['Молодая','Взрослая','В годах','Почтенная'],eo:['Young','Adult','Older','Elder']},
 {k:'k',n:'Кожа',en:'Skin',c:1,o:SKIN},
 {k:'f',n:'Лицо',en:'Face',o:['Круглое','Овальное','Широкое','Узкое'],eo:['Round','Oval','Broad','Narrow']},
 {k:'e',n:'Глаза',en:'Eyes',c:1,o:EYES},
 {k:'b',n:'Брови',en:'Brows',o:['Ровные','Густые','Дугой','Строгие'],eo:['Straight','Thick','Arched','Stern']},
 {k:'n',n:'Нос',en:'Nose',o:['Кнопкой','Прямой','С горбинкой','Картошкой'],eo:['Button','Straight','Aquiline','Round']},
 {k:'m',n:'Улыбка',en:'Mouth',o:['Лёгкая','Спокойный','Широкая','Усмешка'],eo:['Light','Calm','Wide','Smirk']},
 {k:'h',n:'Волосы',en:'Hair',o:['Нет','Коротко','На пробор','Чуб','Кудри','Вихры','До плеч','Длинные','Коса','Две косы','Пучок','Каре','Хвост','Венок из кос'],eo:['None','Short','Parted','Forelock','Curls','Messy','Shoulder','Long','Braid','Two braids','Bun','Bob','Ponytail','Braid crown']},
 {k:'c',n:'Цвет волос',en:'Hair colour',c:1,o:HAIR},
 {k:'d',n:'Борода',en:'Beard',m:1,o:['Нет','Щетина','Усы','Бородка','Короткая','Окладистая','Длинная','Коса','Усы вниз'],eo:['None','Stubble','Moustache','Goatee','Short','Full','Long','Braided','Droopy']},
 {k:'t',n:'Шапка',en:'Headwear',o:['Нет','Шлем','Шлем с крылом','Меховая','Боярская','Колпак','Венец','Кокошник','Платок','Венок'],eo:['None','Helmet','Winged helm','Fur cap','Boyar hat','Felt cap','Crown','Kokoshnik','Scarf','Wreath']},
 {k:'o',n:'Наряд',en:'Outfit',o:['Рубаха','Кольчуга','Кафтан','Латы','Сарафан','Шуба'],eo:['Shirt','Chainmail','Kaftan','Plate','Sarafan','Fur coat']},
 {k:'u',n:'Цвет наряда',en:'Outfit colour',c:1,o:COL},
 {k:'v',n:'Второй цвет',en:'Second colour',c:1,o:COL},
 {k:'w',n:'Плащ',en:'Cloak',o:['Нет','Есть'],eo:['No','Yes']},
 {k:'x',n:'Приметы',en:'Features',b:1,o:['Очки','Веснушки','Родинка','Шрам','Серьги','Бусы'],eo:['Glasses','Freckles','Mole','Scar','Earrings','Beads']}
];
var MAX={};P.forEach(function(p){MAX[p.k]=p.b?1<<p.o.length:p.o.length;});
/* ---------- краски и примитивы ---------- */
function hx(c){return [parseInt(c.substr(1,2),16),parseInt(c.substr(3,2),16),parseInt(c.substr(5,2),16)];}
function mix(a,b,t){var x=hx(a),y=hx(b),i,r='#',v;for(i=0;i<3;i++){v=Math.round(x[i]+(y[i]-x[i])*t);r+=(v<16?'0':'')+v.toString(16);}return r;}
function sh(c,t){return t<0?mix(c,'#000000',-t):mix(c,'#ffffff',t);}
function ink(c){return mix(c,'#1c0d0a',.66);}
function gr(g,x,y,r,c,hl,dk){var q=g.createRadialGradient(x-r*.32,y-r*.42,r*.05,x,y,r*1.08);q.addColorStop(0,sh(c,hl==null?.34:hl));q.addColorStop(.55,c);q.addColorStop(1,sh(c,dk==null?-.3:dk));return q;}
/* фигура: M/L/Q/C числами — [[x,y],[x,y] линия,[cx,cy,x,y] дуга,[a,b,c,d,x,y] кривая]; z — замкнуть */
function path(g,a,z){var i,p;g.beginPath();g.moveTo(a[0][0],a[0][1]);for(i=1;i<a.length;i++){p=a[i];if(p.length===2)g.lineTo(p[0],p[1]);else if(p.length===4)g.quadraticCurveTo(p[0],p[1],p[2],p[3]);else g.bezierCurveTo(p[0],p[1],p[2],p[3],p[4],p[5]);}if(z!==0)g.closePath();}
function box(a){var x0=99,y0=99,x1=-99,y1=-99,i,p,n;for(i=0;i<a.length;i++){p=a[i];n=p.length;x0=Math.min(x0,p[n-2]);x1=Math.max(x1,p[n-2]);y0=Math.min(y0,p[n-1]);y1=Math.max(y1,p[n-1]);}return [(x0+x1)/2,(y0+y1)/2,Math.max(x1-x0,y1-y0)/2];}
function shp(g,a,c,o){o=o||{};var b=box(a);path(g,a);g.fillStyle=o.flat?c:gr(g,b[0],b[1],b[2],c,o.hl,o.dk);g.fill();if(o.ol!==0){g.lineWidth=o.lw||.95;g.strokeStyle=ink(c);g.stroke();}}
function ell(g,x,y,rx,ry,c,o){o=o||{};g.beginPath();g.ellipse(x,y,rx,ry,o.rot||0,0,TAU);g.fillStyle=o.flat?c:gr(g,x,y,Math.max(rx,ry),c,o.hl,o.dk);g.fill();if(o.ol!==0){g.lineWidth=o.lw||.95;g.strokeStyle=ink(c);g.stroke();}}
function ln(g,a,c,w){path(g,a,0);g.lineWidth=w;g.strokeStyle=c;g.stroke();}
function dot(g,x,y,r,c){g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=c;g.fill();}
function clipDo(g,a,fn){g.save();path(g,a);g.clip();fn();g.restore();}

/* ---------- голова: центр (1,-9) ---------- */
var FACE=[
 [[-10.6,-10],[-10.8,-20.6,1,-20.8],[13,-20.6,12.9,-9.5],[12.6,2.2,2.4,2.4],[-9.6,2,-10.6,-10]],
 [[-9.8,-11],[-10.2,-21.4,1,-21.4],[12.4,-21.2,12.4,-10.5],[12,.4,8.4,2.4],[5.4,4,2.2,3.4],[-8.8,1.6,-9.8,-11]],
 [[-10.6,-11],[-10.8,-20.8,1,-21],[13,-20.8,13.2,-10],[13.6,-2,11,1],[8.6,3.2,3,3.1],[-4,3,-7.6,.2],[-10.8,-3,-10.6,-11]],
 [[-9,-11.5],[-9.4,-21.8,1,-21.8],[11.8,-21.6,11.7,-11],[11.6,-3,8.2,2.4],[6.2,5,4,4.6],[-2,3.6,-6.4,-2.6],[-8.8,-6,-9,-11.5]]];
function hairCol(h){var c=HAIR[h.c];return h.a===3?mix(c,'#ebe7df',.82):h.a===2?mix(c,'#c9c5bf',.42):c;}
var LOW={6:1,7:1,8:1,9:1,10:1,11:1,12:1,13:1};
function cover(h){return h.t>0&&h.t!==6&&h.t!==9;} /* шапка закрывает темя */
/* волосы ЗА головой и за спиной */
function hairBack(g,h,H){var i,k=h.h;
 if(h.t===8&&k!==8&&k!==9)return;
 if(k===6)shp(g,[[-9,-14],[-15,-6,-13,2],[-10,6,-4,3],[2,-10],[-9,-14]],H);
 if(k===7){shp(g,[[-8,-16],[-17,-8,-15.4,4],[-17,11,-13.6,16],[-9.6,17.4,-5,13],[1,4,2,-8],[-8,-16]],H);ln(g,[[-11.6,-4],[-13.4,5,-11.6,14]],ink(H),.6);ln(g,[[-8.4,-1],[-9.8,6,-8.6,13]],ink(H),.6);}
 if(k===8||k===9){for(i=0;i<5;i++)ell(g,-10.6-(i<3?i:4-i)*.9,-1+i*4.5,3.7-i*.28,3,H,{rot:i%2?.35:-.35});ell(g,-11,19.4,1.7,2.6,H);shp(g,[[-13.4,16.4],[-8.4,16.4],[-9.2,18.4],[-12.8,18.4]],COL[h.v]);
  shp(g,[[-10.9,18],[-15,20.4,-14.6,17.4],[-12.6,16.4,-10.9,18]],COL[h.v],{lw:.6});shp(g,[[-10.9,18],[-6.8,20.4,-7.2,17.4],[-9.2,16.4,-10.9,18]],COL[h.v],{lw:.6});}
 if(k===10&&!cover(h)){ell(g,-7.6,-19,5.4,5,H);ln(g,[[-10.6,-20.6],[-7.6,-23,-4.4,-20.4]],ink(H),.6);ln(g,[[-11.4,-18],[-7.6,-20,-3.8,-17.6]],ink(H),.6);}
 if(k===10&&cover(h))ell(g,-10.4,-5,4.4,4.2,H);
 if(k===11)shp(g,[[-9,-15],[-15.6,-6,-13,1.6],[-9,4,-4.6,1.2],[1,-10],[-9,-15]],H);
 if(k===12){shp(g,[[-7,-15],[-18.6,-17.4,-18,-4],[-18.6,3,-14.4,7.6],[-13.4,1,-11.4,-3],[-9.4,-8,-7,-10],[-7,-15]],H);ln(g,[[-10,-13.4],[-15.6,-11,-15.4,0]],ink(H),.6);ell(g,-8.4,-13,1.8,3,COL[h.v],{rot:.3});}
 if(k===13)ell(g,-9.6,-4,3.6,4.4,H);}
/* волосы ПОВЕРХ головы */
function hairFront(g,h,H,F){var k=h.h,I=ink(H),i,a,c=cover(h);if(!k)return;
 if(h.t===8)return; /* платок закрывает всё, кроме чёлки (рисует сам) */
 function cap(low){clipDo(g,F,function(){shp(g,[[-14,low],[-14,-26],[16,-26],[16,-13.4],[9,-17.4,1.4,-15.4],[-3.4,-14,-4.6,-9.4],[-5,low-1,-7.4,low]],H,{ol:0});});
  ln(g,[[12.4,-14.2],[8,-17,1.4,-15.4],[-3.4,-14,-4.6,-9.4],[-5,low-1,-7.4,low]],I,.85);path(g,F);g.save();g.clip();g.restore();ln(g,[[-7.6,low],[-11.4,-6,-10.4,-12],[-9.4,-21.4,1,-21.6],[10.4,-21.4,12.6,-13.8]],I,.95);}
 if(k===1){cap(-3.6);if(!c)ln(g,[[-7,-15],[-4.6,-19,.6,-19.2]],sh(H,.28),1.1);}
 else if(k===2){cap(-3.6);shp(g,[[-2.6,-22.4],[6,-23.4,11,-19.4],[13.8,-16.4,12.9,-11],[10.6,-15.2,5.4,-15.6],[0,-16.4,-2.6,-22.4]],H);if(!c)ln(g,[[-2.6,-22.2],[-1.4,-19,1.2,-17.2]],I,.7);}
 else if(k===3){if(!c){clipDo(g,F,function(){g.globalAlpha=.32;shp(g,[[-14,-4],[-14,-26],[16,-26],[13,-15],[3,-17],[-4,-10],[-7,-4]],H,{ol:0,flat:1});g.globalAlpha=1;});
   shp(g,[[-1.4,-20.6],[1,-26,7.4,-24.6],[14,-22.6,14.4,-14.4],[14.8,-9.6,12.4,-6.4],[12.4,-13,8.6,-16.2],[4,-19,-1.4,-20.6]],H);ln(g,[[2.6,-22],[10.4,-21.4,12.4,-12]],I,.6);}else shp(g,[[4,-15],[14.6,-17,14.2,-7.4],[11.4,-12.4,4,-13]],H);}
 else if(k===4){a=c?[[-9.6,-9,3.6],[-10.8,-4.4,3.2],[-7.4,-3,2.6]]:[[-9.6,-4.4,3.2],[-11,-9.4,3.8],[-9.6,-15,4.2],[-5,-19.6,4.5],[1.2,-21.2,4.6],[7.4,-19.6,4.3],[11.2,-15.6,3.5],[-4.4,-15,3.6],[1.4,-16.8,3.4],[6.4,-15.8,2.8]];
  for(i=0;i<a.length;i++){ell(g,a[i][0],a[i][1],a[i][2],a[i][2]*.95,H,{hl:.28,lw:.8});ln(g,[[a[i][0]-a[i][2]*.4,a[i][1]+.4],[a[i][0],a[i][1]-a[i][2]*.6,a[i][0]+a[i][2]*.5,a[i][1]]],I,.45);}}
 else if(k===5){cap(-3);if(!c)shp(g,[[-10.6,-11],[-15.4,-13.4],[-10.8,-16],[-13,-21.4],[-6.8,-20.6],[-6,-26],[-.6,-22.6],[3.4,-27],[5.4,-22.4],[11,-24.6],[10.6,-19],[15.4,-17.4],[12.4,-14.6],[13,-10.4],[9.6,-14.6],[6.4,-12.6],[4.6,-16],[.4,-12.8],[-1.2,-16],[-5,-11.6],[-7,-13],[-10.6,-11]],H,{hl:.26});}
 else if(k===6||k===7){cap(-2);shp(g,[[-1.6,-22],[-9,-22.4,-11.4,-14],[-13.6,-6,-11.4,1.6],[-8.6,3.8,-6.2,1.4],[-7,-5,-4.6,-9.6],[-3,-14.4,3,-17],[-1.6,-22]],H);shp(g,[[-1.6,-22],[8,-24,12,-17.6],[14.6,-12,13.4,-5.4],[12,-8.6,11.6,-12],[8,-15.6,3,-17],[-1.6,-22]],H);ln(g,[[-8.4,-14.6],[-10,-7,-8.8,.4]],I,.55);if(!c)ln(g,[[5,-20.4],[9.4,-19.6,11.4,-15.4]],sh(H,.32),1);}
 else if(k===11){cap(-2);shp(g,[[-1,-22.2],[-10.4,-22,-12,-13],[-14,-4,-11.6,1.6],[-8,3,-5.2,.6],[-6.4,-5,-5,-10.4],[4,-13.2,12.9,-10.6],[13.6,-20.6,-1,-22.2]],H);ln(g,[[-4,-15],[4,-17,11,-13.4]],sh(H,.3),.9);}
 else{ /* гладкие, убранные назад: косы, пучок, хвост, венок */
  cap(-3);shp(g,[[.6,-21.8],[9,-22,12.4,-15.4],[13.4,-12.6,12.7,-9.4],[10.6,-14.4,4.4,-16.4],[-2.6,-14.6,-5.4,-7],[-6.6,-3.6,-8.2,-3],[-11.4,-8,-10,-14],[-7.8,-21.4,.6,-21.8]],H);ln(g,[[.6,-21.6],[3.4,-19,4.4,-16.6]],I,.7);ln(g,[[-1,-20],[-7,-17,-8,-6]],I,.5);
  if(!c)ln(g,[[-6.6,-15.6],[-4,-19.4,.4,-19.8]],sh(H,.32),1.1);if(k===9)for(i=0;i<4;i++)ell(g,10.6-i*.4,2.6+i*3.8,2.7-i*.25,2.5,H,{rot:i%2?.4:-.4}),i===3&&ell(g,9.6,16.6,1.6,1.2,COL[h.v]);
  if(k===13&&!c)for(i=0;i<8;i++)ell(g,-9+i*3,-17.4-Math.sin((i+.5)/8*Math.PI)*5.4,2.7,2.3,H,{rot:i%2?.7:-.4,lw:.75});}}
function eyes(g,h,H){var f=h.s,i,x,r,y=-9.3,c=EYES[h.e],bc=mix(H,'#241410',h.a===3?.12:.4),old=h.a>=2,k,by,L,R,w,z;
 for(i=0;i<2;i++){x=i?9.7:3;r=i?2.35:2.6;z=i?1:-1;k=old?.94:1.14;g.beginPath();g.ellipse(x,y,r*.95,r*k,0,0,TAU);g.fillStyle='#fff';g.fill();g.save();g.clip();dot(g,x+.35,y+.2,r*.74,sh(c,-.12));dot(g,x+.4,y+.55,r*.52,sh(c,.22));dot(g,x+.38,y+.2,r*.4,'#160f14');dot(g,x+1,y-.75,r*.27,'#fff');dot(g,x-.5,y+1.1,r*.13,'rgba(255,255,255,.8)');
   g.fillStyle='rgba(60,25,15,.16)';g.fillRect(x-3,y-r*k,6,.9);g.restore();
   ln(g,[[x-r*.98,y-.5],[x-r*.6,y-r*(k+.42),x+r*.6,y-r*(k+.42),x+r*.98,y-.5]],'#2a1712',f?1.1:.8);ln(g,[[x-r*.7,y+r*k*.8],[x,y+r*(k+.22),x+r*.7,y+r*k*.8]],'rgba(60,25,15,.4)',.5);
   if(old)ln(g,[[x-r*.8,y+r*1.35],[x,y+r*1.75,x+r*.8,y+r*1.3]],mix(SKIN[h.k],'#7a2f1a',.3),.45);
   if(f){ln(g,[[x+z*r*.9,y-1],[x+z*(r+.7),y-1.5,x+z*(r+1.05),y-2.3]],'#2a1712',.75);ln(g,[[x+z*r*.6,y-2.1],[x+z*(r*.6+.5),y-2.7,x+z*(r*.6+.7),y-3.4]],'#2a1712',.6);}
   by=y-(old?4.3:4.8);L=x-2.6;R=x+2.6;w=h.b===1?(f?1.35:1.75):f?.9:1.2;
   if(h.b===2)ln(g,[[L,by+1],[x,by-1.8,R,by+.9]],bc,w);else if(h.b===3)ln(g,i?[[L,by+1.1],[R,by-.4]]:[[L,by-.4],[R,by+1.1]],bc,w+.2);else ln(g,[[L,by+.45],[x,by-.75,R,by+.4]],bc,w);}}
function face(g,h,H){var s=SKIN[h.k],d=mix(s,'#7a2f1a',.36),f=h.s,m=h.m,bd=h.d>3&&!f,lip=f?mix(s,'#c02a40',.62):mix(s,'#7a2a1a',.7);
 g.fillStyle='rgba(232,92,84,'+(f?.36:.24)+')';g.beginPath();g.ellipse(11,-4.7,2.1,1.5,0,0,TAU);g.fill();g.beginPath();g.ellipse(.2,-4.4,3,1.8,0,0,TAU);g.fill();
 if(h.x&2){g.fillStyle='rgba(165,84,40,.62)';[[.4,-5.4],[2.4,-4.6],[-1,-4.2],[9.6,-5.2],[11.4,-4.4],[1.3,-3.6]].forEach(function(q){g.beginPath();g.arc(q[0],q[1],.5,0,TAU);g.fill();});}
 if(h.a>=2){ln(g,[[-.9,-8.6],[-2.2,-8,-2.8,-7.2]],d,.55);ln(g,[[-.9,-9.8],[-2.4,-9.9,-3.2,-9.7]],d,.55);ln(g,[[3.6,-4.6],[2.6,-3.2,3,-1.8]],d,.6);if(h.a===3){ln(g,[[1.4,-6.1],[3.4,-5.4,5,-6]],d,.5);ln(g,[[8.8,-6.2],[10.4,-5.6,11.6,-6.2]],d,.5);if(!cover(h))ln(g,[[4,-15.4],[7,-16,10,-15.2]],d,.5);}}
 /* борода под носом и ртом */
 var y=-1.6;
 if(!f)beard(g,h,H);
 /* рот */
 if(m===2&&!(bd&&0)){path(g,[[4,y-.5],[8,y-.1,10.8,y-.8],[10,y+2.5,7.4,y+2.4],[4.8,y+2.2,4,y-.5]]);g.fillStyle='#6a1a1a';g.fill();g.save();g.clip();g.fillStyle='#fff';g.fillRect(3.6,y-1,8,1.6);g.restore();g.lineWidth=.6;g.strokeStyle=lip;g.stroke();}
 else if(f){var up=m===1?0:m===3?.5:.7;path(g,[[5,y],[6.3,y-1,7.4,y-.5],[8.6,y-1,9.9,y-up*.8],[8,y+1.7,5,y]]);g.fillStyle=lip;g.fill();ln(g,[[4.7,y-(m===1?0:.35)],[7.3,y+(m===1?.1:.8),10.2,y-(m===3?1.3:m===1?0:.55)]],ink(lip),.5);}
 else ln(g,m===1?[[5,y],[7.4,y+.25,9.8,y-.1]]:m===3?[[5.2,y+.2],[8.4,y+1,10.4,y-1.4]]:[[4.6,y-.5],[7.4,y+1.7,10.2,y-.7]],bd?'#6a241c':lip,1);
 /* нос */
 var N=sh(s,-.05);
 if(h.n===0){ell(g,8.2,-6,1.7,1.4,N,{lw:.6});}
 else if(h.n===1){path(g,[[7.2,-9.4],[8.2,-7.4,9.7,-5.4],[9,-4.3,6.8,-4.7]],0);g.fillStyle=N;g.fill();ln(g,[[7.3,-9.4],[8.2,-7.4,9.7,-5.4],[9,-4.3,6.8,-4.7]],d,.7);}
 else if(h.n===2){path(g,[[6.9,-10],[9.6,-8.8,10.3,-5.2],[9.2,-4,6.8,-4.6]],0);g.fillStyle=N;g.fill();ln(g,[[6.9,-10],[9.6,-8.8,10.3,-5.2],[9.2,-4,6.8,-4.6]],d,.75);}
 else{ell(g,8.3,-5.8,2.5,2,N,{lw:.65});ln(g,[[6.4,-5],[6,-6,6.6,-6.8]],d,.5);}
 if(h.x&4)dot(g,2.6,-2.6,.75,'#4a2418');
 if(h.x&8){ln(g,[[-.4,-6.8],[1.6,-3]],mix(s,'#b0483a',.6),.9);ln(g,[[-.6,-4.6],[1.6,-5.4]],mix(s,'#b0483a',.55),.55);}}
function beard(g,h,H){var k=h.d,I=ink(H),i;if(!k)return;
 function mus(big){shp(g,[[7.4,-4.1],[4.4,-5,1.6,big?-1.6:-2.2],[4.4,-1.6,7.4,-2.5],[10.4,-1.8,12.6,-2.6],[11,-5,7.4,-4.1]],H,{lw:.7});}
 if(k===1){clipDo(g,FACE[h.f],function(){g.fillStyle=mix(H,SKIN[h.k],.35);g.globalAlpha=.42;path(g,[[-7,-5],[-2,-3,2,-4.4],[7,-5.4,13,-4],[14,6],[-7,6]]);g.fill();g.globalAlpha=1;});return;}
 if(k===2){mus(1);return;}
 if(k===8){shp(g,[[7.4,-4.2],[3.6,-5,1.4,-1.4],[.4,2,1.4,6],[3.4,3,4,-.4],[5.4,-2.2,7.4,-2.4],[9.8,-2.2,10.8,-.4],[11,3,12.6,5.4],[14,1.4,13,-1.6],[11,-5,7.4,-4.2]],H,{lw:.75});return;}
 if(k===3){shp(g,[[4.4,.4],[7.4,1.6,10.4,.2],[10.6,5,7.6,7],[4.2,5,4.4,.4]],H,{lw:.75});mus(0);return;}
 /* с бакенбардами: 4 короткая, 5 окладистая, 6 длинная, 7 коса */
 var B=k===4?[[-6.6,-7],[-7,2.6,1.4,5.6],[7,7.4,11.4,3.4],[13.2,0,12.8,-4.4]]:k===5?[[-7.2,-7],[-10,5,-2,9.6],[5,13.2,11,8.6],[15,4,13,-4.6]]:k===6?[[-7.2,-7],[-9.6,4,-5,11],[-1,18.4,4.6,20.4],[10.6,17,12.8,9],[14.6,3,13,-4.6]]:[[-6.8,-7],[-8,3.4,.4,7.2],[7,9.6,11.6,5],[13.6,1,12.9,-4.4]];
 shp(g,B.concat([[10.8,-.8,7.4,-1],[3.4,-1,1.4,-3.6],[-2,-3.4,-4.2,-8]]),H);
 if(k===5||k===6){ln(g,[[-3.4,1],[-3.6,6,-1,k===6?12:8]],I,.55);ln(g,[[2,3],[2,8,4,k===6?17:10.6]],I,.55);ln(g,[[7.6,3.4],[8.6,7,7.4,k===6?15:10]],I,.55);}
 if(k===7){for(i=0;i<3;i++)ell(g,5.4,8.6+i*3.6,2.9-i*.35,2.4,H,{rot:i%2?.4:-.4,lw:.75});ell(g,5.4,18.4,1.8,1,GD,{lw:.6});ell(g,5.4,20.6,1.4,1.9,H,{lw:.7});}
 path(g,[[4.4,-1.5],[7.4,1.9,10.6,-1.6],[7.4,-2.6,4.4,-1.5]]);g.fillStyle=mix(SKIN[h.k],'#b04038',.4);g.fill();mus(1);}

/* ---------- шапки ---------- */
function hat(g,h,H){var t=h.t,c=COL[h.v],i,a;
 function dome(col){shp(g,[[-12,-11.6],[-12.4,-26,1,-26.4],[14.4,-26,14.2,-11.6]],col,{hl:.6});}
 function rim(col,y,hh){shp(g,[[-13.2,y],[1,y+2.2,15,y],[15.4,y+hh],[1,y+hh+2.4,-13.4,y+hh]],col,{hl:.45});}
 if(t===1||t===2){dome(ST);shp(g,[[-2.4,-25.4],[4.6,-25.4],[2.4,-30],[1.2,-36],[0,-30]],ST,{hl:.6});ln(g,[[1,-25],[1.4,-14]],sh(ST,-.35),.8);ln(g,[[-5.4,-24],[-6.4,-14]],sh(ST,-.22),.7);ln(g,[[7.6,-24],[8.8,-14]],sh(ST,-.22),.7);rim(GD,-14.2,3.4);for(i=-9;i<14;i+=5)dot(g,i,-11.4+(.6-Math.abs(i-1)*.05),.75,'#fff3b8');
  shp(g,[[7.1,-11.4],[9.5,-11.4],[9.2,-7],[8.3,-6.2],[7.4,-7]],GD,{lw:.6});ln(g,[[-7,-23],[-3,-25]],'rgba(255,255,255,.7)',1.3);
  if(t===2)for(i=0;i<3;i++)shp(g,[[-7,-15+i*.6],[-15-i*.6,-18-i*3.4,-13.6+i*1.4,-29-i*2.2+i*i],[-7.6,-24,-3.6,-16.6]],i%2?'#ffffff':sh(c,.12),{lw:.7});}
 else if(t===3){shp(g,[[-11,-14],[-12,-27,1,-28],[14,-27,13,-14]],c);ln(g,[[1,-27.6],[3,-21,2.4,-16]],ink(c),.6);a=mix('#8a5a33','#2a1a12',.15);for(i=0;i<9;i++)ell(g,-11.6+i*3.2,-13.6+Math.sin(i/8*Math.PI)*1.6,2.7,3.1,a,{lw:.7,hl:.22});dot(g,1,-28.2,1.7,GD);}
 else if(t===4){shp(g,[[-10.6,-14],[-15.4,-27,-9.4,-31.4],[1,-37,12.4,-31.4],[17.6,-27,12.8,-14]],c);for(i=0;i<3;i++)ln(g,[[-4.6+i*5.8,-33.2],[-6.4+i*7.4,-26,-4.4+i*5.4,-18]],mix(c,GD,.6),.85);dot(g,1.2,-34.4,1.6,GD);a=mix('#5a3a22','#1c100a',.1);shp(g,[[-13.6,-18.6],[1,-15.8,15.4,-18.6],[16.8,-15,15.2,-11.4],[1,-9,-13.6,-11.4],[-15.2,-15,-13.6,-18.6]],a,{hl:.24});for(i=0;i<9;i++)ln(g,[[-11.6+i*3.1,-15.8+Math.sin(i/8*Math.PI)*1.3],[-10.8+i*3.1,-12.6+Math.sin(i/8*Math.PI)*1.3]],sh(a,.2),.6);}
 else if(t===5){shp(g,[[-10.6,-14.6],[-9,-28,2,-29.6],[8,-31,5.6,-27],[12.6,-24,12.8,-14.6]],c);ln(g,[[0,-28],[4,-25,3.4,-20]],ink(c),.6);shp(g,[[-14.4,-16.6],[1,-13,16.6,-16.6],[17.6,-13.4,14.4,-11.8],[1,-9,-12.6,-11.8],[-16,-13.4,-14.4,-16.6]],sh(c,-.12));}
 else if(t===6){shp(g,[[-10.8,-14.4],[-12,-24],[-6.8,-19.4],[-4.4,-28],[1,-20.6],[5.6,-29],[8,-20],[13.4,-24.4],[13.2,-14.4],[1,-11.6,-10.8,-14.4]],GD,{hl:.6});[[-7.4,-16.6,c],[1,-16,'#e0336a'],[9,-16.8,c]].forEach(function(q){ell(g,q[0],q[1],1.5,1.7,q[2],{lw:.6,hl:.6});});[[-12,-24.4],[-4.4,-28.6],[5.6,-29.6],[13.4,-25]].forEach(function(q){dot(g,q[0],q[1],1.2,'#fff3b8');});}
 else if(t===7){shp(g,[[-12.4,-11.8],[-19,-24,-9,-27.6],[-3,-30,1,-37],[5,-30,11.6,-27.6],[21,-24,14.6,-11.8],[8,-16.4,1.4,-16.4],[-6,-16.4,-12.4,-11.8]],c);ln(g,[[-11.6,-15],[-14.6,-23,-8,-25.6],[-2.4,-27.6,1,-33],[4.4,-27.6,10.6,-25.6],[17,-23,13.8,-15]],GD,1.3);
  [[1,-28],[-5.4,-23.4],[7.4,-23.4],[-10.6,-20],[12.6,-20]].forEach(function(q){ell(g,q[0],q[1],1.6,1.6,'#e0336a',{lw:.5,hl:.7});});for(i=0;i<8;i++)dot(g,-10.4+i*3.35,-14.2-Math.sin((i+.4)/8*Math.PI)*3.4,1.15,'#fffbe8');}
 else if(t===8){shp(g,[[12.4,-15],[11,-23,1,-24],[-13,-23.6,-13.8,-9],[-14,-1,-10.6,3],[-5,6,2.6,4.2],[-4.4,0,-6,-7.4],[-5.4,-15.4,3.6,-17.6],[9,-18,12.4,-15]],c);if(h.h)shp(g,[[12.2,-14.6],[8,-17.8,3.6,-17.4],[-3.6,-15.6,-5.2,-9.4],[-1,-13.8,4.4,-14.8],[9,-15,12.2,-14.6]],H,{lw:.7});
  shp(g,[[2.6,3.2],[8.4,2.8,10.4,6],[6,7.6,2,5.4]],c,{lw:.8});shp(g,[[2.4,4],[-1,8,1,11],[4.4,9,4.2,4.6]],c,{lw:.8});
  a=h.v===9?'#c8392f':'#fff6e0';[[-9.4,-12],[-6.8,-19],[1,-21],[-10.4,-4],[7.4,-20]].forEach(function(q){for(var j=0;j<5;j++)dot(g,q[0]+Math.cos(j*TAU/5)*1.25,q[1]+Math.sin(j*TAU/5)*1.25,.72,a);dot(g,q[0],q[1],.7,GD);});}
 else if(t===9){a=[c,'#fffdf4','#e6b53a','#5a86e0'];for(i=0;i<10;i++){var x=-10.6+i*2.55,y=-15-Math.sin((i+.5)/10*Math.PI)*3.4;ell(g,x-1,y+1.6,2.3,1.1,'#4f9a45',{rot:i%2?.7:-.6,lw:.5});ell(g,x+.8,y-1.6,2.1,1,'#5fae50',{rot:i%2?-.8:.6,lw:.5});}
  for(i=0;i<6;i++){var X=-9+i*4.1,Y=-15.4-Math.sin((i+.5)/6*Math.PI)*3.6,j;for(j=0;j<6;j++)dot(g,X+Math.cos(j*TAU/6)*1.7,Y+Math.sin(j*TAU/6)*1.7,1.15,a[i%4]);dot(g,X,Y,1.15,i%4===2?'#7a4a1e':GD);}}}

/* ---------- тело ---------- */
var MB=[[-7.4,-1],[-13,1.4,-13.4,8],[-14.2,16,-11.4,19.6],[0,23,11.6,19.6],[14.2,16,13.4,8],[13,1.4,7.6,-1]],
    FB=[[-6.6,-1],[-11.4,1,-10.4,6],[-9,9.4,-11.4,13.4],[-15,18.4,-14.4,21.2],[0,25.2,14.6,21.2],[15,18.4,11.6,13.4],[9.2,9.4,10.6,6],[11.6,1,6.8,-1]];
function body(g,h){var f=h.s,B=f?FB:MB,o=h.o,u=COL[h.u],v=COL[h.v],i,x,y,main=o===1?mix(ST,'#6a7686',.35):o===3?ST:u,wy=f?8.6:11;
 shp(g,B,main,{hl:o===3?.6:.34});
 clipDo(g,B,function(){
  if(o===0){g.fillStyle=v;g.fillRect(-16,f?17.4:16,32,3);for(i=-14;i<15;i+=2.8){dot(g,i,f?18.9:17.5,.75,GD);}g.fillStyle=v;g.fillRect(1.2,-2,3.2,11);for(i=0;i<3;i++)dot(g,2.8,1.4+i*3,.7,GD);}
  if(o===1){g.lineWidth=.6;g.strokeStyle='rgba(20,26,36,.42)';for(y=-1;y<24;y+=2.3)for(x=-16;x<17;x+=2.5){g.beginPath();g.arc(x+(Math.round((y+1)/2.3)%2?1.25:0),y,1.35,.15,Math.PI-.15);g.stroke();}g.fillStyle=u;g.fillRect(-16,f?17.6:15.6,32,9);g.fillStyle=GD;g.fillRect(-16,f?17.2:15.2,32,1);}
  if(o===2){ln(g,[[3.4,-2],[4.4,10,3.6,24]],ink(u),1);g.fillStyle=v;path(g,[[3.2,-2],[6.4,-2],[7.2,10,6.6,24],[3.4,24],[4.2,10,3.2,-2]]);g.fill();for(i=0;i<5;i++){ln(g,[[-.4,2+i*3.6],[6.4,2+i*3.6]],GD,1);dot(g,-.6,2+i*3.6,.9,GD);}}
  if(o===3){path(g,[[-16,-2],[16,-2],[16,3.4],[2,8.4,-16,3.4]]);g.fillStyle=sh(ST,.14);g.fill();ln(g,[[-16,3.4],[2,8.4,16,3.4]],ink(ST),.7);ln(g,[[2.4,-1],[3,11]],ink(ST),.6);for(i=0;i<3;i++)ln(g,[[-16,13.4+i*3],[0,16.4+i*3,16,13.4+i*3]],ink(ST),.65);dot(g,2.6,4.6,2.1,GD);dot(g,2.6,4.6,1.1,u);}
  if(o===4){g.fillStyle='#fbf6ea';g.fillRect(-16,-3,32,f?6:7);g.fillStyle=GD;g.fillRect(-16,f?2.6:3.6,32,1.3);g.fillStyle=u;g.fillRect(-7,-3,3,8);g.fillRect(5,-3,3,8);g.fillStyle=v;g.fillRect(1.6,4,2.6,22);g.fillRect(-16,17.6,32,2.6);for(i=-14;i<15;i+=2.8)dot(g,i,18.9,.7,GD);for(i=0;i<4;i++)dot(g,2.9,6.6+i*3,.75,GD);}
  if(o===5){g.fillStyle=sh(v,-.0);g.fillRect(-16,-3,32,0);ln(g,[[2.6,2],[3.6,12,2.8,24]],ink(u),.9);}
  g.fillStyle='rgba(30,10,10,.13)';g.beginPath();g.ellipse(1,-1.6,12,4.4,0,0,TAU);g.fill();});
 if(o===5){var F=mix('#f3e6cf',v,.12);for(i=0;i<9;i++)ell(g,-13+i*3.3,(f?20.6:18.8)+Math.sin(i/8*Math.PI)*2.4,2.4,2.1,F,{lw:.6,hl:.4});for(i=0;i<6;i++)ell(g,3.2,3+i*3,1.9,1.9,F,{lw:.55,hl:.4});for(i=0;i<7;i++)ell(g,-8+i*3,1.6+Math.sin(i/6*Math.PI)*2,2.5,2.2,F,{lw:.6,hl:.4});}
 /* пояс */
 if(o!==4&&o!==5){var bc=o===2?v:o===1||o===3?'#5b3a1e':v,w=f?10.2:13.4;clipDo(g,B,function(){shp(g,[[-w-3,wy-1.4],[0,wy+1.4,w+3,wy-1.4],[w+3,wy+1.6],[0,wy+4.4,-w-3,wy+1.6]],bc,{lw:.7});});ell(g,2.4,wy+1.4,2.2,1.9,GD,{lw:.7,hl:.6});}}
function arm(g,h,L){var o=h.o,u=COL[h.u],v=COL[h.v],c=o===1?mix(ST,'#6a7686',.35):o===3?ST:o===4?'#fbf6ea':u,s=SKIN[h.k],X=L?-1:1,x=L?-12:12,y=L?11:10,k=h.s?.86:1,cf=o===5?'#f3e6cf':o===0||o===2?v:o===4?u:'#5b3a1e';
 shp(g,[[X*6.6,.4],[X*13.6*k,.2,X*(15.6*k+.4),6.4],[x+X*2.8,y-2],[x-X*3.4,y-1],[X*8.4,5,X*6.6,.4]],c,{hl:o===3?.6:.34});ell(g,x,y+.6,h.s?3.4:4,h.s?3.3:3.9,s);shp(g,[[x-3.8,y-3],[x,y-1.4,x+3.8,y-3],[x+3.6,y-.5],[x,y+1,x-3.6,y-.5]],cf,{lw:.7});}
function draw(g,h0,o){o=o||{};var h=norm(h0),H=hairCol(h),F=FACE[h.f],G=o.gear||{},st=o.step?3.5:-3.5,v=COL[h.v],s=SKIN[h.k],bt=h.o===5||h.o===4?'#a8332a':'#4a2c1c',q;
 g.save();g.lineJoin='round';g.lineCap='round';
 if(!o.bust){
 if(G.h){q=G.h>1?10.5:9;ell(g,-12.5,7,q,q,G.h>1?'#c8392f':'#a8562e');g.beginPath();g.arc(-12.5,7,q-1.6,0,TAU);g.lineWidth=G.h>1?1.8:1.1;g.strokeStyle=G.h>1?GD:'#d8c08a';g.stroke();ell(g,-12.5,7,2.4,2.4,G.h>1?GD:ST);}}
 if(h.w){shp(g,[[-8,-3],[-18.6,8,-18,21],[-5,25,9,20.6],[7,-3]],sh(v,-.16));ln(g,[[-10,3],[-14,12,-13.4,21]],ink(v),.6);}
 hairBack(g,h,H);
 ell(g,-5+st,21.8,h.s?5:5.8,3.5,bt);ell(g,5.4-st,21.8,h.s?5:5.8,3.5,bt);
 arm(g,h,1);body(g,h);arm(g,h,0);
 if(h.w){ell(g,-7.4,1.4,2.1,1.9,GD,{lw:.6});}
 if(G.a){var rm=G.a>1?GD:ST;[-10.5,11].forEach(function(x){ell(g,x,2.4,4.8,3.5,ST,{hl:.6});g.lineWidth=.9;g.strokeStyle=rm;g.beginPath();g.ellipse(x,2.4,3.3,2.1,0,0,TAU);g.stroke();});}
 if(G.m)[[12,10],[-12,11]].forEach(function(p){shp(g,[[p[0]-4,p[1]-(G.m>1?4.6:3.6)],[p[0]+4,p[1]-(G.m>1?4.6:3.6)],[p[0]+3.7,p[1]-.4],[p[0],p[1]+1,p[0]-3.7,p[1]-.4]],GD,{hl:.6,lw:.7});});
 if(h.x&32)for(q=0;q<8;q++)ell(g,-5.4+q*2.3,2.4+Math.sin((q+.4)/8*Math.PI)*4,1.35,1.35,q%2?'#e0336a':GD,{lw:.45,hl:.6});
 /* голова */
 var earOn=!LOW[h.h]||h.h===8||h.h===9||h.h===10||h.h===12||h.h===13;if(h.h===6||h.h===7||h.h===11)earOn=0;
 shp(g,F,s,{hl:.26,dk:-.16});
 face(g,h,H);eyes(g,h,H);hairFront(g,h,H,F);
 if(earOn&&h.t!==8){ell(g,-6.6,-6.8,2.2,3,s,{lw:.8});ln(g,[[-6.2,-8.4],[-7.8,-7,-6.4,-5.4]],mix(s,'#7a2f1a',.4),.55);}
 if(h.x&16){q=h.t===8?-7.6:-6.8;ell(g,q,-2.6,1.3,1.6,GD,{lw:.5,hl:.6});dot(g,q,.2,1.15,'#e0336a');}
 if(h.x&1){g.lineWidth=.95;g.strokeStyle='#2b2422';g.fillStyle='rgba(210,235,255,.22)';[[3.1,3.7],[10.2,3.1]].forEach(function(p){g.beginPath();g.ellipse(p[0],-9.2,p[1],3.5,0,0,TAU);g.fill();g.stroke();});ln(g,[[6.8,-9.6],[7,-10.2,7.2,-9.6]],'#2b2422',.9);ln(g,[[-.6,-9.8],[-5.6,-8.6]],'#2b2422',.9);}
 hat(g,h,H);g.restore();}
/* ---------- герой ↔ строка ---------- */
function norm(h){var r={},i,k,v;h=h&&typeof h==='object'?h:{};for(i=0;i<KEYS.length;i++){k=KEYS.charAt(i);v=Math.floor(+h[k]);r[k]=v>=0&&v<MAX[k]?v:0;}if(r.s)r.d=0;return r;}
function code(h){var r='',i;h=norm(h);for(i=0;i<KEYS.length-1;i++)r+=h[KEYS.charAt(i)].toString(36);return r+(h.x<36?'0':'')+h.x.toString(36);}
function parse(s){var r={},i;if(typeof s!=='string'||!/^[0-9a-z]{18}$/.test(s))return norm(FACES[0].h);for(i=0;i<KEYS.length-1;i++)r[KEYS.charAt(i)]=parseInt(s.charAt(i),36);r.x=parseInt(s.substr(16),36);return norm(r);}
function canvas(h,px,o){o=o||{};var c=document.createElement('canvas'),g,k;c.width=c.height=px;g=c.getContext('2d');if(o.bust){k=px/46;g.setTransform(k,0,0,k,px/2-k*.6,px/2+k*(norm(h).t?13.5:10.5));}else{k=px/66;g.setTransform(k,0,0,k,px/2,px/2+k*6);}draw(g,h,{step:o.step,gear:o.gear});return c;}
function rnd(n){return Math.floor(Math.random()*n);}
function pick(a){return a[rnd(a.length)];}
function rand(s){var h={s:s==null?rnd(2):s,a:pick([0,0,1,1,2,3]),k:pick([0,1,1,2,3,4,5]),f:rnd(4),e:rnd(5),b:rnd(4),n:rnd(4),m:rnd(4),c:rnd(9),u:rnd(12),v:rnd(12),w:rnd(2),x:pick([0,0,0,1,2,4])};
 h.h=h.s?pick([4,6,7,8,8,9,10,11,12,13]):pick([1,1,2,3,4,5,6]);h.d=h.s?0:h.a?pick([0,1,2,3,4,5,6,7,8]):pick([0,0,1,2,3,4]);h.t=h.s?pick([0,0,6,7,8,9]):pick([0,0,1,2,3,4,5]);h.o=h.s?pick([0,2,4,4,5,1]):pick([0,0,1,2,3,5]);if(h.v===h.u)h.v=(h.u+5)%12;if(h.s&&rnd(2))h.x|=32;return norm(h);}
/* готовые лица: 5 мужских, 5 женских, разного возраста */
var FACES=[
 ['Воевода','Commander',{a:1,k:1,f:2,e:0,b:1,n:1,m:1,h:2,c:1,d:4,t:1,o:1,u:0,v:6,w:1}],
 ['Царевна','Princess',{s:1,a:1,k:0,f:0,e:1,b:2,n:0,m:0,h:8,c:5,t:7,o:4,u:5,v:0,x:32}],
 ['Удалец','Daredevil',{a:0,k:1,f:1,e:2,b:0,n:0,m:2,h:5,c:5,d:0,t:0,o:0,u:3,v:2,x:2}],
 ['Бабушка','Granny',{s:1,a:3,k:0,f:0,e:1,b:2,n:3,m:0,h:10,c:1,t:8,o:5,u:7,v:9,x:33}],
 ['Дедушка','Grandpa',{a:3,k:1,f:0,e:1,b:1,n:3,m:0,h:6,c:1,d:6,t:0,o:0,u:9,v:0}],
 ['Поляница','Warrior maiden',{s:1,a:1,k:2,f:1,e:2,b:3,n:1,m:3,h:12,c:7,t:6,o:3,u:7,v:4,w:1,x:16}],
 ['Кузнец','Smith',{a:2,k:2,f:2,e:3,b:1,n:3,m:0,h:0,c:0,d:7,t:0,o:2,u:10,v:1}],
 ['Кудряшка','Curly',{s:1,a:0,k:4,f:0,e:0,b:0,n:0,m:2,h:4,c:0,t:9,o:0,u:1,v:4,x:16}],
 ['Боярин','Boyar',{a:2,k:0,f:0,e:1,b:0,n:2,m:1,h:1,c:4,d:5,t:4,o:5,u:6,v:2}],
 ['Хозяйка','Lady of the house',{s:1,a:2,k:1,f:2,e:0,b:0,n:1,m:0,h:13,c:3,t:0,o:2,u:4,v:2,x:48}]
].map(function(a){return {n:a[0],en:a[1],h:norm(a[2])};});
return {v:1,P:P,KEYS:KEYS,FACES:FACES,draw:draw,canvas:canvas,code:code,parse:parse,rand:rand,norm:norm,SKIN:SKIN,HAIR:HAIR,COL:COL};
})();
if(typeof module!=='undefined')module.exports=HERO_KIT;
/* <<<KIT */
/* ================= uq «Памятное» — окна, рисунки, всё, кроме стартовой части (та — в конце js/lavka.js, там же описание) =================
   Грузится бывалому или владельцу товара (UQ.boot). § каркас · § знамя · дальше — по одному разделу на товар. */
(function(){
if(typeof UQ==='undefined'||UQ.x)return;
const R=UQ.R={},IDS=['znamya','kot','letopis','voin','krepost'],T=(id,n,d,done)=>{const it=PAY_ITEMS[id];if(it){it.name=n;it.desc=d;it.done=done;}};
const U=()=>{if(!S.o2u||typeof S.o2u!=='object')S.o2u={};return S.o2u;};
const mins=()=>Math.floor(nowMs()/6e4),day=()=>Math.floor(Date.parse(dayKey())/864e5);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const trim=s=>String(s).replace(/\s+$/,''),ev=(a,i,x)=>{try{STAT.ev('mod',Object.assign({m:'uq',a:a,i:i},x||{}));}catch(e){}};
const seen={};function shown(id,w){if(seen[id+w])return;seen[id+w]=1;try{STAT.ev('buy',{i:id,r:'show',v:UQ.P[id].v,p:w});}catch(e){}}
function css(){if($('uqCss'))return;const s=document.createElement('style');s.id='uqCss';s.textContent=
  '.uqr{display:flex;align-items:center;gap:10px;width:100%;margin:0 0 8px;padding:8px 10px;text-align:left;border-radius:14px;border:2px solid var(--paperB,#c9a46a);background:var(--paper,#fff6e0);color:var(--ink,#2b2117);font:inherit;min-height:60px}'+
  '.uqr img{width:46px;height:46px;flex:none}.uqr .t{flex:1;min-width:0}.uqr b{display:block;font-size:16px;line-height:1.2}.uqr small{display:block;font-size:14px;line-height:1.25;opacity:.85}.uqr em{font-style:normal;font-weight:800;font-size:14px;flex:none;text-align:right}'+
  '#uqMap{margin:0 0 10px}#uqMap .uqr{margin:0}.uqo{position:relative}.uqo .uqr{padding-right:12px}.uqo .uqn{display:block;width:100%;min-height:44px;background:none;border:0;font:inherit;font-size:15px;color:inherit;text-decoration:underline;opacity:.85}'+
  '.uqp{display:block;width:100%;border-radius:14px;margin:0 0 8px}.uqc{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 10px}.uqc button{width:44px;height:44px;border-radius:12px;border:3px solid rgba(60,36,14,.25);padding:0;background:#fff8e8;flex:none}'+
  '.uqc button.on{border-color:#c9480f;box-shadow:0 0 0 2px #ffd84a}.uqc button.lo{opacity:.25}.uqc img{width:34px;height:34px;display:block;margin:auto}.uqc .tx{width:auto;padding:0 12px;font:inherit;font-size:15px;font-weight:700;color:#4a2f14}'+
  '.uql{font-weight:800;font-size:16px;margin:8px 0 2px;text-align:left}.uqi{display:block;box-sizing:border-box;width:100%;min-height:48px;padding:8px 12px;border-radius:12px;border:2px solid #b89a6a;font:inherit;font-size:17px;background:#fff;color:#2a1c0c;-webkit-user-select:text;user-select:text}'+
  '#mBody .uq2{display:flex;flex-direction:row;gap:8px;flex-wrap:nowrap}#mBody .uq2 .btn{width:auto;margin:0;min-width:0;padding:6px 8px;min-height:56px;white-space:normal;line-height:1.15;font-size:16px}#mBody .uq2 #uqX{flex:1 1 34%}#mBody .uq2 .uqb{flex:1 1 60%;font-size:17px}'+
  '.uqs{position:sticky;top:0;z-index:3;box-shadow:0 4px 10px rgba(60,36,14,.25)}.uqc .vb{width:58px;height:58px}.uqc .vb img{width:52px;height:52px}.uqc .vf{width:auto;min-width:74px;height:auto;min-height:88px;padding:2px 4px 4px}.uqc .vf img{width:62px;height:62px}.uqc .vf small{font-size:12px;font-weight:700;color:#4a2f14}'+
  '.uqt{display:flex;gap:10px;align-items:center;padding:7px 0;font-size:16px;line-height:1.3}.uqt img{width:46px;height:46px;flex:none}.uqt b{display:block;font-size:14px;color:#8a5324}.uqt+.uqt{border-top:1px dashed #dcc293}'+
  '.uqb0{background:#fff8e6;border:2px solid #c9a46a;border-radius:14px;padding:6px 12px 10px;color:#2b2117}.uqd{font-weight:800;font-size:14px;color:#8a5324;margin:10px 0 4px}.uqe{display:flex;gap:9px;padding:6px 0;border-top:1px dashed #dcc293;font-size:15px;line-height:1.3}.uqe i{font-style:normal;font-size:19px;flex:none;width:25px;text-align:center}.uqe b{display:block;font-size:16px}'+
  '.uqi:focus{outline:none;border-color:#2f6a3a}.uqw{text-align:left}.uqw .note{text-align:center}.uqb{width:100%;margin:6px 0 2px;min-height:54px;font-size:17px;white-space:normal;line-height:1.2}';document.head.appendChild(s);}

/* ---------- окно товара: предпросмотр → «Купить» / у владельца «Готово» ---------- */
// R[id]={icon() → адрес картинки, keep() — записать выбранное, body() → html, bind(el), draw() — перерисовать картинку}
let cur='',from='',raf=0;
function open(id,w){css();cur=id;from=w||'';const o=UQ.own(id),it=PAY_ITEMS[id];if(!o&&!UQ.can(id))return;ev('open',id,{w:from});R[id].start&&R[id].start();paint();}
function paint(){const id=cur,o=UQ.own(id),it=PAY_ITEMS[id];STAT.screen('uq-'+id);
  const buy=o?'':'<p class="note">'+(PLAT==='vk'&&!OK?'1 голос ≈ 7 ₽, всего около '+UQ.P[id].v*7+' ₽. ':'')+'Покупка одна и навсегда. Силы не прибавляет.</p>';
  showModal('<div class="uqw"><h3>'+it.name+'</h3>'+R[id].body(o)+buy+'</div><div class="btns stick'+(o?'':' uq2')+'"><button class="btn '+(o?'big':'ghost')+'" id="uqX">'+(o?'Готово':'Не сейчас')+'</button>'+(o?'':'<button class="btn gold uqb pbuy" data-pid="'+id+'">Купить — '+PAY.price(PAY.item(id))+'</button>')+'</div>','uq');
  const m=$('mBody');R[id].bind(m,o);
  if(o&&R[id].keep){const w=m.querySelector('.uqw'),f=()=>setTimeout(()=>{if(cur===id&&UQ.own(id))R[id].keep();},0);w.addEventListener('click',f);w.addEventListener('change',f);}   // у владельца выбор сохраняется сразу
  on('uqX',()=>{if(o)R[id].keep&&R[id].keep();else no(id);close();});
  if(!o&&PAY.on){payPl='uq'+(from?'-'+from:'');PAY.bind(m);const b=m.querySelector('.pbuy'),f=b&&b.onclick;if(b)b.onclick=function(){if(PAY.busy)return;if(R[id].keep)R[id].keep();return f.apply(this,arguments);};}   // выбранное записываем до оплаты: не потеряется, если окно оплаты уронит игру
  PAY.re=()=>{if($('mBody').getAttribute('data-w')==='uq'&&cur===id)paint();};anim();}
function close(){cancelAnimationFrame(raf);hideModal();if(from==='lk'&&LAV.x)LAV.x.open();else openTab(curTab);}
function anim(){cancelAnimationFrame(raf);const id=cur,f=t=>{if($('mBody').getAttribute('data-w')!=='uq'||!$('modal').classList.contains('on')||cur!==id)return;try{R[id].draw&&R[id].draw(REDUCED?0:t/1000);}catch(e){}if(R[id].draw)raf=requestAnimationFrame(f);};f(performance.now());}
function no(id){const u=U(),n=u.n||(u.n={}),p=n[id]||[0,0];if(from==='map')n[id]=[Math.min(9,p[0]+1),day()];else if(!n[id])n[id]=[0,day()];if(ofr===id)ofr='';ev('no',id,{w:from});save();}
// картинка под ширину окна
function cvs(id,h){const c=$(id);if(!c)return null;const W=c.clientWidth||320,d=Math.min(2,window.devicePixelRatio||1);if(c.width!==Math.round(W*d)||c._h!==h){c.width=Math.round(W*d);c.height=Math.round(h*d);c.style.height=h+'px';c._h=h;}const g=c.getContext('2d');g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,W,h);return {g:g,W:W,H:h};}
// уголок поля с воротами: (cx,cy) — ворота, k — крупность
function yard(q,k,dx){const g=q.g,b=g.createLinearGradient(0,0,0,q.H);b.addColorStop(0,'#7fb562');b.addColorStop(1,'#5f9a48');g.fillStyle=b;g.fillRect(0,0,q.W,q.H);
  const x=q.W/2-(dx||0)*k,y=q.H-40*k;g.fillStyle='#b98f5a';g.beginPath();g.moveTo(x-15*k,y);g.lineTo(x+15*k,y);g.lineTo(x+20*k,q.H);g.lineTo(x-20*k,q.H);g.closePath();g.fill();
  for(let i=0;i<9;i++){g.strokeStyle='rgba(40,90,30,.5)';g.lineWidth=1.5;const a=(i*97%q.W),e=q.H*.35+(i*53%(q.H*.6));g.beginPath();g.moveTo(a,e);g.lineTo(a-3,e-6);g.moveTo(a,e);g.lineTo(a+3,e-6);g.stroke();}
  const s=spr('gate');g.save();g.translate(x,y);g.scale(k,k);sprPut(g,s,0,-8,s.s*.8);g.restore();return {x:x,y:y};}
function chips(k,n,sel,f,cls){let h='<div class="uqc">';for(let i=0;i<n;i++)h+='<button data-'+k+'="'+i+'" class="'+(i===sel?'on':'')+(cls?' '+cls(i):'')+'"'+f(i)+'</button>';return h+'</div>';}
function pickB(m,k,fn){for(const b of m.querySelectorAll('[data-'+k+']'))b.onclick=()=>{SND.click();fn(+b.getAttribute('data-'+k));for(const x of m.querySelectorAll('[data-'+k+']'))x.classList.toggle('on',x===b);};}
// поле имени: только простые знаки, длина ограничена; Enter закрывает клавиатуру
function input(m,n,fn){const e=m.querySelector('.uqi');if(!e)return;for(const k of['keydown','keyup'])e.addEventListener(k,x=>{x.stopPropagation();if(k==='keydown'&&x.key==='Enter'){x.preventDefault();e.blur();}});
  e.addEventListener('input',()=>{const v=UQ.clean(e.value,n);if(v!==e.value)e.value=v;fn(trim(v));});
  for(const b of m.querySelectorAll('[data-nm]'))b.onclick=()=>{SND.click();e.value=b.textContent;fn(e.value);};}
function names(a){return '<div class="uqc">'+a.map(x=>'<button class="tx" data-nm="1">'+x+'</button>').join('')+'</div>';}

/* ---------- спокойный список и одно предложение на Карте ---------- */
const list=()=>IDS.filter(id=>R[id]&&(UQ.own(id)||UQ.can(id)));
function row(id,w){const o=UQ.own(id),it=PAY_ITEMS[id];return '<button class="uqr" data-uq="'+id+'"><img src="'+R[id].icon()+'" alt=""><span class="t"><b>'+it.name+'</b><small>'+it.desc+'</small></span><em>'+(o?'твоё ✓':PAY.price(PAY.item(id))+'<br><small>посмотреть</small>')+'</em></button>';}
function shelf(){css();const L=list();return L.length?'<h4>Памятное — только твоё</h4>'+L.map(id=>row(id)).join(''):'';}
function bindShelf(el,w){for(const b of el.querySelectorAll('[data-uq]')){const id=b.getAttribute('data-uq');if(!UQ.own(id))shown(id,w);b.onclick=()=>{SND.click();open(id,w);};}}
function vil(el){const L=list();if(!L.length||el.querySelector('#uqVil'))return;css();const d=document.createElement('div');d.id='uqVil';d.innerHTML='<h2>Памятное</h2><p class="sub">Твои личные вещи на заставе. Только для души — силы не прибавляют.</p>'+L.map(id=>row(id)).join('');
  const b=el.querySelector('#bnBox');if(b)b.parentNode.insertBefore(d,b);else el.appendChild(d);bindShelf(d,'vil');}
let ofr='';
// одно предложение на Карте: раз в 5 дней, по очереди; после «Не сейчас» этот товар — не раньше чем через 30 дней, после второго отказа — никогда
function offerId(){if(ofr&&UQ.can(ofr))return ofr;const u=U(),d=day();if(u.d&&u.d!==d&&d-u.d<5)return '';
  let best='',bd=1e9;for(const id of IDS){const p=(u.n||{})[id]||[0,0];if(!R[id]||!UQ.can(id)||R[id].ready&&!R[id].ready()||p[0]>1||p[0]===1&&d-p[1]<30||u.d===d&&p[1]!==d)continue;if(p[1]<bd){bd=p[1];best=id;}}return best;}
function map(){const tab=$('tabMap'),st=$('chHead');if(!tab||!st||G||curTab!=='Map')return;let b=$('uqMap');if(!b){b=document.createElement('div');b.id='uqMap';const a=$('o3td')||st;a.parentNode.insertBefore(b,a.nextSibling);}
  css();const id=offerId(),z=UQ.own('znamya')&&U().z;let h='';
  if(id){const u=U();if(ofr!==id){ofr=id;u.d=day();const n=u.n||(u.n={});n[id]=[(n[id]||[0])[0],u.d];save();}
    h='<div class="uqo">'+row(id)+'<button class="uqn" id="uqNo">Не сейчас</button></div>';}
  else if(z&&z[4])h='<button class="uqr" id="uqNm" style="min-height:52px"><img src="'+R.znamya.icon()+'" alt=""><span class="t"><b>'+esc(z[4])+'</b></span></button>';
  if(b._h===h)return;b._h=h;b.innerHTML=h;
  if(id){shown(id,'map');b.querySelector('[data-uq]').onclick=()=>{SND.click();open(id,'map');};on('uqNo',()=>{from='map';no(id);ofr='';b._h=null;map();});}
  else on('uqNm',()=>open('znamya','name'));}
{const m0=window.renderMap;window.renderMap=function(){const r=m0.apply(this,arguments);try{map();}catch(e){console.warn('uq',e);}return r;};}
OB2.slot('vil','uq',vil);
function re(){if(G)return;if(curTab==='Map')map();else if(curTab==='Village'&&!$('uqVil'))vil($('tabVillage'));}

/* ================= § «Своё знамя» ================= */
const ZC=['#b82a1e','#7a1430','#e07a1c','#f0b92a','#2f8a4a','#1d6f74','#2456b0','#1d2450','#5c2f8f','#f4efe2'],
  ZS=['#ffffff','#ffd84a','#22181a','#d8301e','#ff9a3a','#b8f07a','#9fdcff','#ffb0cc','#1d2450','#5a2e10'],
  ZN=['Медведь','Волк','Лиса','Сокол','Сова','Олень','Конь','Петух','Щука','Заяц','Ёж','Лебедь'];
const lum=h=>{const n=parseInt(h.slice(1),16),f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4);};return .2126*f(n>>16)+.7152*f(n>>8&255)+.0722*f(n&255);};
const lowC=(a,b)=>{const x=lum(ZC[a]),y=lum(ZS[b]);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)<2;};
const cir=(x,y,r,q)=>'M'+(x-r)+','+y+'a'+r+','+(q||r)+' 0 1 0 '+2*r+',0a'+r+','+(q||r)+' 0 1 0 '+(-2*r)+',0Z';
// звери в клетке 24×24, середина — 0: a — цветом знака, b — прорези цветом полотна, s — линии цветом знака
const ZV=[
 {a:cir(-7,-6.5,3.6)+cir(7,-6.5,3.6)+cir(0,1.2,9.6,9),b:cir(-3.8,-1.5,1.35)+cir(3.8,-1.5,1.35)+cir(0,5,4.4,3.5),c:cir(0,3.6,1.9,1.3)},
 {a:'M-9.5,-12L-4,-6.5L0,-7.5L4,-6.5L9.5,-12L10.5,-1L12,2.5L8,4L8.5,7.5L4.2,7L0,12L-4.2,7L-8.5,7.5L-8,4L-12,2.5L-10.5,-1Z',b:'M-7,-2L-1.8,1L-5.4,1.8ZM7,-2L1.8,1L5.4,1.8ZM-2,6.6L2,6.6L0,9.4Z'},
 {a:'M-11.5,-11L-4.5,-5.5L4.5,-5.5L11.5,-11L11,0L0,12L-11,0Z',b:'M-9.6,1L-2.6,3.4L-1.6,9ZM9.6,1L2.6,3.4L1.6,9Z'+cir(-4.4,-1,1.3)+cir(4.4,-1,1.3)},
 {a:'M-8.5,12C-9.5,3 -10.5,-4 -5,-9C-.6,-12.6 6.4,-11.4 8.4,-6.2C11.6,-5.4 12.6,-1.4 10.8,2.6C9.4,.2 7.4,-.2 5,.6C4.6,5.4 7.4,8.6 9,12L5,9.8L2.4,12.4L-.6,9.8L-3.4,12.4L-5.6,9.8Z',b:cir(3.6,-5.4,1.4)+'M1.4,-2.6C1.6,1 .4,4 -1.8,6.4C-1.6,3 -1.4,0 -.8,-2.6Z'},
 {a:'M-8.5,-12L-3,-8.6L3,-8.6L8.5,-12L9.4,0C9.4,7.5 5.5,12 0,12C-5.5,12 -9.4,7.5 -9.4,0Z',b:cir(-4,-3,3.6)+cir(4,-3,3.6)+'M-1.5,1L1.5,1L0,4.4Z',c:cir(-4,-3,1.7)+cir(4,-3,1.7)},
 {a:'M-2.8,-1.5L-8,-3L-5.6,1L-3.4,1.8L-2.6,9.6Q0,13 2.6,9.6L3.4,1.8L5.6,1L8,-3L2.8,-1.5Z',s:'M-2,-1L-4,-6L-10,-6.5M-4,-6L-3,-11.6M-7.4,-6.4L-8.6,-11.6M2,-1L4,-6L10,-6.5M4,-6L3,-11.6M7.4,-6.4L8.6,-11.6',b:cir(-1.9,2,.9)+cir(1.9,2,.9)},
 {a:'M-8,12L-7,4C-8,-3 -4,-8 1,-10L1.6,-12.4L4.6,-9.4C7.6,-6.6 10,-2.4 11.4,2L9,5.4L5.6,4L3,2.4C2,5.4 6.4,8.6 6.6,12Z',b:cir(4.6,-4.4,1.2)+'M-5,9L-4.4,3C-5,-1 -2.6,-4.6 .6,-6.4C-1.4,-3.4 -2.8,0 -2.6,3.4L-2.8,9Z'},
 {a:cir(-1,3.6,6.6,5)+'M-4,4C-13,4 -13,-7 -7.6,-11C-8.4,-5.6 -5.4,-2.4 -1.6,-.6ZM.4,2.4C1.4,-2 1.6,-5.4 3,-7.4L6.4,-8.6L8.4,-6L11.4,-4.6L8.4,-3.4C8.6,.6 7.6,4 5,5ZM3,-7L2,-11.4L4.6,-9.6L6,-12.4L7.2,-9.4L9.6,-10.6L8.4,-6.6Z',s:'M-2.4,8L-2.4,12M1,8L1,12',b:cir(6,-5.6,1)},
 {a:'M12,1C7,-6 -2,-7 -6.6,-1.4L-12,-6.6L-10,1L-12,8.4L-6.6,3.4C-2,8.6 7,7.6 12,1ZM-2,-4.6L-6,-10L4,-5.6Z',b:cir(7,-.6,1.3)+'M3,-4.4C1.6,-1 1.6,3 3,6L4.2,6C2.8,3 2.8,-1 4.2,-4.6Z'},
 {a:cir(-3.6,-6,2.7,6.4)+cir(3.6,-6,2.7,6.4)+cir(0,5,7.4,6.8),b:cir(-3.6,-6,1.1,4.2)+cir(3.6,-6,1.1,4.2)+cir(-2.9,3.4,1.2)+cir(2.9,3.4,1.2)+'M-1.6,6L1.6,6L0,8Z'},
 {a:'M-11,9L-12,4L-9.4,4.4L-11.6,-1.4L-7.6,-.2L-8.6,-6L-4.6,-3.4L-4,-9.4L-.6,-5L2.4,-9L3.6,-3.6C7,-2.4 8.6,2.6 12.4,6L11,9Z',b:cir(6.6,3,1.3)+'M-6,6.4L-7,2L-3.6,4ZM-1.6,5.4L-2.4,.6L1,3Z',s:'M-7,9L-7,11.4M5,9L5,11.4'},
 {a:'M-12,2C-7,0 -2,1 .4,1C5,1 5.4,-1.6 3.4,-4.6C1,-9 4,-12.6 7.6,-11.6L12,-8.4L7.6,-8.2C5.8,-8 6.6,-6 7.6,-4C10.6,2.4 8.4,10 0,10C-6.6,10 -10.6,7.4 -12,2Z',b:'M-8.6,4C-5,3.4 -1,4 1.6,3.4C-.4,6.6 -5.6,7.4 -8.6,4Z'}];
const P2=ZV.map(z=>{const r={};for(const k in z)r[k]=new Path2D(z[k]);return r;});
function beast(g,i,x,y,s,c1,c2){const z=P2[i];g.save();g.translate(x,y);g.scale(s/24,s/24);g.fillStyle=c2;g.fill(z.a);if(z.s){g.strokeStyle=c2;g.lineWidth=2;g.lineCap='round';g.stroke(z.s);}if(z.b){g.fillStyle=c1;g.fill(z.b);}if(z.c){g.fillStyle=c2;g.fill(z.c);}g.restore();}
// знамя: полотнище крупнее прежних (зверь должен читаться на телефоне); h — рост древка прежнего знамени
function flag(g,x,y,h,z,ph,d){d=d||1;const H=h*1.26,w=H*.86,fh=H*.6,ty=y-H,k=Math.sin(ph||0)*H*.025,c1=ZC[z[1]],c2=ZS[z[2]],X=v=>x+d*w*v;
  g.lineCap='round';g.lineJoin='round';g.strokeStyle='#5a3a1a';g.lineWidth=Math.max(1.4,h*.06);g.beginPath();g.moveTo(x,y+(ph==null?0:h*.26));g.lineTo(x,ty-h*.06);g.stroke();g.fillStyle='#ffd84a';g.beginPath();g.arc(x,ty-h*.08,h*.06,0,TAU);g.fill();
  g.beginPath();g.moveTo(x,ty);g.quadraticCurveTo(X(.5),ty-k*2,X(1),ty+k);g.lineTo(X(.88),ty+fh/2+k);g.lineTo(X(1),ty+fh+k);g.quadraticCurveTo(X(.5),ty+fh-k*2,x,ty+fh);g.closePath();g.fillStyle=c1;g.fill();g.strokeStyle=c2;g.lineWidth=Math.max(1,h*.045);g.stroke();
  beast(g,z[3],X(.45),ty+fh/2,fh*.82,c1,c2);}
// в бою полотнище смотрит туда, где не закрывает место под заставу
function side(){try{const M=G.map,a=M.gate,hit=d=>M.spots.some(s=>s.y>a.y-108&&s.y<a.y-46&&(s.x-a.x)*d>-20&&(s.x-a.x)*d<68)||a.x+d*56<4||a.x+d*56>356;return hit(1)&&!hit(-1)?-1:1;}catch(e){return 1;}}
let zd=null;const zNow=()=>zd||U().z||[0,0,1,0,''];
const zURL=(z,px)=>{const c=document.createElement('canvas');c.width=c.height=px;flag(c.getContext('2d'),px*.1,px*.97,px*.7,z);return c.toDataURL();};
let zi='',zk='';
T('znamya','Своё знамя','Собери сам: цвета, зверь и имя заставы. Реет над воротами в каждом бою','Знамя твоё! Оно уже над воротами');
R.znamya={icon(){const z=UQ.own('znamya')&&U().z||[0,0,1,0,''],k=z.join();if(k!==zk){zk=k;zi=zURL(z,96);}return zi;},
  start(){zd=(U().z||[0,0,1,0,'']).slice();},
  keep(){const o=U(),z=zd;if(!z)return;if(!o.z||o.z.slice(1).join('|')!==z.slice(1).join('|')){o.z=[mins()].concat(z.slice(1));save();}},
  body(o){const z=zNow();return '<p class="sub">'+(o?'Меняй сколько угодно — всё сохранится.':'Собери и посмотри, как оно встанет над воротами. Примерка бесплатная.')+'</p><canvas id="uqZ" class="uqp"></canvas>'+
    '<div class="uql">Полотнище</div>'+chips('za',10,z[1],i=>' style="background:'+ZC[i]+'" aria-label="цвет '+(i+1)+'">')+
    '<div class="uql">Цвет зверя</div>'+chips('zb',10,z[2],i=>' style="background:'+ZS[i]+'" aria-label="цвет '+(i+1)+'">',i=>lowC(z[1],i)?'lo':'')+
    '<div class="uql">Зверь: <span id="uqZn">'+ZN[z[3]]+'</span></div>'+chips('zc',12,z[3],i=>' aria-label="'+ZN[i]+'"><img alt="" src="'+zIc(i)+'">')+
    '<div class="uql">Имя заставы</div><input class="uqi" maxlength="20" autocomplete="off" placeholder="Застава Тамары" value="'+esc(z[4])+'"><p class="note" style="margin:4px 0">Видишь его только ты — на Карте.</p>'+names(['Застава у дуба','Дедов рубеж','Тихая застава','Три кота','Тёплая печка'])+
    (o&&S.bn!=='svoe'?'<button class="btn uqb" id="uqUp">Поднять над воротами</button>':'');},
  bind(m,o){pickB(m,'za',i=>{zd[1]=i;if(lowC(i,zd[2])){let j=[1,0,2].find(q=>!lowC(i,q));zd[2]=j;}for(const b of m.querySelectorAll('[data-zb]')){const j=+b.getAttribute('data-zb');b.classList.toggle('lo',lowC(i,j));b.classList.toggle('on',j===zd[2]);}});
    pickB(m,'zb',i=>{zd[2]=i;if(lowC(zd[1],i))toast('Зверь почти сольётся с полотнищем');});pickB(m,'zc',i=>{zd[3]=i;$('uqZn').textContent=ZN[i];});input(m,20,v=>{zd[4]=v;});
    if(o)on('uqUp',()=>{S.bn='svoe';save();toast('Знамя над воротами');paint();});},
  draw(t){const q=cvs('uqZ',190);if(!q)return;const k=1.25,p=yard(q,k);q.g.save();q.g.translate(p.x,p.y);q.g.scale(k,k);flag(q.g,1,-36,46,zd,t*1.6);q.g.restore();
    if(zd[4]){q.g.font='800 17px '+(CVL?CVL.font:'system-ui,sans-serif');q.g.textAlign='left';q.g.textBaseline='top';q.g.lineWidth=4;q.g.strokeStyle='rgba(30,50,20,.75)';q.g.strokeText(zd[4],10,10,q.W*.62);q.g.fillStyle='#fff';q.g.fillText(zd[4],10,10,q.W*.62);}}};
const zic=[];function zIc(i){if(!zic[i]){const c=document.createElement('canvas');c.width=c.height=68;beast(c.getContext('2d'),i,34,34,62,'#fff8e8','#3a2410');zic[i]=c.toDataURL();}return zic[i];}
xbnAdd({id:'svoe',n:'Своё знамя',en:'Own banner',zv:()=>U().z||[0,0,1,0,'']});

/* ================= § «Кот на стене» =================
   Сидит на стене у ворот, свои пять движений и свои реплики. В бою ничего не решает: rand()/Math.random боя и G.bub не трогаем, случай — свой.
   Реплик не больше четырёх за бой и не чаще раза в 25 с, поверх чужих слов не говорит. Можно попросить помолчать. Один раз приходит в гости бесплатно; уходит спокойно. */
const KC=[['Рыжий','#e8892f','#b85a14','#fff2dc'],['Чёрный','#34303a','#1c1a22','#f6f2ea'],['Серый','#9a9ea8','#62666f','#f2f2f2'],['Белый','#f5f0e6','#d8cdb8','#ffffff'],['Трёхцветный','#f3e9d8','#d9772a','#ffffff'],['Дымчатый','#6f86a8','#4d6184','#dfe8f4']],KO='#2a1a10';
const KM=[['Сидит','sit'],['Умывается','wash'],['Спит','sleep'],['Прячется','hide'],['Радуется','joy']];
const KS={start:['{n} на посту.','Стена тёплая. Остаюсь.','Опять гости? Без звонка?','Стрелять туда. Гладить сюда.','Я за старшего.','Воевода, миска пустая.'],
 idle:['Мышей нет. Моя заслуга.','Я не сплю. Я думаю.','Сижу. Устрашаю.','Кто ходит по моему забору?','Дозор — это когда лежишь.','Сначала гладить, потом биться.','Стена скрипит. Это не я.','Пахнет рыбой. Проверьте.','Линяет нечисть. Какой позор.','Смотрю в оба. По очереди.'],
 wash:['Война войной, а лапы мыть.','Секунду. Навожу красоту.','Чистый кот — грозный кот.'],sleep:['Разбудите к ужину.','Хр-р… слева… хр-р…','Сплю вполглаза.'],
 hide:['Меня тут нет.','Это не хвост. Это верёвка.','Я в засаде. Честно.','Ого. Без меня, пожалуйста.','Большой какой. Я в домике.'],
 boss:['Это я его взглядом.','Кот победил. Вы помогали.','Вылезаю. Гордо.','Видали? Вот так-то.'],leak:['Эй! Там кто-то прошёл!','Я всё вижу. Но молчу.','Ворота вообще-то закрывают.','Это в счёт ужина.'],
 joy:['Молодцы. Всем сметаны.','Хорошо отбились. Мур.','Ровно работаем. Мне нравится.','Горжусь. Чешите за ухом.','Ни одного не пустили. Мур-р.','Мур. Запишите: это {n}.'],guest:['Я в гости. Не вставайте.']};
// кот: (0,0) — где сидит, рост ~28; pose — движение, t — секунды
function cat(g,ci,pose,t){const c=KC[ci]||KC[0],A=c[1],B=c[2],W=c[3];g.save();g.lineWidth=1.3;g.lineJoin='round';g.lineCap='round';g.strokeStyle=KO;
  const el=(x,y,a,b,f,r)=>{g.beginPath();g.ellipse(x,y,a,b,r||0,0,TAU);g.fillStyle=f;g.fill();g.stroke();},ln=(p,w,col)=>{g.beginPath();g.moveTo(p[0],p[1]);g.quadraticCurveTo(p[2],p[3],p[4],p[5]);g.lineWidth=w;g.strokeStyle=col;g.stroke();g.lineWidth=1.3;g.strokeStyle=KO;},
    tail=(x,y,a,b,x1,y1)=>{ln([x,y,a,b,x1,y1],6,KO);ln([x,y,a,b,x1,y1],3.8,ci===4?B:A);if(ci!==3){g.save();g.beginPath();g.arc(x1,y1,1.7,0,TAU);g.fillStyle=ci===1?W:B;g.fill();g.restore();}};
  const head=(x,y,eye,tilt)=>{g.save();g.translate(x,y);g.rotate(tilt||0);
    for(const d of[-1,1]){g.beginPath();g.moveTo(d*8.4,-1);g.lineTo(d*8,-11.5);g.lineTo(d*1.8,-6.6);g.closePath();g.fillStyle=ci===4&&d>0?B:A;g.fill();g.stroke();g.beginPath();g.moveTo(d*6.8,-5);g.lineTo(d*6.8,-9);g.lineTo(d*4,-6.8);g.closePath();g.fillStyle='#f2a0a0';g.fill();}
    el(0,0,9.2,7.8,A);g.save();g.beginPath();g.ellipse(0,0,8.6,7.2,0,0,TAU);g.clip();
    if(ci===4){g.fillStyle=B;g.beginPath();g.ellipse(6,-4,6,5.4,0,0,TAU);g.fill();g.fillStyle='#4a3a34';g.beginPath();g.ellipse(-8,-3,4,5,0,0,TAU);g.fill();}
    else if(ci!==3&&ci!==1){g.strokeStyle=B;g.lineWidth=1.4;g.beginPath();for(const q of[-2.6,0,2.6]){g.moveTo(q,-8);g.lineTo(q*.8,-4.4);}g.moveTo(-9,1);g.lineTo(-6,1.4);g.moveTo(9,1);g.lineTo(6,1.4);g.stroke();}
    g.fillStyle=W;g.beginPath();g.ellipse(0,4.4,4.8,3.8,0,0,TAU);g.fill();g.restore();
    g.strokeStyle=ci===1?'#f6d860':KO;g.fillStyle=g.strokeStyle;g.lineWidth=1.4;
    for(const d of[-1,1]){g.beginPath();if(eye==='shut'){g.arc(d*3.9,-1.2,1.9,.25,Math.PI-.25);g.stroke();}else if(eye==='joy'){g.arc(d*3.9,.4,2,Math.PI+.2,-.2);g.stroke();}
      else{const R=eye==='big'?2.6:2.1;g.ellipse(d*3.9,-.8,R*.92,R*1.1,0,0,TAU);g.fillStyle=ci===1?'#f6d860':'#8fce4a';g.fill();g.strokeStyle=KO;g.lineWidth=.9;g.stroke();g.beginPath();g.ellipse(d*3.9,-.8,eye==='big'?1.6:.8,1.7,0,0,TAU);g.fillStyle='#161012';g.fill();g.beginPath();g.arc(d*3.9+.6,-1.6,.5,0,TAU);g.fillStyle='#fff';g.fill();g.strokeStyle=ci===1?'#f6d860':KO;g.lineWidth=1.4;}}
    g.fillStyle='#e0707a';g.beginPath();g.moveTo(-1.3,2.4);g.lineTo(1.3,2.4);g.lineTo(0,3.9);g.closePath();g.fill();g.strokeStyle=KO;g.lineWidth=.9;g.beginPath();
    if(eye==='joy'){g.arc(0,4.2,1.9,.1,Math.PI-.1);g.closePath();g.fillStyle='#a03040';g.fill();}else{g.moveTo(-2,5.2);g.quadraticCurveTo(-.8,6,0,3.9);g.quadraticCurveTo(.8,6,2,5.2);}g.stroke();
    g.strokeStyle='rgba(40,26,16,.65)';g.lineWidth=.7;g.beginPath();for(const d of[-1,1]){g.moveTo(d*5.4,3.4);g.lineTo(d*11.4,2.4);g.moveTo(d*5.4,4.6);g.lineTo(d*11,5.6);}g.stroke();g.restore();};
  const body=()=>{g.beginPath();g.moveTo(-6,-15);g.bezierCurveTo(-11,-9,-10.5,0,-7,0);g.lineTo(7,0);g.bezierCurveTo(10.5,0,11,-9,6,-15);g.closePath();g.fillStyle=A;g.fill();g.stroke();
    if(ci===4){g.fillStyle=B;g.beginPath();g.ellipse(6,-5,3,4.4,0,0,TAU);g.fill();}else if(ci!==3&&ci!==1){g.strokeStyle=B;g.lineWidth=1.4;g.beginPath();for(const y of[-9,-6,-3]){g.moveTo(-8.2,y);g.lineTo(-5.4,y+.6);g.moveTo(8.2,y);g.lineTo(5.4,y+.6);}g.stroke();g.strokeStyle=KO;g.lineWidth=1.3;}
    g.fillStyle=W;g.beginPath();g.ellipse(0,-9,4,5.4,0,0,TAU);g.fill();};
  const paw=(x,y)=>el(x,y,2.9,2.1,ci===1||ci===4?W:A);
  if(pose==='hide'){const s=REDUCED?0:Math.sin(t*34)*.7;g.beginPath();g.rect(-20,-40,40,40);g.clip();g.translate(s,0);head(0,-1.6-(Math.sin(t*1.3)>.5?2:0),'big');g.restore();return;}
  if(pose==='sleep'){const b=Math.sin(t*1.9)*.5;el(1,-6.6-b*.4,13,7+b*.5,A);if(ci===4){g.fillStyle=B;g.beginPath();g.ellipse(5,-9,5,3.4,0,0,TAU);g.fill();}else if(ci!==3&&ci!==1){g.strokeStyle=B;g.lineWidth=1.4;g.beginPath();for(const x of[2,5.4,8.8]){g.moveTo(x,-12.6);g.lineTo(x+1,-9);}g.stroke();g.strokeStyle=KO;g.lineWidth=1.3;}
    tail(13,-4,10,1,-1,-1.4);head(-6.4,-7.4,'shut',-.12);g.fillStyle='#fff';g.strokeStyle='#2a3a66';g.lineWidth=2;g.textAlign='center';for(let i=0;i<2;i++){const q=(t*.45+i*.5)%1;g.globalAlpha=Math.sin(q*Math.PI);g.font='800 '+(6+q*3)+'px system-ui,sans-serif';g.strokeText('z',2+q*7,-16-q*10);g.fillText('z',2+q*7,-16-q*10);}g.restore();return;}
  if(pose==='joy'){const h=REDUCED?3:Math.abs(Math.sin(t*6.5))*7;g.translate(0,-h);tail(7,-3,16,-6,12+Math.sin(t*13)*2,-20);body();g.save();for(const d of[-1,1]){g.beginPath();g.moveTo(d*6,-11);g.lineTo(d*11,-19);g.lineWidth=5.6;g.strokeStyle=KO;g.stroke();g.lineWidth=3.4;g.strokeStyle=A;g.stroke();}g.restore();paw(-3.4,-1);paw(3.4,-1);head(0,-20,'joy',Math.sin(t*6.5)*.06);g.restore();return;}
  const sw=Math.sin(t*1.7)*4;tail(7,-2,17,-1,14+sw*.6,-11-Math.abs(sw)*.5);body();
  if(pose==='wash'){const u=Math.sin(t*7);paw(-3.4,-1);head(0,-20,'shut',.14+u*.05);g.beginPath();g.moveTo(6.4,-9);g.quadraticCurveTo(11,-13,5.4+u*.8,-17+u*2.2);g.lineWidth=5.8;g.strokeStyle=KO;g.stroke();g.lineWidth=3.6;g.strokeStyle=ci===1||ci===4?W:A;g.stroke();}
  else{paw(-3.4,-1);paw(3.4,-1);head(0,-20,(t%4.3)<.16?'shut':'open',Math.sin(t*.6)*.05);}
  g.restore();}
let kd=null,kp=0;const kNow=()=>U().k||[0,0,'Мурзик',0];
const KI=[];function kIc(i,px){const k=i+'@'+px;if(!KI[k]){const c=document.createElement('canvas');c.width=c.height=px;const g=c.getContext('2d');g.scale(px/40,px/40);g.translate(18.5,37);cat(g,i,'sit',1);KI[k]=c.toDataURL();}return KI[k];}
T('kot','Кот на стене','Сидит у ворот в каждом бою. Умывается, ворчит, хвалит, от боссов прячется','Кот твой! Он уже на стене');
R.kot={icon:()=>kIc(UQ.own('kot')?kNow()[1]:0,96),
  start(){kd=kNow().slice();kp=0;R.kot.t0=0;},
  keep(){const o=U();if(!kd[2])kd[2]='Мурзик';if(!o.k||o.k.slice(1).join('|')!==kd.slice(1).join('|')){o.k=[mins()].concat(kd.slice(1));save();}},
  body(o){return '<p class="sub">Живёт на стене у ворот. Есть не просит, но напоминает.</p><canvas id="uqK" class="uqp"></canvas><div class="uqc">'+KM.map((m,i)=>'<button class="tx" data-km="'+i+'">'+m[0]+'</button>').join('')+'</div>'+
    '<div class="uql">Окрас: <span id="uqKn">'+KC[kd[1]][0]+'</span></div>'+chips('kc',KC.length,kd[1],i=>' aria-label="'+KC[i][0]+'"><img alt="" src="'+kIc(i,72)+'">')+
    '<div class="uql">Кличка</div><input class="uqi" maxlength="12" autocomplete="off" placeholder="Мурзик" value="'+esc(kd[2])+'">'+names(['Мурзик','Барсик','Муся','Пушок','Боцман','Сметанка'])+
    '<button class="btn ghost uqb" id="uqKq" style="min-height:48px;font-size:16px">'+(kd[3]?'Молчит · пусть говорит':'Говорит · пусть помолчит')+'</button>';},
  bind(m){pickB(m,'kc',i=>{kd[1]=i;$('uqKn').textContent=KC[i][0];});pickB(m,'km',i=>{kp=i;R.kot.t0=performance.now()/1000;R.kot.say='';});input(m,12,v=>{kd[2]=v;});
    on('uqKq',()=>{kd[3]=kd[3]?0:1;$('uqKq').textContent=kd[3]?'Молчит · пусть говорит':'Говорит · пусть помолчит';});},
  draw(t){const q=cvs('uqK',210);if(!q)return;const k=2,p=yard(q,k,37);const T0=R.kot.t0,auto=t-T0>5;if(auto&&T0){kp=(kp+1)%KM.length;R.kot.t0=t;R.kot.say='';}else if(!T0)R.kot.t0=t||.01;
    const m=KM[kp][1];if(!R.kot.say){const a={sit:KS.idle,wash:KS.wash,sleep:KS.sleep,hide:KS.hide,joy:KS.joy}[m];R.kot.n=(R.kot.n|0)+1;R.kot.say=a[R.kot.n%a.length].replace('{n}',kd[2]||'Мурзик');}
    q.g.save();q.g.translate(p.x+KX*k,p.y+KY*k);q.g.scale(k,k);cat(q.g,kd[1],m,t);q.g.restore();
    if(!kd[3]){const g=q.g;g.font='700 15px '+(CVL?CVL.font:'system-ui,sans-serif');const w=Math.min(q.W-12,g.measureText(R.kot.say).width+22);g.fillStyle='rgba(255,250,236,.96)';g.strokeStyle='#8a5a2b';g.lineWidth=1.5;rr(g,(q.W-w)/2,8,w,30,10);g.fill();g.stroke();g.fillStyle='#2b2117';g.textAlign='center';g.textBaseline='middle';g.fillText(R.kot.say,q.W/2,23.5,q.W-24);}}};
const KX=37,KY=-13;let K=null,kr=mulberry(Date.now()&0x7fffffff);
function kSay(k,must){if(!K||K.q||K.n>=4&&!must||G.t-K.sT<25&&!must||O3.bub.length||(typeof bubPick==='function'&&bubPick()))return;const a=KS[k];let i=Math.floor(kr()*a.length);if(K.last===a[i])i=(i+1)%a.length;K.last=a[i];K.n++;K.sT=G.t;O3.say(K.x,K.y+4,a[i].replace('{n}',K.nm),4);}
function kSet(m,d){K.m=m;K.e=G.t+d;K.b=G.t;}
function kRun(g){K=null;if(!g||g.tut||SHOT)return;const own=UQ.own('kot'),u=U(),guest=!own&&!u.g&&UQ.can('kot');if(!own&&!guest)return;const M=g.map,a=M.gate,k=own?kNow():[0,Math.floor(kr()*6),'Кот',0],s=a.x+KX+14>356?-1:1;
  K={x:a.x+s*KX,y:a.y+KY,s:s,c:k[1],nm:k[2]||'Мурзик',q:own?k[3]:0,m:'sit',e:6+kr()*6,b:0,n:0,sT:-99,w:g.wave||0,lk:0,bk:0,guest:guest,st:0};}
function kFrame(dt,g){if(!K||g.over)return;const t=g.t,boss=!!(g.boss&&!g.boss.dead&&g.boss.boss);
  if(!K.st&&g.wave>0&&t>3){K.st=1;if(K.guest){U().g=1;save();ev('gost','kot');kSay('guest',1);}else if(kr()<.7)kSay('start');}
  if((g.bossKills||0)>K.bk){K.bk=g.bossKills;kSet('joy',5);kSay('boss');return;}
  if(boss){if(K.m!=='hide'){kSet('hide',999);kSay('hide');}return;}if(K.m==='hide')kSet('sit',4);
  if(g.leaks>K.lk){K.lk=g.leaks;K.wl=1;if(K.m==='sleep')kSet('sit',5);kSay('leak');}
  if(g.wave>K.w){if(K.w>0&&!K.wl&&kr()<.5){kSet('joy',2.6);if(kr()<.5)kSay('joy');}K.w=g.wave;K.wl=0;}
  if(t>K.e){const r=kr();if(K.m!=='sit')kSet('sit',7+kr()*8);else if(r<.5){kSet('wash',4+kr()*2);if(kr()<.35)kSay('wash');}else if(r<.75&&!g.en.length){kSet('sleep',7+kr()*6);if(kr()<.5)kSay('sleep');}else{kSet('sit',6);if(kr()<.4)kSay('idle');}}}
function kDraw(c){if(!K)return;c.save();c.translate(K.x,K.y);if(K.s<0)c.scale(-1,1);c.scale(.92,.92);cat(c,K.c,K.m,G.t-K.b);c.restore();}
META_MODS.unshift({id:'uq',RUN:kRun,FRAME:kFrame,DRAW:kDraw,KILL:krKill});   // первым: богатырь стоит поверх кота; krKill — раньше всех, пока никто не сохранил

/* ================= § «Летопись твоей заставы» =================
   Потап записывает только то, что правда было, с дня, когда появилась. Запись — 6 знаков: день (3) · что (1) · довод (2), по-настоящему в S.o2u.l.
   Кто не купил, у того хранится последняя дюжина — их и видно до покупки. Каждая запись говорит одну и ту же шутку (по самой записи), а не случайную. */
const LV=c=>[Math.floor(c/8),c%8],lvT=c=>{const q=LV(c),h=CH[q[0]]||CH[0];return '«'+h.name+'», '+(q[1]===6?'логово':'бой '+(q[1]+1));},bsT=c=>(EN[(CH[LV(c)[0]]||CH[0]).boss]||{}).n;
const LT={A:[()=>['Завёл летопись','Чернила свежие, рука твёрдая. Почерк — какой есть.'],'📜'],
 a:[c=>[lvT(c)+' — наша взяла',['Пришли, пошумели, ушли. Мы остались.','Пироги тоже наши.','Отбились до обеда. Обед не пострадал.','Просили не записывать. Записываю.','Стрельцы хотят отгул. Думаю.','Держались крепко. Я — за перила.','Забор цел. Почти весь.','Кто-то потерял лапоть. Вернём, если попросит.']],'⚔️'],
 b:[c=>[bsT(c)+' — повержен босс!',['Пришли с шумом, ушли тихо.','Встретили по уставу. Проводили тоже.','На память остались следы и три доски.','Сперва страшно было нам. Потом — не нам.','Записал крупно, чтобы внуки видели.']],'👑'],
 c:[c=>[lvT(c)+' — выстояли еле-еле',['Победа. Но между нами — ничья.','На честном слове. Слово было крепкое.','Ворота скрипели, я скрипел, а выстояли.','Ещё чуть-чуть — и писал бы кто-то другой.','Руки дрожат, поэтому коротко: живы.']],'😅'],
 d:[c=>[lvT(c)+' — три звезды',['Повесил бы на стену, да стена занята.','Чисто сработано. Проверил дважды.','Четвёртую не дают, я спрашивал.','Муха не пролетела. Муха, кстати, пробовала.']],'⭐'],
 e:[n=>['Осада: рекорд, волн — '+n,['Столько ещё не бывало.','Дальше сбился и просто кричал.','Стена просит передышки. Я тоже.','Завтра скажут — приврал. А вот записано.']],'🏰'],
 f:[n=>['Всего одолели: '+fmtNum(n*1000),['Считал сам, пальцы кончились.','Перо затупилось.','Им бы уже задуматься.','Нечисть нынче пошла доверчивая.']],'🔥'],
 g:[n=>['Застава дня, волн — '+n,['День прожит не зря.','Сделали и пошли пить чай.','Завтра привезут другую.','Чужая была застава, а как родная.']],'🎯'],
 h:[c=>['Босс недели: '+bsT(c)+' — готово',['Неделя удалась.','Успели. Воскресенье спасено.','Просил передать, что вернётся. Все они так говорят.']],'🏆'],
 i:[c=>[lvT(c)+' на Сложном',['Сложно было им.','Спина мокрая, знамя сухое.','Говорят, есть полегче. Не искали.']],'⚔️'],
 j:[c=>[lvT(c)+' на Адском',['Жарко. Квас кончился первым.','Пишу коротко: живы.','Черти приходили погреться. Согрели.']],'🔥'],
 k:[c=>['Старая крепость, бой '+(LV(c)[0]+1),['Стены помнят больше, чем говорят.','Дед бы одобрил. Молча.','Ещё страницу перевернули.']],'🏰'],
 m:[c=>[lvT(c)+' — снова наша',['Обычный день на заставе. Хороший.','Ходили проверить. Стоит.','Нечисть всё та же, сапоги новые.','Без спешки, с перерывом на чай.']],'🌾']};
const b36=(n,k)=>('000'+Math.max(0,Math.min(Math.pow(36,k)-1,n|0)).toString(36)).slice(-k);
const lAll=()=>(U().l||'').match(/.{6}/g)||[],today36=()=>b36(day(),3);
function lAdd(t,n){const u=U(),d=today36();if(!u.l)u.l=d+'A00';let l=UQ.uni(u.l+d+t+b36(n,2));if(!UQ.own('letopis'))l=l.slice(-72);u.l=l;}
function lText(r){const t=LT[r[3]]||LT.A,x=t[0](parseInt(r.slice(4),36)||0),j=x[1];let h=7;for(const c of r)h=(h*31+c.charCodeAt(0))%9973;const im=t[1];return {i:im,t:x[0],j:Array.isArray(j)?j[h%j.length]:j};}
const MN=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
const lDate=r=>{const d=new Date(parseInt(r.slice(0,3),36)*864e5);return d.getUTCDate()+' '+MN[d.getUTCMonth()]+' '+d.getUTCFullYear();};
function lRows(a){let h='',d='';for(const r of a){const x=lText(r),q=lDate(r);if(q!==d){d=q;h+='<div class="uqd">'+q+'</div>';}h+='<div class="uqe"><i>'+x.i+'</i><span><b>'+esc(x.t)+'</b>'+esc(x.j)+'</span></div>';}return h;}
// итог боя: одна главная запись. END приходит до того, как звёзды и рекорды обновились
function lEnd(g,win){try{if(!g||g.tut||g.quit&&!g.endless&&!g.dly)return;const c=g.ci*8+g.li,k0=S.o2u&&S.o2u.l;
  if(g.kr!=null){if(win&&!g.uqL){g.uqL=1;lAdd('k',g.kr*8);}}
  else if(g.wk){if(g.wkKill&&!g.uqL&&!(S.wk&&S.wk.w===g.wk.w&&S.wk.got)){g.uqL=1;lAdd('h',c-g.li);}}
  else if(g.dly){const w=Math.max(0,g.wave-1);if(w>=5)lAdd('g',w);}
  else if(g.o3t||g.rule){}
  else if(g.endless){const w=Math.max(0,g.wave-1),b=g.paid?g.paid.best0:S.endBest||0;if(w>b&&w>=5)lAdd('e',w);}
  else if(win&&!g.uqL){g.uqL=1;const dm=g.dif||'n',pv=difStars(g.ci,g.li,dm),st=starsFor(),near=g.lives<=3;
    const t=dm!=='n'?(pv?'':dm==='h'?'j':'i'):!pv&&g.li===5?'b':near?'c':!pv?(st===3?'d':'a'):st===3&&pv<3?'d':'';
    if(t)lAdd(t,c);else if(!lAll().some(r=>r.slice(0,3)===today36()))lAdd('m',c);}
  const a=Math.floor((S.kills-(g.kills-(g.uqK||0)))/1000),b=Math.floor(S.kills/1000);g.uqK=g.kills;if(b>a&&b>0)lAdd('f',b);
  if((S.o2u&&S.o2u.l)!==k0)save();}catch(e){console.warn('uq l',e);}}
META_MODS.push({id:'uql',END:lEnd});
T('letopis','Летопись твоей заставы','Воевода Потап записывает твои победы, боссов и битвы на волоске — с датами','Летопись твоя! Дальше пишем вместе');
let li='';
R.letopis={icon(){if(!li){const c=document.createElement('canvas');c.width=c.height=96;const g=c.getContext('2d');g.scale(2.4,2.4);g.lineJoin='round';g.strokeStyle='#3a2410';g.lineWidth=1.8;g.fillStyle='#8a3a24';rr(g,5,5,28,31,3);g.fill();g.stroke();g.fillStyle='#fbeecb';rr(g,9,7,23,27,2);g.fill();g.stroke();g.strokeStyle='#a97b45';g.lineWidth=1.5;g.beginPath();for(let i=0;i<5;i++){g.moveTo(13,13+i*4);g.lineTo(i===4?22:28,13+i*4);}g.stroke();g.strokeStyle='#3a2410';g.fillStyle='#e8f0ff';g.lineWidth=1.3;g.beginPath();g.moveTo(22,31);g.quadraticCurveTo(24,16,37,6);g.quadraticCurveTo(38,20,25,28);g.closePath();g.fill();g.stroke();li=c.toDataURL();}return li;},
  ready:()=>lAll().length>=3,
  body(o){const a=lAll().reverse(),z=UQ.own('znamya')&&U().z&&U().z[4],n=o?this.n||30:4;let h='<p class="sub">'+(o?(z?'«'+esc(z)+'». ':'')+'Записей: '+a.length+'. Помню последние 200, дальше бумага кончается.':'Пишу с того дня, как взял перо. Вот что уже есть — всё правда, твоё.')+'</p><div class="uqb0">'+lRows(a.slice(0,n))+(a.length?'':'<div class="uqe"><i>📜</i><span><b>Пока чистый лист</b>Сыграй бой — и будет что записать.</span></div>')+'</div>';
    if(o&&a.length>n)h+='<button class="btn ghost uqb" id="uqLm">Раньше ↓</button>';
    if(!o)h+='<p class="note">Без летописи хранится только последняя дюжина записей, старые забываются. С ней — до двухсот: победы, боссы, рекорды, битвы на волоске.</p>';return h;},
  start(){this.n=30;},bind(){on('uqLm',()=>{R.letopis.n+=40;const t=$('mBody').scrollTop;paint();$('mBody').scrollTop=t;});}};

/* ================= § «Свой воин» =================
   Лицо, волосы и наряд того, кто ходит по полю. Умение и сила — от выбранного богатыря (Добрыня, Алёша…), меняется только рисунок.
   Рисунок — HERO_KIT (выше). В бою берём готовую картинку, а не рисуем каждый кадр. */
let vd=null,vt=0;const V0=()=>HERO_KIT.code(HERO_KIT.FACES[0].h),vNow=()=>U().v||[0,V0(),'',0],vim={};
function vImg(code,st){const k=code+(st?1:0);if(!vim[k]){const c=document.createElement('canvas');c.width=192;c.height=222;const g=c.getContext('2d');g.setTransform(3,0,0,3,96,135);HERO_KIT.draw(g,HERO_KIT.parse(code),{step:st?1:0});vim[k]=c;}return vim[k];}
UQ.vh=(c,st)=>{const v=UQ.own('voin')&&S.o2u&&S.o2u.v;if(!v||v[3])return false;c.drawImage(vImg(v[1],st),-32,-45,64,74);return true;};
UQ.vn=()=>{const v=UQ.own('voin')&&S.o2u&&S.o2u.v;return v&&!v[3]&&v[2]||'';};
const VT=[['Лицо','sakfebnm'],['Волосы','hcd'],['Наряд','touvw'],['Приметы','x']];
T('voin','Свой воин','Собери своё лицо, волосы и наряд — и он пойдёт в бой вместо прежнего облика','Свой воин в дружине!');
let vic='',vik='';
R.voin={icon(){const c=UQ.own('voin')?vNow()[1]:V0();if(vik!==c){vik=c;vic=HERO_KIT.canvas(HERO_KIT.parse(c),96).toDataURL();}return vic;},
  start(){vd=vNow().slice();vd.h=HERO_KIT.parse(vd[1]);vt=-1;},
  keep(){const o=U(),n=[vd.h?HERO_KIT.code(vd.h):vd[1],vd[2],vd[3]||0];if(!o.v||o.v.slice(1).join('|')!==n.join('|')){o.v=[mins()].concat(n);save();}},
  row(p){const h=vd.h,k=p.k;let s='';const o=h.s&&p.of||p.o,n=o.length;if(p.m&&h.s)return '';
    for(let i=0;i<n;i++){const q=Object.assign({},h),on=p.b?!!(h.x&(1<<i)):h[k]===i;let inn='';if(p.b)q.x=h.x^(1<<i);else q[k]=i;
      if(p.c)inn=' style="background:'+p.o[i]+'">';else{const full=k==='o'||k==='w'||p.b&&i>3;if(p.b)q.x=1<<i;inn='><img alt="" src="'+HERO_KIT.canvas(q,96,full?{}:{bust:1}).toDataURL()+'">';}
      s+='<button data-vp="'+k+i+'" class="'+(p.c?'':'vb')+(on?' on':'')+'" aria-label="'+o[i]+'"'+inn+'</button>';}
    return '<div class="uql">'+p.n+(p.c||p.b?'':': '+o[h[k]])+'</div><div class="uqc">'+s+'</div>';},
  part(){if(vt<0)return '<div class="uqc">'+HERO_KIT.FACES.map((f,i)=>'<button class="vb vf" data-vf="'+i+'"><img alt="" src="'+HERO_KIT.canvas(f.h,112).toDataURL()+'"><small>'+f.n+'</small></button>').join('')+'</div>';
    return HERO_KIT.P.filter(p=>VT[vt][1].indexOf(p.k)>=0).map(p=>this.row(p)).join('');},
  body(o){return '<p class="sub">Идёт в бой вместо прежнего облика. Умение и сила — от богатыря, которого выбираешь на Карте.</p><canvas id="uqV" class="uqp uqs"></canvas><div class="uqc"><button class="tx'+(vt<0?' on':'')+'" data-vt="-1">Готовые</button>'+VT.map((t,i)=>'<button class="tx'+(vt===i?' on':'')+'" data-vt="'+i+'">'+t[0]+'</button>').join('')+'</div><div id="uqVp">'+this.part()+'</div>'+
    '<div class="uql">Имя воина</div><input class="uqi" maxlength="12" autocomplete="off" placeholder="Как зовут?" value="'+esc(vd[2])+'"><p class="note" style="margin:4px 0">Имя видишь только ты.</p>'+
    (o?'<button class="btn ghost uqb" id="uqVo" style="min-height:48px;font-size:16px">'+(vd[3]?'Сейчас прежний облик · вернуть своего':'Вернуть прежний облик')+'</button>':'');},
  bind(m,o){const me=R.voin,re=()=>{const b=$('uqVp');b.innerHTML=me.part();wire();},wire=()=>{for(const b of m.querySelectorAll('[data-vf]'))b.onclick=()=>{SND.click();vd.h=Object.assign({},HERO_KIT.FACES[+b.getAttribute('data-vf')].h);};
      for(const b of m.querySelectorAll('[data-vp]'))b.onclick=()=>{SND.click();const q=b.getAttribute('data-vp'),k=q[0],i=+q.slice(1);if(k==='x')vd.h.x^=1<<i;else vd.h[k]=i;vd.h=HERO_KIT.norm(vd.h);re();};};
    pickB(m,'vt',i=>{vt=i;re();});wire();input(m,12,v=>{vd[2]=v;});if(o)on('uqVo',()=>{vd[3]=vd[3]?0:1;$('uqVo').textContent=vd[3]?'Сейчас прежний облик · вернуть своего':'Вернуть прежний облик';});},
  draw(t){const q=cvs('uqV',160);if(!q)return;const g=q.g,b=g.createLinearGradient(0,0,0,160);b.addColorStop(0,'#8fc56e');b.addColorStop(1,'#5f9a48');g.fillStyle=b;g.fillRect(0,0,q.W,160);g.fillStyle='#b98f5a';g.fillRect(0,116,q.W,30);
    const st=((t*5)|0)%2===0,x=q.W*.36;g.fillStyle='rgba(30,40,10,.28)';g.beginPath();g.ellipse(x,134,30,8,0,0,TAU);g.fill();g.save();g.translate(x,85-(st&&t?1.5:0));g.scale(2.1,2.1);HERO_KIT.draw(g,vd.h,{step:st?1:0});g.restore();
    const X=q.W*.76;g.save();g.translate(X,120);g.strokeStyle='#ffd84a';g.lineWidth=2;g.beginPath();g.ellipse(0,10,20,7.5,0,0,TAU);g.stroke();g.translate(0,-11);g.scale(.85,.85);HERO_KIT.draw(g,vd.h,{});g.restore();
    g.fillStyle='#fff';g.strokeStyle='rgba(30,50,20,.75)';g.lineWidth=4;g.textAlign='center';g.textBaseline='alphabetic';g.font='800 13px '+(CVL?CVL.font:'system-ui,sans-serif');g.strokeText('так в бою',X,154);g.fillText('так в бою',X,154);if(vd[2]){g.font='800 16px '+(CVL?CVL.font:'system-ui,sans-serif');g.strokeText(vd[2],X,30);g.fillText(vd[2],X,30);}}};

/* ================= § «Старая крепость» — история на 5 боёв =================
   Едет на устройстве «Заставы дня»: newBattle({ci,li:3,dly:{…,kr:i}}), но со своими волнами и своим концом. Золота, славы, наказов и трофеев не даёт — и честно это говорит.
   Сила нечисти — по последней пройденной земле игрока (krC), после поражения бой мягче (до ×0,6). Звёзды — S.o2u.c. Числа подобраны (одинаково ровно от 1-й до 11-й земли): platnoe/oborona-skripty/sim-kr.mjs.
   Бой 1 — бесплатно. Бой i открыт, когда пройден i−1. */
const DED=HERO_KIT.norm({a:3,k:1,f:0,e:1,b:1,n:3,m:0,h:1,c:8,d:5,t:3,o:5,u:10,v:10}),DUN=HERO_KIT.norm({s:1,a:0,k:0,f:0,e:2,b:2,n:0,m:2,h:9,c:7,t:0,o:4,u:3,v:0,x:2});
art('uq_ded',66,g=>{g.translate(0,6);HERO_KIT.draw(g,DED,{});});art('uq_dun',66,g=>{g.translate(0,6);HERO_KIT.draw(g,DUN,{});});
const WHO={p:['Воевода Потап','voevoda'],e:['Дед Еремей','uq_ded'],d:['Дуняша','uq_dun']};
const KR=[
 {n:'Дорога, которой нет',th:0,seed:9417,river:1,side:0,nw:7,k:1.6,pool:['muh','wolf','lesh','bat'],rule:'Обоз идёт за спиной: за каждую чистую волну +20 монет.',
  a:[['p','Нашёл за печкой карту. На ней крепость, которой нет ни на одной другой.'],['e','Есть она. Я там вырос. Дорогу только лесом затянуло.'],['p','Дед Еремей! А чего молчал?'],['e','Никто не спрашивал. Лет сорок.'],['p','Проводим деда домой. Ты держи дорогу, я понесу самовар.']],
  s:['p','Обоз идёт шагом. Дай ему пройти!'],m:['p','Полдороги есть. Самовар цел.'],
  z:[['e','Вон она. Стоит. Меньше, чем я помню.'],['p','Или ты вырос.'],['e','Ключ от ворот у меня. Сорок лет на шее ношу.']]},
 {n:'Гать через топь',th:1,seed:9533,river:1,side:1,nw:7,k:1.5,spd:.85,pool:['piy','kik','ogon','vod'],rule:'Топь вязкая: нечисть идёт медленнее, зато крепче.',
  a:[['e','Перед воротами топь. Раньше тут был мост.'],['p','А теперь?'],['e','А теперь тут мы.'],['d','И я! Я фонарь понесу.'],['p','Дуняша, а ты откуда?'],['d','Я за дедом. Он очки забыл.']],
  s:['e','Стелем гать! Не пускай их к брёвнам.'],m:['d','Я свечу! Лучше бы не светила, конечно.'],
  z:[['e','Замок заржавел.'],['p','А ключ?'],['e','Ключ хороший. Замок плохой.'],['d','А ворота-то не заперты!']]},
 {n:'Пустой двор',th:2,seed:9629,river:0,side:1,nw:8,k:.84,cn:1.6,pool:['skel','upyr','voron','kot'],rule:'Лезут из подвалов: мелкие, но их очень много.',
  a:[['d','Дедушка, а почему тут так тихо?'],['e','Сорок лет двор пустой. Кто-нибудь да завёлся.'],['p','Мыши?'],['e','Хорошо бы мыши.']],
  s:['p','Лезут из подвалов! Мелкие, но много.'],m:['p','Это точно не мыши.'],
  z:[['e','Гляди, на косяке зарубки. Тут мой рост отмечали. Вот семь лет. Вот девять.'],['d','А дальше?'],['e','А дальше мы ушли.']]},
 {n:'Девяносто ступенек',th:4,seed:9718,river:0,side:0,nw:8,k:1.15,pool:['skel','ledyan','snow','rycar'],bell:1,rule:'Дед пробует колокол: время от времени от звона вся нечисть замирает.',
  a:[['p','Зачем тебе на башню, дед?'],['e','Там колокол. Когда уходили, снять не успели.'],['d','Кому звонить-то? Тут никого.'],['e','Вот и узнаем.']],
  s:['e','Девяносто ступенек. Я пошёл. Вы пока подержите.'],m:['d','Сорок пятая! Дед просит не торопить.'],
  z:[['d','Он позвонил! Наверное, до самой реки было слышно.'],['p','Было. Все услышали. И свои, и чужие.']]},
 {n:'Огоньки на реке',th:7,seed:9841,river:1,side:1,nw:9,k:1,boss:'gory',boats:1,pool:['upyr','kik','rycar','chert','prizr'],rule:'Продержись половину волн — причалят свои: +5 жизней и 150 монет.',
  a:[['p','С севера Горыныч. А с реки огоньки. Много.'],['e','Огоньки — не нечисть. Это лодки. Это наши.'],['d','Они услышали колокол!'],['e','Сорок лет ждали, пока кто-нибудь позвонит.'],['p','Значит, держим ворота, пока не дойдут.']],
  s:['p','Держим ворота! Наши уже на реке.'],m:['d','Первая лодка причалила! Там бабушка с ухватом!'],
  z:[['p','К утру в крепости топилось одиннадцать печей.'],['e','Дуняша, встань-ка к косяку. Вот. Твоя зарубка. Рядом с моей.'],['p','А карту я поправил. Теперь такая крепость есть.']]}];
const krC=()=>{let c=CH_ORDER[0];for(const x of CH_ORDER)if(S.stars[x+'-5'])c=x;else break;return c;},krS=i=>+(U().c||'')[i]||0,krOpen=i=>i===0||UQ.own('krepost')&&krS(i-1)>0,krN=()=>KR.filter((k,i)=>krS(i)).length;
let krL={};
function krWaves(i,c){const K=KR[i],R=mulberry(K.seed),ez=Math.max(.6,Math.pow(.88,krL[i]||0)),W=[],hp=HP_MUL[c]*1.12*K.k*ez;const pk=a=>a[Math.floor(R()*a.length)];
  for(let w=0;w<K.nw;w++){const last=w===K.nw-1,B=budget(2,w)*(last?1.2:1)*(K.cn||1),pool=K.pool.slice(0,Math.min(K.pool.length,2+Math.floor(w/2))),g=[],a=w<K.pool.length&&w%2===0?pool[pool.length-1]:pk(pool),two=w>=1,n=cnt(a,B*(two?.6:1));g.push({t:a,n:n,iv:spacing(a)/(K.cn?1.35:1),delay:0});
    if(two){const b=pk(pool.filter(x=>x!==a));g.push({t:b,n:cnt(b,B*.42),iv:spacing(b)/(K.cn?1.35:1),delay:Math.min(12,n*spacing(a)*.4+2)});}
    if(last&&K.boss)g.push({t:K.boss,n:1,iv:1,delay:9,hpm:HP_MUL[c]*.7*ez});
    W.push({g:g,hpm:hp*(1+.04*w),name:last?'Последняя волна':pk(WAVE_NAMES.mix),path:w});}return W;}
function krGo(i){if(!krOpen(i)||!UQ.own('krepost')&&!UQ.can('krepost'))return;const K=KR[i],c=krC();cancelAnimationFrame(raf);hideModal();if(G&&!G.win&&!G.over)boostRefund(.5);
  newBattle({ci:c,li:3,dif:'n',diff:1,dly:{seed:K.seed,th:K.th,river:!!K.river,side:!!K.side,kr:i}});
  G.kr=i;G.krB=JSON.stringify(S.bossKill||null);G.krW=0;G.krK=0;G.krT=22;G.trfId=null;G.waves=krWaves(i,c);G.dspd=K.spd||1;G.hpK=K.spd?1.12:1;warmBattle();
  enterBattle();voice(K.s[1],WHO[K.s[0]][0],WHO[K.s[0]][1],6);ev('kr','krepost',{n:i+1,c:c});}
// босс крепости не идёт в счёт кампании: отметку, которую ставит killEnemy, снимаем сразу — иначе остаётся при выходе через паузу и закрытии вкладки
function krKill(e){if(!G||G.kr==null||!e.boss)return;const b=JSON.parse(G.krB);if(b)S.bossKill=b;else delete S.bossKill;}
function krFrame(dt,g){if(g.kr==null||g.over)return;const K=KR[g.kr],P=g.map.gate;
  if(g.wave>g.krW){if(g.krW>0&&g.kr===0&&g.leaks===(g.krK||0)){g.coins+=20;addNum(P.x,P.y-50,'+20','#ffd84a');}g.krK=g.leaks;g.krW=g.wave;
    if(g.wave===Math.ceil(K.nw/2)+1){voice(K.m[1],WHO[K.m[0]][0],WHO[K.m[0]][1],5);if(K.boats){g.lives+=5;g.maxLives+=5;g.coins+=150;addNum(P.x,P.y-50,'+5 ❤ +150','#ffd84a');}}}
  if(K.bell&&g.wave>0&&g.en.length){g.krT-=dt;if(g.krT<=0){g.krT=26;for(const e of g.en)if(!e.dead)e.stunT=Math.max(e.stunT,e.boss?.8:2.2);for(let i=0;i<3;i++)g.fx.push({k:'wave',x:P.x,y:P.y-40,r:150+i*110,t:0,dur:.9+i*.25,col:'#ffd84a'});SND.boss&&SND.coin();O3.say(P.x,P.y-30,'Бом-м-м!',1.8);}}}
const krHtml=a=>'<div class="uqb0">'+a.map(x=>'<div class="uqt"><img alt="" src="'+ic(WHO[x[0]][1],96)+'"><span><b>'+WHO[x[0]][0]+'</b>'+x[1]+'</span></div>').join('')+'</div>';
function krTalk(i){css();const K=KR[i];cur='';showModal('<div class="uqw"><h3>'+(i+1)+'. '+K.n+'</h3>'+krHtml(K.a)+'<p class="note">'+K.rule+'</p></div><div class="btns stick"><button class="btn big" id="krGo">В бой</button><button class="btn ghost" id="krB">Назад</button></div>','uqk');on('krGo',()=>krGo(i));on('krB',()=>open('krepost',from));}
function krEnd(win){const g=G,i=g.kr,K=KR[i],st=win?starsFor():0;closeRing();$('voice').classList.remove('on');
  try{STAT.end(win?'win':'lose',Object.assign({w:win?g.wave:Math.max(0,g.wave-1),lk:g.leaks,st:st},endX(g)));}catch(e){}
  if(win){const a=[0,1,2,3,4].map(krS);a[i]=Math.max(a[i],st);U().c=a.join('').replace(/0+$/,'');krL[i]=0;lEnd(g,true);}else krL[i]=(krL[i]||0)+1;
  boostRefund(1);g.win=true;save();css();const nx=i<4,own=UQ.own('krepost'),fin=win&&i===4;
  showModal('<div class="uqw"><h3>'+(fin?'Крепость снова жива!':win?'Выстояли!':'Отступили')+'</h3>'+(win?'<div class="bigstars">'+[0,1,2].map(q=>'<img alt="" src="'+ic(q<st?'star':'star0',128)+'">').join('')+'</div><canvas id="uqKr" class="uqp"></canvas>'+krHtml(K.z):krHtml([['p','Ничего. Отдышимся и вернёмся. Дорогу теперь знаем — будет полегче.']]))+'</div>'+
    '<div class="btns stick">'+(win?nx?'<button class="btn big" id="krN">'+(own?'Дальше: '+KR[i+1].n:'Что было дальше')+'</button>':'':'<button class="btn big" id="krN">Ещё раз</button>')+'<button class="btn'+(fin?' big':' ghost')+'" id="krM">На карту</button></div>','uqk');
  if(win)krPic(krN());const out=()=>{if(G)G.endless=true;toMenu('Map');};   // endless — чтобы меню не приняло бой за победу кампании
  on('krM',out);on('krN',()=>{out();if(!win)krGo(i);else if(own)krTalk(i+1);else open('krepost','kr');});}
{const e0=onBattleEnd;onBattleEnd=function(win){if(G&&G.kr!=null)return krEnd(win);return e0.apply(this,arguments);};
 const d0=dlyStart;dlyStart=function(){if(G&&G.kr!=null)return krGo(G.kr);return d0.apply(this,arguments);};
 const s0=statLv;statLv=function(){const d=G&&G.dly;return d&&d.kr!=null?'krep-'+(d.kr+1):s0.apply(this,arguments);};
 const p0=openPause;openPause=function(){const r=p0.apply(this,arguments);if(G&&G.kr!=null&&G.paused){const e=$('mBody').querySelector('.sub');if(e)e.textContent='Старая крепость · '+KR[G.kr].n;}return r;};}
META_MODS.push({id:'uqkr',FRAME:krFrame});
// рисунок крепости: сколько боёв пройдено — настолько она ожила (0…5)
function krPic(n){const q=cvs('uqKr',150);if(!q)return;fort(q.g,q.W,q.H,n);}
function fort(g,W,H,n){const b=g.createLinearGradient(0,0,0,H),day=n>=5,A=[['#1b2340','#39406a'],['#222a4c','#4a4a78'],['#2a3158','#5a5080'],['#333a68','#7a5a88'],['#46487a','#b87a80'],['#6a7ab8','#ffc98a']][n]||['#1b2340','#39406a'];b.addColorStop(0,A[0]);b.addColorStop(1,A[1]);g.fillStyle=b;g.fillRect(0,0,W,H);
  const X=W/2,Y=H-34,I='#1c1210';if(!day)for(let i=0;i<14;i++){g.fillStyle='rgba(255,255,255,'+(.25+i%3*.2)+')';g.fillRect((i*71+13)%W,(i*37)%(H*.42),1.6,1.6);}else{g.fillStyle='#ffe7a0';g.beginPath();g.arc(W*.84,Y-32,17,0,TAU);g.fill();}
  g.fillStyle=day?'#4a7a54':'#232c3e';g.beginPath();g.moveTo(0,Y-16);g.quadraticCurveTo(W*.25,Y-52,W*.52,Y-20);g.quadraticCurveTo(W*.8,Y-46,W,Y-12);g.lineTo(W,H);g.lineTo(0,H);g.fill();
  const wood=day?'#a06a38':n>2?'#7a5234':'#5a4030',dk=day?'#7a4c26':'#3a2a22',roof=n>=4?'#2f8a5a':'#4a4a4e',lit=(x,y,on)=>{g.fillStyle=on?'#ffd870':'#120e12';rr(g,x-3.4,y-4.6,6.8,9.2,1.5);g.fill();if(on){g.fillStyle='rgba(255,210,110,.22)';g.beginPath();g.arc(x,y,12,0,TAU);g.fill();}};g.lineJoin='round';g.strokeStyle=I;
  const hut=(x,w,on,sm)=>{g.lineWidth=1.4;g.fillStyle=wood;g.fillRect(x-w/2,Y-34,w,24);g.strokeRect(x-w/2,Y-34,w,24);g.fillStyle=on?'#8a4a2a':dk;g.beginPath();g.moveTo(x-w/2-5,Y-33);g.lineTo(x,Y-52);g.lineTo(x+w/2+5,Y-33);g.closePath();g.fill();g.stroke();lit(x,Y-25,on);if(sm)for(let i=0;i<4;i++){g.fillStyle='rgba(255,255,255,'+(.5-i*.1)+')';g.beginPath();g.arc(x+w*.25+i*3,Y-54-i*8,3+i*1.5,0,TAU);g.fill();}};
  hut(X-72,34,n>=3,day);hut(X+58,30,n>=5,day);hut(X+100,36,n>=5,day);if(n>=3)hut(X-34,26,n>=4,day);
  const tow=(x,w,h,ok,on)=>{g.lineWidth=1.6;g.fillStyle=wood;g.fillRect(x-w/2,Y-h,w,h+6);g.strokeRect(x-w/2,Y-h,w,h+6);g.strokeStyle=dk;g.lineWidth=1;for(let y=Y-h+6;y<Y+4;y+=6){g.beginPath();g.moveTo(x-w/2+1,y);g.lineTo(x+w/2-1,y);g.stroke();}g.strokeStyle=I;g.lineWidth=1.6;
    if(ok){g.fillStyle=roof;g.beginPath();g.moveTo(x-w/2-5,Y-h+1);g.quadraticCurveTo(x-3,Y-h-12,x,Y-h-30);g.quadraticCurveTo(x+3,Y-h-12,x+w/2+5,Y-h+1);g.closePath();g.fill();g.stroke();}else{g.beginPath();g.moveTo(x-w/2,Y-h);g.lineTo(x-2,Y-h-20);g.moveTo(x+w/2,Y-h);g.lineTo(x+3,Y-h-13);g.stroke();}lit(x,Y-h*.55,on);};
  // частокол: у заброшенной крепости выпали брёвна
  for(let i=0;i<34;i++){const x=X-136+i*8.2;if(Math.abs(x-X)<20)continue;const gone=n<3&&[3,4,9,21,27,28].indexOf(i)>=0||n<2&&[12,24,31].indexOf(i)>=0;const h=gone?7:20+(i*7%4),tl=n<3&&i%6===5?.14:0;g.save();g.translate(x+3.6,Y+6);g.rotate(tl);g.lineWidth=1.2;g.fillStyle=i%2?wood:dk;g.beginPath();g.moveTo(-3.8,0);g.lineTo(-3.8,-h);g.lineTo(0,-h-(gone?0:5));g.lineTo(3.8,-h);g.lineTo(3.8,0);g.closePath();g.fill();g.stroke();g.restore();}
  tow(X-128,24,56,n>=4,n>=4);if(n>=4){g.fillStyle='#ffd24a';g.beginPath();g.moveTo(X-133,Y-43);g.quadraticCurveTo(X-128,Y-60,X-123,Y-43);g.closePath();g.fill();g.stroke();}
  tow(X-21,20,42,n>=1,n>=2);tow(X+21,20,42,n>=1,n>=2);g.fillStyle=wood;g.fillRect(X-12,Y-24,24,8);g.strokeRect(X-12,Y-24,24,8);g.fillStyle=n>=2?'#ffd870':'#120e12';g.fillRect(X-11,Y-16,22,22);g.strokeRect(X-11,Y-16,22,22);if(n<2){g.fillStyle=dk;g.fillRect(X-10,Y-15,20,21);g.strokeRect(X-.5,Y-15,1,21);g.fillStyle='#d8b040';g.fillRect(X-2.5,Y-7,5,5);}
  g.fillStyle=day?'#4f86c4':'#1a2a4a';g.beginPath();g.moveTo(0,Y+12);g.quadraticCurveTo(W*.5,Y+5,W,Y+12);g.lineTo(W,H);g.lineTo(0,H);g.fill();if(n>=1){g.fillStyle='#a8783c';g.beginPath();g.moveTo(X-9,Y+6);g.lineTo(X+9,Y+6);g.lineTo(X+15,H);g.lineTo(X-15,H);g.closePath();g.fill();}
  if(day)for(const x of[.16,.3,.72,.88]){const a=W*x,c=Y+22+(x*100%7);g.fillStyle='#6a3c1c';g.beginPath();g.moveTo(a-12,c-3);g.quadraticCurveTo(a,c+8,a+12,c-3);g.closePath();g.fill();g.stroke();g.fillStyle='#ffd870';g.beginPath();g.arc(a,c-7,2.6,0,TAU);g.fill();g.fillStyle='rgba(255,215,110,.3)';g.beginPath();g.arc(a,c-7,8,0,TAU);g.fill();}}
let kri='',krin=-1;
T('krepost','Старая крепость','История на 5 боёв: свои карты, разговоры и правила. Первый бой — бесплатно','Крепость ждёт! Продолжаем историю');
R.krepost={icon(){const n=krN();if(krin!==n){krin=n;const c=document.createElement('canvas');c.width=c.height=96;const g=c.getContext('2d');rr(g,0,0,96,96,14);g.clip();g.scale(.64,.64);g.translate(-85,0);fort(g,320,150,Math.max(1,n));kri=c.toDataURL();}return kri;},
  body(o){return '<p class="sub">Дед Еремей сорок лет не был дома. Проводим? Пять боёв, у каждого своя карта и своё правило.</p><canvas id="uqKr" class="uqp"></canvas>'+KR.map((K,i)=>{const s=krS(i),op=krOpen(i),free=!o&&i===0;
      return '<button class="uqr" data-kr="'+i+'"'+(op?'':' disabled style="opacity:.62"')+'><span class="t"><b>'+(i+1)+'. '+K.n+'</b><small>'+(s?'★'.repeat(s)+'☆'.repeat(3-s)+' · можно ещё раз':op?K.rule:o?'После боя «'+KR[i-1].n+'»':'Откроется с покупкой')+'</small></span><em>'+(op?free?'бесплатно ▸':'▸':'🔒')+'</em></button>';}).join('')+
    '<p class="note">За эти бои не дают ни золота, ни силы — только историю. Сложность — по твоей заставе, после поражения чуть легче.</p>';},
  bind(m){krPic(krN());for(const b of m.querySelectorAll('[data-kr]'))b.onclick=()=>{SND.click();krTalk(+b.getAttribute('data-kr'));};}};

UQ.x={KR:KR,krGo:krGo,krTalk:krTalk,krC:krC,krWaves:krWaves,fort:fort,krL:krL,vImg:vImg,lAdd:lAdd,lText:lText,LT:LT,cat:cat,k:()=>K,KS:KS,flag:flag,side:side,url:zURL,open:open,shelf:shelf,bindShelf:bindShelf,re:re,U:U,list:list,map:map,offerId:offerId,uqDay:day};
if(UQ.own('znamya')&&!S.bns.svoe){S.bns.svoe=1;if(!S.bn)S.bn='svoe';}
if(G)kRun(G);
if(G&&S.bn==='svoe'&&typeof renderBg==='function')try{renderBg();}catch(e){}   // бой начался раньше, чем пришёл файл
re();
})();
