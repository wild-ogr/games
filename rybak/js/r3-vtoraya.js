(function(){'use strict';var W=window,on=true;try{if(typeof R2==='object'&&R2.reg){R2.reg('r2sec',{s:'VTOR',t:'2-я рыбалка: 4 заброса, без хлама, последняя рыба — новая от 500 г'});on=!R2.off('r2sec');}}catch(e){}
var WAIT=4,BIG=.5,MAXW=1.5,THIRD=.4;function plain(g){return!!g&&!g.tourn&&!g.cup&&!g.guest&&!g.lg&&!g.lfzOn&&!W.__demo;}
function second(){return on&&plain(G)&&!G.over&&(+S.sessions||0)===1;}
function third(){return on&&plain(G)&&!!G.uiFirst&&G.used===3;}
function last(){return G.used>=G.max+(G.extra||0);}
function clone(p,w){var r={};for(var k in p)r[k]=p[k];r.w=w;return r;}
if(typeof pickFish==='function'){var pf=pickFish;pickFish=function(pi,bait,tod,wx,df,R,o){var a=arguments,r=pf.apply(this,a),i;try{if(!r||!G||G.phase!=='wait'||R!==G.R||r.lad||r.mem||r.szn)return r;if(G.r3day&&G.used===1&&!(r.f&&r.f.leg)){for(i=0;i<5&&(!r||r.junk||r.w<.6);i++)r=pf.apply(this,a);if(!r||r.junk||r.w<.6)r={f:FISH.okun,w:.62};return r;}
if(second()){for(i=0;i<8&&r&&r.junk;i++)r=pf.apply(this,a);if(!r||r.junk)r={f:FISH.karas,w:.3};if(last()&&!(r.f&&r.f.leg)){var ok=function(x){return x&&x.f&&!x.f.leg&&!S.alb[x.f.id]&&x.f.w[1]>=BIG;};for(i=0;i<5&&!ok(r);i++)r=pf.apply(this,a);r=ok(r)?clone(r,Math.max(BIG,Math.min(MAXW,r.w))):{f:FISH.okun,w:BIG};}}
else if(third()&&(r.junk||r.f&&!r.f.leg&&r.w<THIRD)){for(i=0;i<5&&(!r||r.junk||r.w<THIRD);i++)r=pf.apply(this,a);if(!r||r.junk||r.w<THIRD)r={f:FISH.karas,w:.45};}}catch(e){try{console.warn('r3vt',e);}catch(x){}}return r;};}
if(typeof update==='function'){var up=update;update=function(){var g=G,p=g&&g.phase,r=up.apply(this,arguments);try{if(g&&g===G&&p==='wait'&&g.phase==='nibble'&&g.r3day&&g.used===1&&g.nib>1)g.nib=1;if(g&&g===G&&p==='fly'&&g.phase==='wait'&&(second()||g.r3day&&g.used===1)){g.quiet=false;g.tw=Math.min(g.tw,g.r3day&&g.used===1?1.5:WAIT);}}catch(e){}return r;};}
var onD=true;try{if(typeof R2==='object'&&R2.reg){R2.reg('r2day',{s:'VTOR',t:'2–3-й день начинается на воде'});onD=!R2.off('r2day');}}catch(e){}
function linked(){try{var h=String(location.hash||''),m=/[?&]hash=([^&]*)/.exec(location.search);h+='&'+(m?decodeURIComponent(m[1]):'');return/(^|[#&?])(ntf|ch|ref|r3dm|r3mem|story|sec|go)\b/.test(h);}catch(e){return false;}}
function day(m){if(!onD||linked()||W.__demo||typeof modalOn!=='undefined'&&modalOn||G)return false;var riv=false;try{riv=!!(W.R3ZV&&R3ZV.rivDue());}catch(e){}
var pi=riv?0:typeof S.awayP==='number'&&S.open[S.awayP]&&S.awayP!==7?S.awayP:topPlace();startFish(pi);var g=G;if(!g)return false;g.r3day=1;try{STAT.ev('r3',{a:'vt',k:'day',n:+S.sessions||0,s:m.sum||0,r:riv?1:0});}catch(e){}
var t=m.dk?'Донка: '+m.dk+'. ':'';t=riv?m.say:'Пришёл! '+t+(m.sum?'Гостинец в ведре: +'+coinsTxt(m.sum)+(m.first?' и наживка.':'.'):'Вода ждёт.');function tell(){if(G!==g||g.over||g.phase==='fight'||g.phase==='reel')return;try{var e=document.getElementById('say');if(e&&e.classList.contains('on')&&e.textContent.indexOf(t.slice(0,8))>=0)return;say('petr',t,6000);}catch(e){}}
setTimeout(tell,500);setTimeout(tell,1900);setTimeout(function au(){try{if(G!==g||g.over||g.used>0)return;if(modalOn||g.phase!=='aim'||document.hidden){setTimeout(au,700);return;}
doCast(GEO.W*.5,GEO.yOf(TACKLE.rod.dist[curTk().rod]*.6));}catch(e){}},2200);return true;}
W.R3VT={on:on,day:day,legs:function(){return second()||onD&&G&&G.r3day&&plain(G)?[2,2]:null;}};})();