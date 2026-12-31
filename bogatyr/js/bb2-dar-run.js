'use strict';
/* догружаемая часть bb2 DAR (набор 'dar'); заглушка с сохранением и метками времени — js/bb2-dar.js */
/* ===== bb2 DAR (31.12.2026, решение владельца «ДА»): подарок пострадавшим ветеранам и гостинец вернувшимся =====
   Журнал — ~/Projects/hobby-analytics/prokachka-2512/platnoe/БОГАТЫРЬ-ПОДАРОК.md. Флаг 'dar' (?bb2=-dar, пульт BB2.off('dar')).
   Только ВК/ОК (PLAT==='vk'): облако у них общее, на Яндексе игры нет. Решаем один раз за запуск, когда облако слито, мы в меню и окон нет.
   1) «Ветеран» (один раз навсегда, до 31.03.2027): v25.1–v27.4 на чистом устройстве сбрасывали Славу и питомцев (починено v27.5).
      Кто это — статистика не знает (она безымянная), поэтому игра узнаёт сама по сохранению: пройдено 5+ глав, а Слава и лучший питомец
      меньше половины обычного «нижней четверти» (podarok.py, 27.11–27.12), и игра установлена не позже 27.12.2026.
      ПОДНИМАЕМ ДО нижней четверти (не прибавляем): 5–7 глав — Слава 6; 8–10 — 8, питомец 3; 11–14 — 12/4; 15–19 — 12/7; 20+ — 44/8.
   2) «Вернулся» (один раз навсегда): не заходил 14+ дней (последняя запись и на устройстве, и в облаке старше), был хоть один поход →
      золото 500 (до 3 глав) или 1000 (×(1+ECO.login·landsU), как 7-й день входа).
   Сохранение S.bb2.dar = {v: когда выдан ветеранский, r: когда выдан гостинец} — числа, слияние «максимум».
   STAT: dar {a:'v', n глав, s0/s1 Слава, p0/p1 питомец} · dar {a:'r', d дней не было, g золото}. */
(function(){
  var B=BB2,ob=function(v){return v&&typeof v==='object'&&!Array.isArray(v);};
  var DAR={end:20270331,inst:20261227,away:14,gold:[500,1000],
    tb:[[20,44,8],[15,12,7],[11,12,4],[8,8,3],[5,6,0]]}; /* [от глав, Слава до, питомец до] */
  function on(){return typeof PLAT!=='undefined'&&PLAT==='vk'&&B.on('dar');}
  function dayN(t){var d=new Date(t+3*3600e3);return d.getUTCFullYear()*1e4+(d.getUTCMonth()+1)*100+d.getUTCDate();} /* день по МСК */
  function slXp(l){var x=0;for(var i=1;i<l;i++)x+=50+10*i;return x;}
  function row(n){for(var i=0;i<DAR.tb.length;i++)if(n>=DAR.tb[i][0])return DAR.tb[i];return null;}
  /* ---------- кто подходит ---------- */
  function vetCheck(now){var D=B.s('dar');if(D.v||dayN(now)>DAR.end)return null;
    var stc=ob(S.stc)?+S.stc.c||0:0;if(stc&&stc>DAR.inst)return null;
    var n=Object.keys(S.done||{}).length,t=row(n);if(!t)return null;
    if(typeof SL!=='function'||typeof slLv!=='function'||!SL())return null; /* модуль Славы не загружен — ждём */
    var s0=slLv(SL().x).l,p=typeof P==='function'?P():null,th='',p0=0;
    if(p&&typeof petSync==='function'){petSync();for(var i=0;i<p.own.length;i++){var l=p.lv[p.own[i]]||1;if(l>p0){p0=l;th=p.own[i];}}}
    var lostS=s0<=Math.floor(t[1]/2),lostP=!t[2]||!th||p0<=Math.max(1,Math.floor(t[2]/2));
    if(!lostS||!lostP)return null;
    var s1=Math.max(s0,t[1]),p1=th&&t[2]?Math.max(p0,t[2]):p0;if(s1===s0&&p1===p0)return null;
    return {n:n,s0:s0,s1:s1,th:th,p0:p0,p1:p1};}
  function retCheck(now){var D=B.s('dar');if(D.r||!(S.runs>0))return null;var prev=Math.max(+BOOT.ts||0,+BOOT.cts||0);if(!prev)return null;
    var d=Math.floor((now-prev)/864e5);if(d<DAR.away)return null;
    var n=Object.keys(S.done||{}).length,u=typeof landsU==='function'?landsU():0,k=typeof ECO==='object'&&ECO.login||0;
    return {d:d,g:Math.round(DAR.gold[n<3?0:1]*(1+k*u))};}
  /* ---------- выдать ---------- */
  function give(v,r,now){var D=B.s('dar');
    if(v){var s=SL();if(v.s1>v.s0&&typeof slAddXp==='function')slAddXp(slXp(v.s1)-s.x,'dar');if(typeof slTouch==='function')slTouch();
      if(v.th&&v.p1>v.p0){var p=P();p.lv[v.th]=v.p1;if(!p.cur)p.cur=v.th;if(typeof petTouch==='function')petTouch();}
      D.v=now;B.stat('dar',{a:'v',n:v.n,s0:v.s0,s1:v.s1,p0:v.p0,p1:v.p1});}
    if(r){S.gold+=r.g;try{if(typeof ern==='function')ern('gift',r.g);}catch(e){}D.r=now;B.stat('dar',{a:'r',d:r.d,g:r.g});}
    save();try{if(typeof setGold==='function')setGold();}catch(e){}}
  function win(v,r){var t='',h;
    if(v)t+='<p class="sub" style="font-size:14px">'+L('Прости, богатырь: прежние версии игры на новом телефоне могли сбросить Славу и питомцев. Мы это починили.','Sorry, hero: older versions could reset Glory and pets on a new device. We have fixed it.')+'</p>'+
      '<p class="sub" style="font-size:14px">'+L('Остался старый телефон или компьютер, где ты играл? Зайди с него — всё вернётся само.','Still have the old phone or computer you played on? Open the game there — everything comes back by itself.')+'</p>'+
      '<div class="card"><b>'+L('Подарок от князя:','A gift from the Prince:')+'</b><br>'+(v.s1>v.s0?L('Слава — ','Glory — ')+v.s1+L(' уровень',' level'):'')+
      (v.th&&v.p1>v.p0?(v.s1>v.s0?'<br>':'')+(typeof PETS==='object'&&PETS[v.th]?PETS[v.th].n:L('Питомец','Pet'))+' — '+v.p1+L(' уровень',' level'):'')+'</div>';
    if(r)t+='<p class="sub" style="font-size:14px">'+L('Давно не виделись! Пока тебя не было, мы починили вторую главу. Вот гостинец в дорогу:','Long time no see! While you were away we fixed chapter two. Here is a gift for the road:')+'</p>'+
      '<div class="card"><b>+'+(typeof fmtNum==='function'?fmtNum(r.g):r.g)+(typeof goldW==='function'?goldW():'')+'</b></div>';
    h='<h3>'+L('С возвращением, богатырь!','Welcome back, hero!')+'</h3>'+t+'<div class="btns"><button class="btn big" id="bb2DarOk">'+L('Спасибо!','Thanks!')+'</button></div>';
    showModal(h,'dar');var b=document.getElementById('bb2DarOk');if(b)b.onclick=function(){try{SND.chest();}catch(e){}hideModal();try{if(typeof lateRe==='function')lateRe();}catch(e){}};}
  /* вход из заглушки: облако слито, мы в меню, окон нет */
  window.DARX={go:function(){var now=typeof nowMs==='function'?nowMs():Date.now(),v=null,r=null;
    try{v=vetCheck(now);r=retCheck(now);}catch(e){console.warn('bb2 dar',e);return;}
    if(!v&&!r)return;try{give(v,r,now);win(v,r);}catch(e){console.warn('bb2 dar give',e);}},cfg:DAR};
})();
