'use strict';
(function(){
if(!window.ZB||!window.ZB2||!window.ZB2.reg||window.PKD)return;window.PKD=1;
if(!ZB2.reg('dom2',{t:'Дом верного: «Ещё у Зины»',who:'pk'}))return;
var D=document,seen={};
function tk(){return+todayKey();}
function ev(o){try{STAT.ev('dom2',o);}catch(e){}}
function zab(){return window.Z4&&Z4.on!==false&&Z4.ZAB&&Z4.ZAB.can?Z4.ZAB:null;}
function pick(){var W=window.ZBWD,X=zab(),k=tk(),wd=new Date(Math.floor(k/1e4),Math.floor(k/100)%100-1,k%100,12).getDay();
if(W&&W.open&&window.ZMG&&ZMG.open&&!ZB2.off('zagadala')&&(!window.RSD||RSD.open('games'))&&!W.st().e)
return{k:'zag',ic:'🔠',t:'Зина загадала слово',s:'6 попыток',go:function(){W.open('zagadala','home');}};
if(X&&X.can('kontr')&&!X.kDone())return{k:'kontr',ic:'📝',t:'Контрольная дня',s:'5 коротких уроков',go:function(){X.open('kontr',{from:'dom'});}};
if(X&&X.can('port')&&(wd===2||wd===4||wd===6)&&(X.run()||+S.tip.pkPort!==k))return{k:'port',ic:'🎒',t:'Портфель четверти',s:'5 уроков и школьные вещи',go:function(){S.tip.pkPort=k;save();X.open('port',{from:'dom'});}};
return null;}
ZB.add(ZB.homeSlots,{id:'pk-dom',order:20,zone:'rs-event',render:function(){if((+S.lv||0)<99)return'';var p=ZB.safe('pk:dom',pick);if(!p)return'';
setTimeout(function(){var e=D.getElementById('pkDom');if(e&&e.offsetParent&&!seen[p.k+tk()]){seen[p.k+tk()]=1;ev({a:'show',k:p.k});}},600);
return'<button type="button" id="pkDom" style="display:flex;align-items:center;gap:8px;width:100%;min-height:52px;margin-top:8px;padding:6px 12px;border:0;border-radius:16px;background:#fbf7ec;box-shadow:0 3px 0 #e4d9c2;color:#27324a;font:inherit;text-align:left;cursor:pointer">'+
'<span style="font-size:22px;line-height:1">'+p.ic+'</span><span style="flex:1;min-width:0;font-size:16px;line-height:1.25"><b>'+p.t+'</b> — '+p.s+'</span><em style="font-style:normal;font-size:24px;color:#2563c9">›</em></button>';},
mount:function(el){var b=el&&el.querySelector('#pkDom');if(!b)return;
requestAnimationFrame(function(){var n=D.getElementById('zbNav'),m=D.querySelector('#rsEv .rse-m');if(m&&n&&b.offsetParent&&b.getBoundingClientRect().bottom>n.getBoundingClientRect().top)m.style.display='none';});
b.onclick=function(){var p=pick();if(!p)return ZB.refresh();try{SND.tap();}catch(e){}ev({a:'go',k:p.k});ZB.safe('pk:go',p.go);};}});
ZB.refresh();
})();
