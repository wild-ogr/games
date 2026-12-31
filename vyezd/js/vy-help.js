(function(){'use strict';
var W=window,UIx=W.UI;if(!UIx)return;
if(W.V3&&V3.reg)V3.reg('help',{s:'V3-CORE',t:'Шура помогает: двор не даётся'});
function on(){try{return!W.V3||!V3.is||V3.is('help')!==false;}catch(e){return true;}}
function T(a,b){return VY.L(a,b);}
function H(i){try{var h=VY.S.hlp;return h&&h.i===i?h:null;}catch(e){return null;}}
function fails(i){var h=H(i);return h&&h.n>0?+h.n||0:0;}
function early(i){return i>=3&&i<10;}
function thr(i){return early(i)||i===16?1:2;}
function adsOk(){try{return typeof adOk==='function'&&!!adOk();}catch(e){return false;}}
function paid(i){var h=H(i);return!early(i)&&!!(h&&h.f)&&!(h&&h.a)&&adsOk();}
function kOf(i){var n=fails(i),t=thr(i);return n>=t+2?2:n>=t?1:0;}
function lvl(i,free){if(!on())return 0;var k=kOf(i);if(!k)return 0;if(!free&&paid(i))return 0;return k;}
function begin(g,idx,daily,o){g.shl=0;if(daily||o||W.__demo||g.soft)return;
var tg=g.v3h&&g.v3h.tight,k=lvl(idx,tg);if(!k)return;
var h=H(idx),ad=!!(h&&h.a);
if(h){if(ad)h.a=0;else if(!tg&&!early(idx))h.f=1;try{VY.save();}catch(e){}}
if(!tg)g.shl=k;var K=g.v3k,pl=0;
if(K&&K.L){if(K.kind==='arch'){K.L.C+=k;pl=1;}else if(K.kind==='pocket'){K.L.K+=k;pl=1;}else if(K.kind==='shop'){K.L.cap+=k;pl=1;}}
try{if(W.V3)V3.ev('help',ad?{i:idx+1,n:fails(idx),k:k,ad:1}:{i:idx+1,n:fails(idx),k:k});}catch(e){}
var t=tg?T('Баба Шура: «Я машины переставила — теперь попроще!»','Granny Shura: “I’ve moved the cars around — it’s easier now!”'):T('Баба Шура: «Помогу! '+(k>1?'Две аварии прощу':'Одну аварию прощу')+(pl?', и мест на '+k+' больше»':'»'),
'Granny Shura: “Let me help! '+(k>1?'Two crashes are':'One crash is')+' on me'+(pl?', plus '+k+' more space'+(k>1?'s':'')+'”':'”'));
setTimeout(function(){try{if(VY.G===g&&!g.over)VY.toast(t,3600);}catch(e){}},700);}
function shield(g){if(!g||!(g.shl>0))return false;g.shl--;return true;}
UIx.on('yard',function(o){try{if(!o||o.daily||o.mode!=='n')return;var S=VY.S,h=S.hlp,same=h&&h.i===o.idx;
var tg=VY.G&&VY.G.v3h&&VY.G.v3h.tight;
if(o.end==='lose'||(tg&&!o.ok&&tg.mv>=5)){var x={i:o.idx,n:Math.min(9,fails(o.idx)+1)};if(same&&h.f)x.f=1;if(same&&h.a)x.a=1;S.hlp=x;VY.save();}
else if(o.ok&&h&&h.i===o.idx&&(h.n||h.f||h.a)){S.hlp={i:o.idx,n:0};VY.save();}}catch(e){}});
function need(c){try{if(!on()||!c||c.daily||(c.mode&&c.mode!=='n'))return false;var g=VY.G;if(!g||g.idx!==c.idx||(g.v3h&&g.v3h.tight))return false;
var i=c.idx,h=H(i);if(early(i)||!h||!h.f||h.a||!adsOk())return false;return fails(i)+1>=thr(i);}catch(e){return false;}}
function give(i){try{var S=VY.S,h=S.hlp;if(h&&h.i===i){h.a=1;VY.save();}}catch(e){}}
function again(){var b=document.getElementById('mRe');if(b){b.click();return true;}return false;}
if(Array.isArray(W.loseSlots))loseSlots.push({id:'vyh-ad',order:25,fit:4,
render:function(c){if(!need(c))return null;
return'<button class="btn accent noenter" id="vyhAd">'+T('📺 Ещё раз со щитом Шуры — за рекламу','📺 Try again with Shura’s shield — for an ad')+'</button>';},
mount:function(el,c){var b=el&&el.querySelector('#vyhAd');if(!b)return;try{STAT.offer('shura');}catch(e){}
b.onclick=function(){try{if(typeof adHold==='function'&&adHold('shura'))return;STAT.place('shura');}catch(e){}
var g=VY.G,i=c.idx;
showRewarded(function(){give(i);if(VY.G!==g||!again())startLevel(i);},function(){},
function(){give(i);if(VY.G===g&&g.over&&again())return T('Шура поможет','Shura will help');return T('Шура поможет в следующей попытке','Shura will help on your next try');});};}});
W.VYH={begin:begin,shield:shield,lvl:lvl,fails:fails,need:need};
})();