/* uq-tablich.js — «Табличка знатока» (товар tablich, 5 гол. / 30 ОК): своё имя на настольной табличке под каждым вопросом, 4 вида.
   Имя вводит сам игрок (≤12 знаков), видно только ему, в статистику не уходит. Рамки званий остаются бесплатными. S.uq.t. Выключатель ?off=uq.tablich */
(function(){'use strict';
var Q=window.UQ;if(!Q)return;var VN=['Латунь','Дуб','Гжель','Роспись'],TT=['Знаток','Умная голова','Профессор','Академик'],P=null;
var fl=function(c,l){return '<svg viewBox="0 0 34 30" aria-hidden="true"><path d="M4 26 q10 -4 14 -14" stroke="'+l+'" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M8 18 q-6 -6 -2 -12 q7 3 6 10z M22 24 q8 1 10 -6 q-8 -3 -12 3z" fill="'+l+'"/><g fill="'+c+'"><circle cx="20" cy="4.6" r="3.6"/><circle cx="14.4" cy="8.6" r="3.6"/><circle cx="25.6" cy="8.6" r="3.6"/><circle cx="16.4" cy="14.8" r="3.6"/><circle cx="23.6" cy="14.8" r="3.6"/></g><circle cx="20" cy="10" r="2.6" fill="#ffcf40"/></svg>';};
var SC='<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="6" fill="#f7e2a0" stroke="#8a5e08" stroke-width="1.6"/><path d="M6.5 13.5 l7 -7" stroke="#8a5e08" stroke-width="1.8"/></svg>',BR='<svg viewBox="0 0 34 30" aria-hidden="true"><path d="M4 24 q14 -2 24 -18" stroke="#ffcf40" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M14 22 q8 6 14 0 q-8 -6 -14 0z M8 16 q-2 -9 6 -11 q3 8 -6 11z" fill="#ffcf40"/><g fill="#e5382f"><circle cx="24" cy="6" r="4"/><circle cx="18" cy="12" r="3.6"/><circle cx="28" cy="13" r="3.4"/></g></svg>';
var OR=[SC,'<svg viewBox="0 0 34 30" aria-hidden="true"><path d="M17 26 v-12 M17 16 q-12 2 -12 -8 q12 -2 12 8z M17 14 q12 2 12 -8 q-12 -2 -12 8z" fill="#8fbf5a" stroke="#f2d9a8" stroke-width="1.6"/></svg>',fl('#2b62c4','#2b62c4'),BR];
function plate(v,t,n){return '<div class="uqPl uqPl'+v+'"><i>'+OR[v]+'</i><b>'+TT[t]+' <span>'+Q.e(n)+'</span></b><i class="r">'+OR[v]+'</i></div>';}
function cur(){return S.uq&&S.uq.t||null;}
function html(){var t=cur();return Q.own('tablich')&&t&&t[3]?plate(t[1],t[2],t[3]):'';}
window.UQT={html:html,plate:plate};
// экран вопроса: табличка внутри карточки, до подгонки под высоту
{var r0=window.renderQ;window.renderQ=renderQ=function(){try{var c=document.querySelector('#scr-game .qcard'),x=$('uqPlQ'),h=G?html():'';if(h||x){if(!x){x=document.createElement('div');x.id='uqPlQ';c.appendChild(x);}if(x.__h!==h){x.innerHTML=h;x.__h=h;}}}catch(e){}return r0.apply(this,arguments);};}
function open(bk){var own=Q.own('tablich'),t=cur();if(!P)P=t?t.slice():[0,0,0,''];
  var b=Q.page({t:'Табличка знатока',s:own?'твоя — навсегда':'примерь на себя',back:function(){P=null;bk();},h:'<div class="uqCard uqDemo"><p class="uqQt">Какое море не имеет берегов?</p><div id="uqPv"></div></div>'+Q.say('mihalych','happy',own?'Меняй хоть каждый день — табличка твоя.':'Напиши имя — и посмотри, как будет стоять на столе. Видеть её будешь только ты.')+
    '<label class="uqLb" for="uqNm">Имя на табличке (до 12 букв)</label><input class="uqIn" id="uqNm" maxlength="12" autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="Например, Тамара">'+
    '<div class="uqLb">Звание</div><div class="uqOp" id="uqTi">'+TT.map(function(x,i){return '<button class="uqO noenter" data-i="'+i+'">'+x+'</button>';}).join('')+'</div><div class="uqLb">Вид</div><div class="uqOp" id="uqVi">'+VN.map(function(x,i){return '<button class="uqO noenter" data-i="'+i+'">'+x+'</button>';}).join('')+'</div>'+
    (own?'<button class="btn accent" id="uqSv">Поставить на стол</button>':'<p class="uqNt">Все 4 вида сразу и навсегда. На игру не влияет. Рамки за звания остаются бесплатными.</p>'+Q.buyBtn('tablich','Моя табличка'))});
  var nm=$('uqNm');nm.value=P[3];
  function dr(){$('uqPv').innerHTML=plate(P[1],P[2],P[3].trim()||'Имя');[['uqTi',2],['uqVi',1]].forEach(function(z){[].forEach.call($(z[0]).children,function(x,i){x.classList.toggle('on',i===P[z[1]]);x.onclick=function(){SND.tap();P[z[1]]=i;dr();};});});}
  ['keydown','keyup','keypress'].forEach(function(k){nm.addEventListener(k,function(x){x.stopPropagation();if(x.key==='Enter'&&k==='keydown'){x.preventDefault();nm.blur();}});});
  nm.oninput=function(){var v=Q.clean(nm.value,12);if(v!==nm.value)nm.value=v;P[3]=v;dr();};dr();
  function put(){if(!P[3].trim()){toast('Напиши имя — оно и будет на табличке');nm.focus();return false;}return true;}
  function sv(){Q.U().t=[Q.min(),P[1],P[2],P[3].trim()];Q.save();}
  if($('uqSv'))$('uqSv').onclick=function(){if(!put())return;SND.tap();sv();toast('Табличка на столе!');P=null;bk();};
  Q.bindBuy(b,put,function(y){if(y&&P)sv();open(bk);});}
Q.reg('tablich',{open:open,off:'Твоё имя на настольной табличке под каждым вопросом. Можно примерить.'});
})();
