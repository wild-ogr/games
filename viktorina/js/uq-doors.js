/* uq-doors.js — двери в «Особенное»: строка в «Наградах» и листок на Доске затей. Не новичку (10 лестниц и 10 заходов) или у кого уже куплено; нечего показать — дверей нет. */
(function(){'use strict';
var Q=window.UQ;if(!Q)return;
function vis(){return Q.part()&&Q.list().length>0&&(Q.anyOwn()||Q.vet());}
{var a0=UI.go;UI.go=function(n){var r=a0.apply(this,arguments);if(n==='awards'||n==='medals')Q.ok(row);return r;};}
{var w0=window.RVH&&RVH.awards;if(w0)RVH.awards=function(){var r=w0.apply(this,arguments);Q.ok(row);return r;};}
UI.on('show',function(id){if(id==='scr-awards')setTimeout(function(){Q.ok(row);},0);});
function row(){var b=$('awBody'),x=$('awUq');if(!b||!vis()){if(x)x.parentNode.removeChild(x);return;}if(x)return;var r=b.querySelector('.awRows');if(!r){r=document.createElement('div');r.className='awRows';b.insertBefore(r,b.querySelector('.awH'));}
  var d=document.createElement('button');d.id='awUq';d.className='awR noenter';d.innerHTML='<span class="awI">🎤</span><span class="awT"><b>Особенное у Михалыча</b><small>'+(Q.can('vecher')||Q.own('vecher')?'вечер с рассказами, детектив и другое':'по желанию')+'</small></span><i class="go">›</i>';r.appendChild(d);Q.ok(function(){LK.scan(d);});
  d.onclick=function(){SND.tap();Q.shelf(function(){UI.go('awards');});};}
function leaf(){var el=$('vmgBoard');if(!el||el.style.display==='none'||!vis()||el.querySelector('.uq-lf'))return;var l=el.querySelector('.vmg-lfs');if(!l)return;
  var b=document.createElement('button');b.className='vmg-lf uq-lf';b.style.setProperty('--r','-1deg');b.innerHTML='<span class="vmg-pin"></span><span class="vmg-lfI">🎤</span><b>Особенное</b><small>Вечер у Михалыча, детектив и другое</small><span class="vmg-lfF">посмотреть</span>';l.appendChild(b);Q.ok(function(){LK.scan(b);});
  b.onclick=function(){SND.tap();el.style.display='none';Q.shelf(null);};}
if(window.MutationObserver&&$('app'))new MutationObserver(function(){Q.ok(leaf);}).observe($('app'),{childList:true,subtree:true});
Q.boot();
})();
