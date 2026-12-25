'use strict';
(function(){
var Z=window.Z3,KI=window.Z3KIOSK;if(!Z||!KI||KI.go)return;
var F=KI.F,K=KI.K,tk=KI.tk,sv=KI.sv,ev=KI.ev,has=KI.has,payOn=KI.payOn,PIG=KI.PIG,PS=KI.PS,P=KI.P,psSteps=KI.psSteps,psPaid=KI.psPaid,subOn=KI.sub,subTo=KI.subTo,THS=KI.THS;
function thNew(){for(var i=0;i<THS.length;i++){var id='th_'+THS[i].id;try{if(has(id)&&!PAY.own(id))return THS[i];}catch(e){}}return null;}
function daily(){if(!subOn())return;var z=K(),d=tk();if(!d||z.hd===d)return;z.hd=d;var hb=0;
try{if(typeof hbAdd==='function'&&hbN()<HB_MAX){hbAdd(1,'sub');hb=1;}else addCoins(35,'gift');}catch(e){}sv();ev({a:'daily',hb:hb});
txt().then(function(){try{toast(Z.txt('kiosk-daily')||(hb?'Почтальонка принесла «Вечёрку» — и 💡 подсказку к ней':'Почтальонка принесла «Вечёрку» и 35 монет: подсказок у тебя и так полно'),3200);}catch(e){}});}
function wrapTiho(){var f=window.zbTiho;if(typeof f!=='function'||f.__z3s)return;var w=function(){return subOn()||f.apply(this,arguments);};w.__z3s=1;window.zbTiho=w;}
if(F.sub)wrapTiho();
function psReady(){if(!F.pass||!Z.open('kiosk'))return 0;var p=P(),s=psSteps();return Math.max(0,s-p.f)+(psPaid()?Math.max(0,s-p.g):0);}
if(F.pass&&ZB.levelHook)ZB.levelHook.push(function(o){if(!o||!o.ok||!Z.open('kiosk'))return;var p=P(),s0=psSteps();p.p+=o.first&&!o.daily?PS.pts.first:PS.pts.lvl;
if(psSteps()>s0)ev({a:'pass_step',s:psSteps(),b:psPaid()?1:0});sv();});
F.yat=Z.reg('z3s-yat',{t:'«Ять откроет слово» за ролик, когда застрял на трудном уровне',who:'KIOSK'});
function yatX(){return ZB.load('js/zb3-kiosk-data.js').then(null,function(){}).then(function(){return ZB.load('js/zb3-kiosk-yat.js');});}
function yatCore(){var C=window.Z3K;return!!(C&&C.onHard&&C.on&&C.on.hard);}
function yatReg(){var C=window.Z3K;if(!F.yat||!yatCore()||C.onHard.__z3s)return;C.onHard.__z3s=1;
C.onHard.push(function(box){try{if(!adsOk())return;}catch(e){return;}var g=typeof G!=='undefined'?G:null,k=0;
(function go(){yatX().then(function(){if(window.Z3YAT&&(typeof G==='undefined'||G===g)&&document.body.contains(box))Z3YAT.onHard(box);},
function(){if(++k<4&&typeof G!=='undefined'&&G===g&&g&&!g.won)setTimeout(go,YAT_RETRY*k);});})();});
yatPre();}
var YAT_RETRY=8000,yPre=0;
function yatPre(){if(yPre||window.Z3YAT||(+S.lv||0)<28)return;yPre=1;setTimeout(function(){yatX().then(null,function(){yPre=0;});},4000);}
function yatSt(o){if(!F.yat||!o||window.Z3YAT||yatCore()||(+S.lv||0)<25||o.l<=25&&!o.daily)return;try{if(!adsOk())return;}catch(e){return;}
yatX().then(null,function(){});}
yatReg();
if(F.yat&&ZB.startHook){ZB.startHook.push(yatSt);ZB.startHook.push(function(){if(yatCore())yatPre();});}
function pigShow(){return F.pig&&has('kopilka');}
function uzShow(){try{return has('starter')&&ZBECO.uzelokOn();}catch(e){return false;}}
function dm(ms){var d=new Date(ms);return('0'+d.getDate()).slice(-2)+'.'+('0'+(d.getMonth()+1)).slice(-2);}
var X=null;function x(){if(!X)X=ZB.load('js/zb3-art-kiosk.js').then(null,function(){}).then(txt).then(function(){return ZB.load('js/zb3-kiosk-x.js');});return X;}
function txt(){return ZB.load('js/zb3-kiosk-data.js').then(null,function(){});}
var A={thNew:thNew,daily:daily,psReady:psReady,pigShow:pigShow,uzShow:uzShow,dm:dm,yatSt:yatSt,
note:function(){var z=K();if(psReady())return'награды сезона';if(subOn())return'подписка до '+dm(subTo());if(uzShow())return'узелок новичка';
if(pigShow()&&z.pg>=PIG.min)return'в копилке '+z.pg;if(payOn())return'подписка и копилка';return window.ZB2FAIR?'ярмарка у ворот':'оформление';},
badge:function(){var z=K();if(psReady()&&z.v!==tk())return'!';if(uzShow()&&z.u!==tk())return'!';if(pigShow()&&z.pg>=PIG.cap&&z.v!==tk())return'!';return'';},
hot:function(){var z=K();return!!(uzShow()&&z.u!==tk());},
go:function(from){x().then(function(){ZB.go('z3kiosk',{from:from||'yard'});},function(){try{toast('Ларёк не открылся — проверь интернет',2400);}catch(e){}});}};
for(var k in A)KI[k]=A[k];
Z.whenReady(function(){yatReg();if(F.sub)wrapTiho();KI.payList();});
ZB.on('yard',function(){KI.payList();daily();});
setTimeout(function(){KI.payList();daily();},3000);
})();
