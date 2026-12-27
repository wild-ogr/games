/* uq-kniga.js — «Книга знатока» (товар kniga, 7 гол. / 40 ОК): любимая тема, самый трудный взятый вопрос («знают N из 10» — KNOW, настоящие ответы), медали и слово Михалыча о каждой.
   Дат и трудных вопросов в прежнем сохранении нет — ведём со дня покупки. Бесплатные медали, марки и звания остаются. S.uq.k. Выключатель ?off=uq.kniga */
(function(){'use strict';
var Q=window.UQ;if(!Q)return;var pg=0,W=window;
var TX={ussr:'Тут каждый вопрос пахнет бабушкиным сервантом.',vhs:'Кассету карандашом мотали? Значит, наш человек.',school:'Дневник бы такой — мама бы на стенку повесила.',muz:'С тобой хоть сейчас на концерт по заявкам.',trad:'Без тебя ни один праздник во дворе не начнём.',toys:'Детство вспомнить — дело серьёзное.',kino:'Полстраны у телевизора, а ты уже знаешь, чем кончится.',kitchen:'Тётя Валя сказала: рецепты теперь у тебя спрашивать.',dacha:'Рассада тебя слушается, это сразу видно.',dom:'И гвоздь забить, и ответ найти.',pets:'Кот Ять мурлычет. А он кому попало не мурлычет.',auto:'Дядя Коля зовёт в гараж — посоветоваться.',moda:'Знания сидят как влитые.',tech:'Утюг, радио, ракета — всё по полочкам.',lang:'Баба Зина поставила пятёрку. Красной ручкой!',lit:'Читать — не мешки ворочать, а толку больше.',history:'Сколько царей было, а ты всех помнишь.',riddle:'Мои загадки щёлкаешь, как семечки. Обидно даже!',job:'Любое дело знаешь, с какой стороны взять.',net:'Валерка просил научить его.',art:'Тонкий вкус. Я аж метлу отставил.',sci:'Голова! Академики пусть подвинутся.',space:'До звёзд, выходит, рукой подать.',geo:'По карте с тобой не заблудишься.',world:'Весь свет обошли — с одной лавочки.',nature:'Каждую птицу по голосу знаешь.',les:'Грибное место так и не выдашь?',trip:'Чемодан, перрон, чай в подстаканнике — красота.',sport:'Дед Митяй снял кепку. Он её снимает редко.'};
function tx(k){return TX[k]||'Редкая тема — а ты и тут не теряешься.';}
function lv(n){return TCM.filter(function(v){return v<=n;}).length;}
function dt(d){d=new Date(d*864e5);return d.getUTCDate()+' '+['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'][d.getUTCMonth()]+' '+d.getUTCFullYear();}
function K(){var u=Q.U();if(!u.k){u.k={d:Q.day(),m:{}};for(var t in S.tc)if(lv(+S.tc[t]||0))u.k.m[t]=String(lv(+S.tc[t]));}return u.k;}
function upd(){if(!Q.own('kniga'))return 0;var nw=!(S.uq&&S.uq.k),k=K(),ch=nw;for(var t in S.tc){var n=lv(+S.tc[t]||0),h=k.m[t]?Q.cnt(k.m[t]):0;while(h<n){k.m[t]=(k.m[t]||'0')+'.'+Q.day().toString(36);h++;ch=1;}}return ch;}
// взят сам: верно, с первого раза, без подсказок
if(!Array.isArray(W.answerHook))W.answerHook=[];
W.answerHook.push({id:'uq-kniga',fn:function(i){if(!Q.own('kniga'))return;setTimeout(function(){try{var ch=upd();
    if(i&&i.ok&&!i.hint&&!i.tries&&QI[i.id]&&W.KNOW){var z=KNOW.of(QI[i.id]),k=K();if(z&&z.real&&(!k.h||z.n10<k.h[1])){k.h=[i.id,Math.max(0,Math.round(z.n10))];ch=1;}}if(ch)Q.save();}catch(e){}},0);}});
function fav(){var b=null,n=0;for(var i=0;i<TK.length;i++){var c=tcOf(TK[i]);if(c>n){n=c;b=TK[i];}}return b&&[b,n];}
function pages(own){var o=[],f=fav(),nm=own&&S.uq&&S.uq.t&&Q.own('tablich')?S.uq.t[3]:'',k=own?K():null;
  o.push('<small>Книга знатока</small>'+(nm?'<h2>'+Q.e(nm)+'</h2>':'<h2>Моя книга</h2>')+'<p>Верных ответов: <b>'+Math.max(S.correct||0,0)+'</b></p><p>Уровень: <b>'+((S.lvl||0)+1)+'</b></p>'+(k?'<p class="d">Ведём с '+dt(k.d)+'</p>':'<p class="d">Начнём вести со дня покупки</p>'));
  o.push('<small>Любимая тема</small>'+(f?'<h2>'+TN[f[0]].ic+' '+Q.e(TN[f[0]].n)+'</h2><p>Верных: <b>'+f[1]+'</b></p><blockquote>'+tx(f[0])+'<cite>Михалыч</cite></blockquote>':'<h2>Ещё впереди</h2><p>Сыграй пару лестниц — и она найдётся.</p>'));
  var hq=k&&k.h&&QI[k.h[0]];
  o.push('<small>Самый трудный взятый вопрос</small>'+(hq?'<h2 class="q">'+Q.e(hq.q)+'</h2><p>Ответ: <b>'+Q.e(hq.a[0])+'</b></p><p class="kn">Знают '+k.h[1]+' из 10</p><blockquote>'+(k.h[1]<=3?'Такое берут единицы. Горжусь!':'Крепкий орешек. А будут и покрепче!')+'<cite>Михалыч</cite></blockquote>':'<h2>Страница ждёт</h2><p>Сюда попадёт самый трудный вопрос, взятый с первого раза и без подсказок.'+(own?' Сыграй лестницу!':'')+'</p>'));
  var md=[];for(var i=0;i<TOPICS.length;i++){var t=TOPICS[i],n=lv(tcOf(t.k));if(n&&TN[t.k])md.push([t.k,n]);}
  if(!md.length)o.push('<small>Медали</small><h2>Пока пусто</h2><p>Первая медаль темы — за '+TCM[0]+' верных ответов.</p>');
  else if(!own)o.push('<small>Медали</small>'+med(md[0],null)+'<p class="d">'+(md.length>1?'И ещё '+(md.length-1)+' — со словом Михалыча о каждой.':'Новые медали будут появляться здесь с датой.')+'</p>');
  else for(i=0;i<md.length;i+=3)o.push('<small>Медали</small>'+md.slice(i,i+3).map(function(x){return med(x,k);}).join(''));
  if(own){var a=[];if(S.uq.v&&S.uq.v[2])a.push('<p>Вечер «'+UQ_VECHER.n+'»: лучший счёт <b>'+S.uq.v[3]+'</b> из 30</p>');if(S.uq.m&&S.uq.m[2])a.push('<p>Дело о самоваре: <b>раскрыто</b></p>');if(a.length)o.push('<small>Вечера и дела</small><h2>Было дело!</h2>'+a.join(''));}
  return o;}
function med(x,k){var r=k&&k.m[x[0]]?k.m[x[0]].split('.'):null,d=r&&r.length>1?dt(parseInt(r[r.length-1],36)):'';return '<div class="uqMd"><span>'+['','🥉','🥈','🥇'][x[1]]+'</span><div><b>'+Q.e(TN[x[0]].n)+'</b><em>'+tx(x[0])+'</em>'+(d?'<i>'+d+'</i>':'')+'</div></div>';}
function open(bk,keep){var own=Q.own('kniga');if(!keep)pg=0;if(own&&upd())Q.save();var P=pages(own);pg=Math.max(0,Math.min(P.length-1,pg));
  var b=Q.page({t:'Книга знатока',s:own?'твоя — навсегда':'загляни внутрь',back:bk,key:function(x){if(x.key==='ArrowLeft')go(-1);if(x.key==='ArrowRight')go(1);},h:'<div class="uqBook"><div class="uqPg">'+P[pg]+'</div></div><div class="uqFl"><button class="btn noenter" id="uqL" aria-label="Назад по страницам">←</button><span>'+(pg+1)+' из '+P.length+'</span><button class="btn noenter" id="uqR" aria-label="Дальше по страницам">→</button></div>'+
    (own?'':'<p class="uqNt">Это твоя настоящая книга, открыта на пробу. После покупки Михалыч начнёт вести даты медалей и трудные вопросы — с этого дня. Сами медали, марки и звания бесплатны, как и были.</p>'+Q.buyBtn('kniga','Вести книгу'))});
  function go(d){var n=pg+d;if(n<0||n>=P.length)return;pg=n;SND.tap();open(bk,1);}
  $('uqL').disabled=pg===0;$('uqR').disabled=pg===P.length-1;$('uqL').onclick=function(){go(-1);};$('uqR').onclick=function(){go(1);};Q.bindBuy(b,null,function(){open(bk,1);});}
Q.reg('kniga',{open:open,got:upd,off:'Любимая тема, трудные вопросы и медали со словом Михалыча. Можно полистать.'});
window.UQK={upd:upd,pages:pages,TX:TX};
})();
