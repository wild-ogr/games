(function(){'use strict';
var W=window,UIx=W.UI;if(!UIx)return;
if(W.V3&&V3.reg)V3.reg('help',{s:'V3-CORE',t:'Шура помогает: двор не даётся'});
function on(){try{return!W.V3||!V3.is||V3.is('help')!==false;}catch(e){return true;}}
function T(a,b){return VY.L(a,b);}
function fails(i){try{var h=VY.S.hlp;return h&&h.i===i&&h.n>0?+h.n||0:0;}catch(e){return 0;}}
function lvl(i){if(!on())return 0;var n=fails(i);return n>=4?2:n>=2?1:0;}
function begin(g,idx,daily,o){g.shl=0;if(daily||o||W.__demo||g.soft)return;var k=lvl(idx);if(!k)return;
var tg=g.v3h&&g.v3h.tight;if(!tg)g.shl=k;var K=g.v3k,pl=0;
if(K&&K.L){if(K.kind==='arch'){K.L.C+=k;pl=1;}else if(K.kind==='pocket'){K.L.K+=k;pl=1;}else if(K.kind==='shop'){K.L.cap+=k;pl=1;}}
try{if(W.V3)V3.ev('help',{i:idx+1,n:fails(idx),k:k});}catch(e){}
var t=tg?T('Баба Шура: «Я машины переставила — теперь попроще!»','Granny Shura: “I’ve moved the cars around — it’s easier now!”'):T('Баба Шура: «Помогу! '+(k>1?'Две аварии прощу':'Одну аварию прощу')+(pl?', и мест на '+k+' больше»':'»'),
'Granny Shura: “Let me help! '+(k>1?'Two crashes are':'One crash is')+' on me'+(pl?', plus '+k+' more space'+(k>1?'s':'')+'”':'”'));
setTimeout(function(){try{if(VY.G===g&&!g.over)VY.toast(t,3600);}catch(e){}},700);}
function shield(g){if(!g||!(g.shl>0))return false;g.shl--;return true;}
UIx.on('yard',function(o){try{if(!o||o.daily||o.mode!=='n')return;var S=VY.S,h=S.hlp;
var tg=VY.G&&VY.G.v3h&&VY.G.v3h.tight;
if(o.end==='lose'||(tg&&!o.ok&&tg.mv>=5)){S.hlp={i:o.idx,n:Math.min(9,fails(o.idx)+1)};VY.save();}
else if(o.ok&&h&&h.n&&h.i===o.idx){S.hlp={i:o.idx,n:0};VY.save();}}catch(e){}});
W.VYH={begin:begin,shield:shield,lvl:lvl,fails:fails};
})();