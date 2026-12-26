'use strict';
(function(){
if(!window.ZB||!window.RSD||window.PKO)return;window.PKO=1;
var D=document,wait=0;
function tk(){return+todayKey();}
function ev(a,n){try{STAT.ev('okn',{a:a,n:n});}catch(e){}}
function cal(){var C=window.ZB2CAL;try{return!!(C&&C.c&&+C.c().g===tk());}catch(e){return false;}}
function due(){var R=window.Z3&&Z3.srv,n=+S.tip.okn||0;if(!R||!R.ntfSet||!R.ntfSt||R.ntfSt())return false;
return RSD.day()>=2&&n<3&&Date.now()-(+S.tip.oknT||0)>=7*864e5&&(!!(S.daily&&S.daily[tk()])||cal());}
function ask(){var m=D.getElementById('modal'),h=D.getElementById('menu');if(!due()||!h.classList.contains('on')||m.classList.contains('on')||!RSD.one('okn'))return;
var n=S.tip.okn=(+S.tip.okn||0)+1;S.tip.oknT=Date.now();save();ev('show',n);
modal('<h2>🔔 Напомнить завтра?</h2><p style="font-size:18px;line-height:1.4">Не чаще раза в день. Выключить можно в ⚙.</p><div class="btns"><button class="btn green" id="oknY">Да, напомни</button><button class="btn ghost" id="oknN">Не надо</button></div>');
D.getElementById('oknY').onclick=function(){var b=this;if(b.disabled)return;b.disabled=true;Z3.srv.ntfSet(true).then(function(y){hideModal();ev(y?'yes':'err',n);toast(y?'Хорошо, напомню!':'Не получилось включить. Можно позже — в ⚙.',3500);});};
D.getElementById('oknN').onclick=function(){hideModal();ev('no',n);};}
ZB.on('home',function(){clearTimeout(wait);wait=setTimeout(function(){ZB.safe('pk:okn',ask);},2500);});
})();
