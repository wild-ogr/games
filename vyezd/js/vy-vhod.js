(function(){'use strict';
var W=window,D=document;if(!W.VY||!W.UI||!W.V3||!V3.reg||!V3.reg('vhod',{s:'V3-CORE',t:'Вход сразу во двор до 30-го'}))return;
var touched=false,t0=Date.now();function tch(){touched=true;}
D.addEventListener('pointerdown',tch,true);D.addEventListener('touchstart',tch,true);D.addEventListener('keydown',tch,true);
function off(){D.removeEventListener('pointerdown',tch,true);D.removeEventListener('touchstart',tch,true);D.removeEventListener('keydown',tch,true);}
function ready(){try{return!!cloudReady;}catch(e){return true;}}
function go(){try{var S=VY.S,n=+S.levelsDone||0;
if(touched||W.__demo||VY.G||VY.modalOn||UI.cur!=='home'||D.hidden)return off();
if(!ready()&&Date.now()-t0<2500)return void setTimeout(go,120);
off();if(n<1||n>30||S.unlocked<2||S.unlocked>31||streakState().claimed||W.UNIQ&&UNIQ.homeFirst())return;
V3.ev('vhod',{i:S.unlocked});VY.start(S.unlocked-1);}catch(e){off();}}
if(D.readyState==='complete')go();else D.addEventListener('DOMContentLoaded',function(){t0=Date.now();setTimeout(go,60);});
})();