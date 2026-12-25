/* wdg.js — сторож тупиков (25.12.2026). Открыто окно, а нажать в нём нечего ≥ 3 с → игра сама выводит игрока и пишет STAT 'wdg'.
   Повод — «Новый уровень!» без карточек в гл.2 (07.11–25.12: 157 заходов, ни одной ошибки в статистике).
   Шаги (раз в секунду, пока нажать нечего): 1 'cls' — снять с окна чужие классы и скрытие; 2 'btn' — нажать за игрока спрятанную кнопку
   (карточка уровня, «Забрать», «Дальше», «Закрыть»; НИКОГДА — рекламу и покупку); 3 'close' — закрыть окно: бой продолжается, вне боя — карта.
   Молчит: ролик/межэкранная/оплата, свёрнутая игра, загрузка. Любая видимая кнопка, ссылка, ползунок или нажимаемый блок — окно исправно.
   Событие: wdg {k: вид окна, h: заголовок, a: шаг, ok: 1 — помогло, t: секунда боя, l: глава, c: классы окна}. Выключить: ?bb2=-wdg. */
(function(){
  if(typeof BB2!=='object'||!BB2)return;
  var WAIT=3,bad=0,step=0,rep=0,last=null,lastT=0,own=null;
  function $i(i){return document.getElementById(i);}
  function on(){try{return BB2.on('wdg');}catch(e){return true;}}
  function shown(e){var r=e.getBoundingClientRect();if(r.width<8||r.height<8)return false;
    for(var x=e;x&&x!==document.body;x=x.parentElement){var s=getComputedStyle(x);if(s.display==='none'||s.visibility==='hidden'||+s.opacity<.05)return false;}
    return !e.disabled&&getComputedStyle(e).pointerEvents!=='none';}
  function usable(m){var a=m.querySelectorAll('button,a,input,select,textarea,label,canvas,iframe,[onclick],[role=button],[tabindex]'),i;
    for(i=0;i<a.length;i++)if(shown(a[i]))return true;
    a=m.querySelectorAll('*');for(i=0;i<a.length&&i<600;i++)if((a[i].onclick||getComputedStyle(a[i]).cursor==='pointer')&&shown(a[i]))return true;
    return false;}
  function vis(id){var e=$i(id);return !!e&&getComputedStyle(e).display!=='none';}
  function busy(){if(document.hidden)return true;
    try{if(adShowing||adBusy)return true;}catch(e){}
    try{if(typeof PAY!=='undefined'&&PAY.busy)return true;}catch(e){}
    var a=$i('ad');return !!(a&&a.classList.contains('on'))||!!$i('adLoad')||vis('adWait')||vis('loading')||!!$i('ldfail');}
  function open(){var w=$i('modal');return !!w&&w.classList.contains('on');}
  function log(m,a,ok){if(rep>=6)return;rep++;var g=typeof G!=='undefined'?G:null,h=m.querySelector('h3'),o={k:m.getAttribute('data-w')||'-',h:h?(h.textContent||'').trim().slice(0,30):'',a:a,ok:ok?1:0,c:last||''};
    if(g){o.t=Math.round(g.t||0);try{o.l=chPos(g.chi);}catch(e){}}try{STAT.ev('wdg',o);}catch(e){}}
  function press(m){var q=['.upc','#chOk','#gNo','#dFree','#dEnd','#rNext','#rForge','#rOk','#pRes'],i,j,a,k=m.getAttribute('data-w');
    function can(b){return b&&!b.disabled&&!/\bad\b/.test(b.className||'')&&!b.hasAttribute('data-g')&&!b.hasAttribute('data-pay')&&!/pay|buy/i.test(b.id||'')&&!(b.closest&&b.closest('.pay,.prow'));}
    for(i=0;i<q.length;i++){if(q[i]==='.upc'&&k!=='level')continue;a=m.querySelectorAll(q[i]);for(j=0;j<a.length;j++)if(can(a[j])){a[j].click();return true;}}
    a=m.querySelectorAll('.btns button,.btns .btn');for(j=a.length-1;j>=0;j--)if(can(a[j])){a[j].click();return true;}return false;}
  function leave(m){var g=typeof G!=='undefined'?G:null;
    if(g&&!g.over){if(m.getAttribute('data-w')==='level'){openLevelUp.tok=(openLevelUp.tok||0)+1;g.lvlQ=Math.max(0,(g.lvlQ|0)-1);}
      if(g.hero&&!(g.hero.hp>0)){hideModal();endRun(false);return;}
      hideModal();g.pauseOpen=false;g.paused=false;try{musicDuck(1);}catch(e){}YG.start();return;}
    if(g)toMenu('Map');else hideModal();}
  function tick(){if(!on())return;var m=$i('mBody'),t=Date.now(),gap=t-lastT;lastT=t;
    if(m&&m.firstElementChild!==own){own=m.firstElementChild;bad=0;step=0;} /* другое окно — счёт заново */
    if(gap>2500||!m||!open()||busy()||/\bguard\b/.test(m.className||'')){bad=0;step=0;return;} /* вкладка спала, телефон задумался, или идёт защита от случайного касания (guard, 0,35 с) — считаем заново */
    if(usable(m)){bad=0;step=0;return;}
    if(++bad<WAIT)return;step++;
    if(step===1){last=(m.className||'').replace(/\bpanel\b/,'').trim();var h=[].slice.call(m.querySelectorAll('[style*="none"]')).filter(function(e){return /\bbtns\b|\bcards\b/.test(e.className||'');});
      m.className='panel';h.forEach(function(e){e.style.display='';});var y=usable(m);log(m,'cls',y);if(y){bad=0;step=0;}return;}
    if(step===2){log(m,'btn',0);try{if(press(m))return;}catch(e){}}
    log(m,'close',1);bad=0;step=0;try{leave(m);}catch(e){try{hideModal();}catch(x){}}}
  window.WDG={bad:function(){var m=$i('mBody');return open()&&!busy()&&!usable(m);},n:function(){return rep;}};
  setInterval(tick,1000);
})();
