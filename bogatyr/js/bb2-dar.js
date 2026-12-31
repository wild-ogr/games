'use strict';
/* bb2 DAR (31.12.2026): подарок пострадавшим ветеранам и гостинец вернувшимся 14+ дней — заглушка; правила и тексты — js/bb2-dar-run.js (набор 'dar'). Флаг 'dar'. */
(function(){var B=BB2,ob=function(v){return v&&typeof v==='object'&&!Array.isArray(v);};
  function fix(o){o=ob(o)?o:{};var r={};for(var k in o)if(typeof o[k]==='number'&&isFinite(o[k])&&o[k]>0)r[k]=o[k];return r;}
  B.save('dar',{fix:fix,merge:function(a,c){a=fix(a);c=fix(c);for(var k in c)a[k]=Math.max(a[k]||0,c[k]);return a;}});
  var n=0,busy=0,id; /* время прошлой записи: BOOT.ts — устройство, BOOT.cts — облако (core.js mergeSave; облако может прийти раньше этого файла) */
  B.lazy('dar',['js/bb2-dar-run.js'],function(){return typeof DARX!=='undefined';});
  function stop(){clearInterval(id);}
  function tick(){if(busy)return;if(++n>900||typeof PLAT==='undefined'||PLAT!=='vk'||!B.on('dar'))return stop();
    var D=B.s('dar');if(D.v&&D.r)return stop();
    if(typeof cloudReady==='undefined'||!cloudReady||(typeof G!=='undefined'&&G)||document.body.classList.contains('run')||document.getElementById('modal').classList.contains('on'))return;
    busy=1;var go=function(){stop();try{DARX.go();}catch(e){console.warn('bb2 dar',e);}};
    var need=!D.v&&Object.keys(S.done||{}).length>=5&&typeof SL!=='function'?Promise.all([B.need('dar'),B.need('meta')]):B.need('dar'); /* у игрока с сохранением мета — тегами, набора нет */
    need.then(function(){busy=0;if(document.getElementById('modal').classList.contains('on')||(typeof G!=='undefined'&&G))return;go();},function(){busy=0;});}
  id=setInterval(tick,2000);})();
