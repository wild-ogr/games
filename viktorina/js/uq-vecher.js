/* uq-vecher.js — «Вечер у Михалыча» (товар vecher, 7 гол. / 40 ОК): 30 вопросов одной темы, после каждого рассказ. Первые 5 — бесплатно.
   Отдельный набор: в лестницы не входит, «уже виденных» (S.seen) не трогает, монет, очков лиги и медалей не даёт. Прогресс — S.uq.v. Выключатель ?off=uq.vecher */
(function(){'use strict';
var Q=window.UQ,V=window.UQ_VECHER;if(!Q||!V)return;var FREE=5,N=V.q.length;
function st(){var u=Q.U();if(!u.v)u.v=[0,'',0,0];return u.v;}
function peek(){return S.uq&&S.uq.v||[0,'',0,0];}
function good(b){return b.split('1').length-1;}
var REC='<svg viewBox="0 0 160 110" class="uqArt" aria-hidden="true"><rect x="10" y="46" width="140" height="56" rx="8" fill="#a8683a" stroke="#233247" stroke-width="3"/><rect x="18" y="54" width="124" height="40" rx="5" fill="#c98a55"/><ellipse cx="72" cy="58" rx="50" ry="22" fill="#1f2530" stroke="#233247" stroke-width="3"/><ellipse cx="72" cy="58" rx="38" ry="16" fill="none" stroke="#46505f" stroke-width="1.6"/><ellipse cx="72" cy="58" rx="27" ry="11" fill="none" stroke="#46505f" stroke-width="1.6"/><ellipse cx="72" cy="58" rx="15" ry="6.5" fill="#ff7a1a"/><circle cx="72" cy="58" r="2" fill="#fff"/><path d="M134 44 q4 -22 -14 -20 l-26 26" fill="none" stroke="#dfe5ec" stroke-width="5" stroke-linecap="round"/><circle cx="134" cy="48" r="7" fill="#ffcf40" stroke="#233247" stroke-width="2.5"/><path d="M34 26 q6 -10 0 -18 M52 22 q6 -10 0 -18" stroke="#ff7a1a" stroke-width="3" fill="none" stroke-linecap="round"/></svg>';
function open(bk){var v=peek(),own=Q.own('vecher'),i=v[0],all=i>=N,h=REC+'<h2 class="uqH">Вечер у Михалыча</h2><p class="uqLd">«'+V.n+'»</p>'+
    Q.say('mihalych','happy',i&&!all?'А, это ты! Чай ещё тёплый. Продолжим с вопроса '+(i+1)+'.':'Тридцать вопросов про старую эстраду. После каждого — маленькая история. Никуда не спешим.');
  h+='<ul class="uqUl"><li>30 новых вопросов — в лестницах их нет</li><li>После каждого — рассказ Михалыча</li><li>Ошибка ничего не обрывает</li><li>В конце — страница альбома со всеми рассказами</li></ul>';
  if(!own)h+='<p class="uqNt">Первые 5 вопросов — бесплатно. Монет и очков за вечер нет: это просто хороший вечер.</p>';
  if(all||v[2])h+='<button class="btn green noenter" id="uqAl">📖 Страница альбома</button>';
  if(own||i<FREE)h+='<button class="btn accent" id="uqGo">▶ '+(all?'Пройти ещё раз':i?'Продолжить':own?'Начать вечер':'Начать — 5 бесплатно')+'</button>';
  h+=Q.buyBtn('vecher','Весь вечер');
  var b=Q.page({t:'Вечер у Михалыча',s:'старые пластинки',back:bk,h:h}),me=function(){open(bk);};
  if(Q.ok(function(){return $('uqGo');}))$('uqGo').onclick=function(){SND.tap();if(all){var s=st();s[0]=0;s[1]='';Q.save();}ask(bk);};
  if($('uqAl'))$('uqAl').onclick=function(){SND.tap();album(me);};Q.bindBuy(b,null,function(y){if(y)ask(bk);else me();});}
function ask(bk){var v=st(),i=v[0],own=Q.own('vecher');if(i>=N)return album(function(){open(bk);});if(!own&&i>=FREE)return wall(bk);
  Q.ask4({t:V.n,back:function(){open(bk);},say:{who:'mihalych',m:'norm',t:V.say[i]},n:i,all:N,bits:v[1],q:V.q[i],done:function(ok){
    v=st();v[0]=i+1;v[1]=(v[1]+(ok?'1':'0')).slice(0,N);if(i+1===N){v[2]++;v[3]=Math.max(v[3],good(v[1]));}Q.save();
    return {h:'<div class="uqStory"><b class="'+(ok?'y':'n')+'">'+(ok?'Верно!':'Мимо! А было так:')+'</b><p>'+Q.e(V.q[i].x)+'</p></div>',btn:i+1===N?'Открыть страницу альбома':'Дальше →',next:function(){if(i+1===N){SND.win();confetti();album(function(){open(bk);},1);}else ask(bk);}};}});}
function wall(bk){var v=peek(),b=Q.page({t:'Вечер у Михалыча',s:'дальше — 25 вопросов',back:function(){open(bk);},h:REC+Q.say('mihalych','happy','Пять пластинок послушали, верных — '+good(v[1])+'. Дальше — самое интересное, если захочешь.')+
    '<ul class="uqUl"><li>Кто пел в костюме Пьеро</li><li>Певица, которая стояла у заводского станка</li><li>Романс, который издал Пол Маккартни</li><li>Американец на БАМе</li><li>И ещё 21 история</li></ul><p class="uqNt">Покупка одна и навсегда. Пройти можно сколько угодно раз.</p>'+Q.buyBtn('vecher','Весь вечер')+'<button class="btn" id="uqNo">Не сейчас</button>'});
  Q.bindBuy(b,null,function(y){if(y)ask(bk);else wall(bk);});$('uqNo').onclick=function(){SND.tap();Q.ev('no','vecher');bk();};}
function album(bk,fresh){var v=peek(),n=v[2]?N:v[0],h='<div class="uqAlb"><small>Альбом Михалыча</small>'+REC+'<h2>«'+V.n+'»</h2><p>'+(fresh?'Сегодня верных: <b>'+good(v[1])+'</b> из '+N:'Лучший счёт: <b>'+v[3]+'</b> из '+N)+'</p><p>'+(v[3]>=25?'Вот это слух! Хоть сейчас на радио.':v[3]>=15?'Славно посидели. Приходи ещё!':'Зато историй теперь — на все посиделки.')+'</p></div><h3 class="uqH3">Все рассказы</h3>';
  for(var i=0;i<n;i++)h+='<div class="uqStr"><b>'+(i+1)+'. '+Q.e(V.q[i].q)+'</b><i>'+Q.e(V.q[i].a[0])+'</i><p>'+Q.e(V.q[i].x)+'</p></div>';
  Q.page({t:'Страница альбома',s:V.n,back:bk,h:h});}
Q.reg('vecher',{open:open,off:'30 вопросов про старую эстраду, после каждого — рассказ. Первые 5 бесплатно.'});
window.UQV={album:album,peek:peek,good:good};
})();
