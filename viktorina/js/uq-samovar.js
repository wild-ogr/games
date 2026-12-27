/* uq-samovar.js — «Кто унёс самовар?» (товар samovar, 11 гол. / 65 ОК): 20 вопросов, каждый даёт улику; верно — сразу, неверно — после следующего вопроса.
   В конце называешь виновного; промах — подсказка и ещё попытка, тупика нет. Завязка и 4 вопроса бесплатно. Монет и очков нет. Прогресс — S.uq.m. Выключатель ?off=uq.samovar */
(function(){'use strict';
var Q=window.UQ,M=window.UQ_SAM;if(!Q||!M)return;var FREE=4,N=M.q.length,X={};
function st(){var u=Q.U();if(!u.m)u.m=[0,'',0,0];return u.m;}
function peek(){return S.uq&&S.uq.m||[0,'',0,0];}
// улика j на руках: вопрос взят, или прошёл следующий вопрос, или вопросы кончились
function has(m,j){return j<m[0]&&(m[1][j]==='1'||j<m[0]-1||m[0]>=N);}
function log(m){var o=[];for(var j=0;j<N;j++)if(has(m,j))o.push(j);return o;}
var SAM='<svg viewBox="0 0 160 150" class="uqArt" aria-hidden="true"><path d="M18 142 h124" stroke="#8a5a2b" stroke-width="8" stroke-linecap="round"/><path d="M58 126 h44 l8 13 h-60z" fill="#b8741a" stroke="#233247" stroke-width="3"/><path d="M68 112 h24 v14 h-24z" fill="#e09a00" stroke="#233247" stroke-width="3"/><path d="M47 62 q-22 -4 -21 14 q2 12 21 10 M113 62 q22 -4 21 14 q-2 12 -21 10" fill="none" stroke="#233247" stroke-width="8"/><path d="M47 62 q-22 -4 -21 14 q2 12 21 10 M113 62 q22 -4 21 14 q-2 12 -21 10" fill="none" stroke="#b8741a" stroke-width="4"/><path d="M50 52 q-10 30 2 52 q6 10 16 10 h24 q10 0 16 -10 q12 -22 2 -52z" fill="#ffcf40" stroke="#233247" stroke-width="3"/><path d="M58 60 q-5 24 5 40" stroke="#fff3c9" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="40" y="43" width="80" height="11" rx="5" fill="#e09a00" stroke="#233247" stroke-width="3"/><path d="M60 43 q-4 -20 20 -21 q24 1 20 21z" fill="#fff" stroke="#233247" stroke-width="3"/><path d="M100 32 q12 0 14 -10 M60 28 q-12 -2 -10 8 q2 6 10 5" fill="none" stroke="#233247" stroke-width="4" stroke-linecap="round"/><circle cx="80" cy="33" r="4.5" fill="#e5484d"/><circle cx="80" cy="19" r="4" fill="#e5484d" stroke="#233247" stroke-width="2"/><path d="M74 88 h12 v8 q10 0 10 12 h-9 q0 -5 -6 -5 h-7z" fill="#b8741a" stroke="#233247" stroke-width="2.6"/><path d="M80 88 v-7 M72 80 h16" stroke="#233247" stroke-width="4" stroke-linecap="round"/><path d="M72 10 q5 -4 0 -9 M88 10 q5 -4 0 -9" stroke="#9fb4c4" stroke-width="3" fill="none" stroke-linecap="round"/></svg>';
function open(bk){var m=peek(),own=Q.own('samovar'),i=m[0],h=SAM+'<h2 class="uqH">Кто унёс самовар?</h2><p class="uqLd">дворовый детектив</p>'+Q.say('mihalych',m[2]?'happy':'sad',m[2]?'Дело раскрыто, самовар дома. Хочешь — расскажу всё сначала!':i?'Ну что, сыщик, продолжим? Улик уже '+log(m).length+'.':M.intro);
  if(!i&&!m[2])h+=sus();h+='<ul class="uqUl"><li>20 новых вопросов — 20 улик</li><li>Ошибка не страшна: улика придёт чуть позже</li><li>В конце сам называешь, кто унёс</li></ul>';
  if(!own)h+='<p class="uqNt">Завязка и первые 4 вопроса — бесплатно. Монет и очков за дело нет.</p>';
  if(m[2])h+='<button class="btn green noenter" id="uqFin">📖 Чем кончилось дело</button>';
  if(own||i<FREE)h+='<button class="btn accent" id="uqGo">▶ '+(m[2]&&i>=N?'Расследовать заново':i?'Продолжить дело':own?'Начать дело':'Начать — 4 бесплатно')+'</button>';h+=Q.buyBtn('samovar','Всё дело');
  var b=Q.page({t:'Кто унёс самовар?',s:'дворовый детектив',back:bk,h:h}),me=function(){open(bk);};
  if($('uqGo'))$('uqGo').onclick=function(){SND.tap();if(m[2]&&i>=N){var s=st();s[0]=0;s[1]='';s[3]=0;X={};Q.save();}ask(bk);};
  if($('uqFin'))$('uqFin').onclick=function(){SND.tap();fin(me);};Q.bindBuy(b,null,function(y){if(y)ask(bk);else me();});}
function sus(){return '<h3 class="uqH3">Кто был рядом</h3><div class="uqSus">'+M.sus.map(function(s){return '<div class="uqSu"><span class="uqSi">'+Q.who(s[0])+'</span><span><b>'+s[1]+'</b><small>'+s[2]+'</small></span></div>';}).join('')+'</div>';}
function clue(j,late){return '<div class="uqClue"><small>'+(late?'Улика '+(j+1)+' — баба Зина принесла':'Улика '+(j+1))+'</small><p>'+Q.e(M.q[j].c)+'</p></div>';}
function ask(bk){var m=st(),i=m[0],own=Q.own('samovar');if(i>=N)return accuse(bk);if(!own&&i>=FREE)return wall(bk);
  var b=Q.ask4({t:'Кто унёс самовар?',hd:'<button class="pill sm noenter" id="uqNb">🔍 '+log(m).length+'</button>',back:function(){open(bk);},say:{who:'mihalych',m:'norm',t:i===0?'Начнём следствие! Ответь — и улика наша.':i===N-1?'Последний вопрос — и последняя улика!':'Ищем улику номер '+(i+1)+'.'},n:i,all:N,bits:m[1],q:M.q[i],done:function(ok){
    m=st();var was=i>0&&m[1][i-1]==='0';m[0]=i+1;m[1]=(m[1]+(ok?'1':'0')).slice(0,N);Q.save();var last=i+1===N;
    var nb=$('uqNb');if(nb)nb.lastChild.textContent=' '+log(m).length;
    return {h:'<div class="uqStory"><b class="'+(ok?'y':'n')+'">'+(ok?'Верно!':'Мимо. Верный ответ — зелёный.')+'</b><p>'+Q.e(M.q[i].x)+'</p></div>'+(was?clue(i-1,1):'')+(ok||last?clue(i):'<p class="uqNt">Улика припозднится: баба Зина принесёт её после следующего вопроса.</p>'),btn:last?'Назвать виновного':'Дальше →',next:function(){ask(bk);}};}});
  $('uqNb').setAttribute('aria-label','Блокнот с уликами');$('uqNb').onclick=function(){SND.tap();note();};return b;}
// блокнот: соседа можно вычеркнуть нажатием (на ход дела не влияет)
function note(){var m=peek(),l=log(m);modal('<h2>🔍 Блокнот</h2><p class="about">Нажми на соседа, чтобы вычеркнуть.</p><div class="uqChs">'+M.sus.map(function(s){return '<button class="uqCh noenter'+(X[s[0]]?' x':'')+'" data-s="'+s[0]+'"><span class="uqSi">'+Q.who(s[0])+'</span><b>'+s[1]+'</b></button>';}).join('')+'</div>'+
    (l.length?'<ol class="uqOl">'+l.map(function(j){return '<li value="'+(j+1)+'">'+Q.e(M.q[j].l)+'</li>';}).join('')+'</ol>':'<p>Улик пока нет.</p>')+'<div class="row"><button class="btn" id="mCancel">Закрыть</button></div>');
  [].forEach.call($('mcard').querySelectorAll('[data-s]'),function(b){b.onclick=function(){var k=b.getAttribute('data-s');X[k]=!X[k];SND.tap();b.classList.toggle('x',!!X[k]);};});$('mCancel').onclick=hideModal;}
function wall(bk){var b=Q.page({t:'Кто унёс самовар?',s:'дело только началось',back:function(){open(bk);},h:SAM+'<div class="uqClue"><small>Что уже знаем</small><p>'+log(peek()).map(function(j){return Q.e(M.q[j].l);}).join(' ')+'</p></div>'+Q.say('mihalych','wow','За гаражами что-то звякнуло! Пойдём дальше по следу?')+
    '<ul class="uqUl"><li>Ещё 16 вопросов и 16 улик</li><li>Тайная записка, капля олова и сушка с маком</li><li>Развязка — добрая, честное дворовое</li></ul><p class="uqNt">Покупка одна и навсегда.</p>'+Q.buyBtn('samovar','Всё дело')+'<button class="btn" id="uqNo">Не сейчас</button>'});
  Q.bindBuy(b,null,function(y){if(y)ask(bk);else wall(bk);});$('uqNo').onclick=function(){SND.tap();Q.ev('no','samovar');bk();};}
function accuse(bk,hint){var b=Q.page({t:'Кто унёс самовар?',s:'все улики собраны',hd:'<button class="pill sm noenter" id="uqNb">🔍 '+N+'</button>',back:function(){open(bk);},h:Q.say('mihalych',hint?'sad':'wow',hint||'Все улики у нас. Загляни в блокнот и скажи: кто унёс самовар?')+'<div class="uqSus">'+
    M.sus.map(function(s){return '<button class="uqSu noenter'+(X[s[0]]?' x':'')+'" data-s="'+s[0]+'"><span class="uqSi">'+Q.who(s[0])+'</span><span><b>'+s[1]+'</b><small>'+s[2]+'</small></span></button>';}).join('')+'</div>'});
  $('uqNb').onclick=function(){SND.tap();note();};
  [].forEach.call(b.querySelectorAll('[data-s]'),function(x){x.onclick=function(){var k=x.getAttribute('data-s'),m=st();if(k!=='kolya'){m[3]=Math.min(99,m[3]+1);X[k]=true;Q.save();SND.wrong();return accuse(bk,M.no[k]+' Подумай ещё.');}
    m[2]=1;Q.save();SND.win();confetti();fin(function(){open(bk);});};});}
function fin(bk){var m=peek(),k=m[1].split('1').length-1;Q.page({t:'Дело закрыто',s:'самовар дома',back:bk,h:SAM+'<h2 class="uqH">Самовар унёс дядя Коля!</h2>'+Q.say('kolya','happy','Ну не удержался я! Капало ведь.')+M.fin.map(function(t){return '<p class="uqTx">'+Q.e(t)+'</p>';}).join('')+
    '<div class="uqAlb"><small>Альбом Михалыча</small><h2>Дело о самоваре</h2><p>Раскрыто!'+(m[0]>=N?' Верных ответов: <b>'+k+'</b> из '+N+'.':'')+'</p></div><button class="btn accent" id="uqOk">Пить чай!</button>'});$('uqOk').onclick=function(){SND.tap();bk();};}
Q.reg('samovar',{open:open,off:'Дворовый детектив: отвечай, собирай улики, назови виновного. Начало бесплатно.'});
window.UQM={has:has,log:log,peek:peek};
})();
