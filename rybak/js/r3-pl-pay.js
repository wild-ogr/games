var PLP=(function(){'use strict';var W=window;function isO(v){return!!v&&typeof v==='object'&&!Array.isArray(v);}
function num(v,d){v=+v;return isFinite(v)?v:(d||0);}
function int(v,a,b){v=Math.floor(num(v));return v<a?a:v>b?b:v;}
var HR=typeof R3==='object'&&!!R3,ON3=HR&&R3.on;function reg(id,t){try{return HR?R3.reg('pl.'+id,{s:'ПЛАТНОЕ',t:t}):false;}catch(e){return false;}}
var ON={vecher:reg('vecher','Вечер с Петровичем: истории под чай'),lodka:reg('lodka','Моя лодка: имя и расцветка'),shenok:reg('shenok','Щенок на мостках'),ostrov:reg('ostrov','Ночёвка на острове')};function ru(){try{return LANG!=='en';}catch(e){return true;}}
function on(id){return!!(ON3&&ON[id]&&ru());}
function mac(){return/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);}
var ALL=mac()&&/[?&]on=[^&#]*pl\.kassa/.test(location.search);var GD=null;function okS(){try{return!!OK;}catch(e){return false;}}
function gk(){return'rybak-pl-goods'+(okS()?'-ok':'');}
function kassa(id){if(ALL)return true;var c=okS()?okPrice(PRICE[id]):PRICE[id];return isO(GD)&&num(GD[id])===c;}
function otkr(){if(ALL)return true;var k;try{for(k in IT)if(PAY.v?kassa(k):PAY.p&&PAY.item(k)||real()&&kassa(k))return true;}catch(e){}return false;}
function op(){var f=P().f;if(f.op)return true;if(!on('vecher')||!otkr())return false;f.op=1;return true;}
function real(){try{return PLAT==='vk'&&VK_REAL&&!ALL&&(!mac()||/[?&]on=[^&#]*pl\.ask/.test(location.search));}catch(e){return false;}}
function recall(){if(!real())return false;try{var L=JSON.parse(localStorage.getItem(gk())||'null'),d=Date.now();if(!isO(L)||!isO(L.g)||d<L.t||d-L.t>=(Object.keys(L.g).length?864e5:216e5))return false;GD=L.g;return true;}catch(e){return false;}}
function apply(){for(var k in IT){IT[k].vk=on(k)&&kassa(k)?PRICE[k]:0;if(PAY.v&&PAY.on&&IT[k].vk&&!PAY.item(k))PAY.list.push({id:k});}}
function any(){for(var k in IT)if(on(k)&&!PAY.own(k))return true;return false;}
function ask(){if(GD||!real()||!PAY.on||num(S.sessions)<2||!any()||typeof fetch!=='function'||typeof noOkPay==='function'&&noOkPay())return;try{fetch(String(EV_URL).split('?')[0]+'?op=goods',{method:'POST',body:JSON.stringify({app:(/[?&]vk_app_id=(\d+)/.exec(location.search)||[])[1]||'',ok:okS()?1:0})}).then(function(r){return r.json();}).then(function(r){GD=r&&r.ok&&isO(r.g)?r.g:{};try{localStorage.setItem(gk(),JSON.stringify({t:Date.now(),g:GD}));}catch(e){}apply();}).catch(function(){});}catch(e){warn('ask',e);}}
function dk(){try{return R3.dk();}catch(e){return Math.floor(Date.now()/864e5);}}
function ev(m,a,k){try{var o={m:m,a:a};if(k!=null&&k!=='')o.k=k;STAT.ev('mod',o);}catch(e){}}
function warn(w,e){try{console.warn('pl '+w,e);}catch(x){}}
function def(){return{k:{},v:{},f:{l:0,n:{},z:{}},b:{},p:{},o:{}};}
function fix(o){var k,i,d=def();for(k in d)if(!isO(o[k]))o[k]=d[k];if(!isO(o.f.n))o.f.n={};if(!isO(o.f.z))o.f.z={};o.f.l=int(o.f.l,0,99999);if(o.f.op)o.f.op=1;var ks=Object.keys(o.k);for(i=0;i<ks.length;i++)if(!/^[a-z0-9~]{1,16}$/i.test(ks[i])||!o.k[ks[i]])delete o.k[ks[i]];ks=Object.keys(o.k).sort();while(ks.length>12)delete o.k[ks.pop()];for(k in o.v)if(!/^\d$/.test(k)||typeof o.v[k]!=='string'||o.v[k].length>60||o.v[k].split('|').length!==5)delete o.v[k];var b=o.b;if(b.t){b.n=boatName(b.n);b.h=int(b.h,0,9);b.g=int(b.g,0,9);b.t=int(b.t,0,9e9);}
var p=o.p;if(p.t){p.k=int(p.k,0,2);p.n=int(p.n,0,30);p.t=int(p.t,0,9e9);p.d=int(p.d,0,99999);}if(p.gd!=null)p.gd=int(p.gd,0,99999);if(o.o.r!=null)o.o.r=int(o.o.r,0,5);}
function nt(a,b){return num(b.t)>num(a.t)?b:a;}
function merge(a,b){fix(a);fix(b);var k,x,y;for(k in b.k)a.k[k]=1;for(k in b.v)if(!a.v[k])a.v[k]=b.v[k];a.f.l=Math.max(a.f.l,b.f.l);if(b.f.op)a.f.op=1;for(k in b.f.n)a.f.n[k]=Math.max(num(a.f.n[k]),num(b.f.n[k]));for(k in b.f.z)a.f.z[k]=Math.max(num(a.f.z[k]),num(b.f.z[k]));a.b=nt(a.b,b.b);x=a.p;y=b.p;var g=x.g||y.g,d=x.d&&y.d?Math.min(x.d,y.d):x.d||y.d;a.p=nt(x,y);var gd=Math.max(num(x.gd),num(y.gd));if(g)a.p.g=1;if(d)a.p.d=d;if(gd)a.p.gd=gd;x=a.o;y=b.o;a.o={};for(k in x)a.o[k]=x[k];for(k in y)if(a.o[k]==null||num(y[k])>num(a.o[k]))a.o[k]=y[k];}
if(HR)R3.field('pl',{id:'',def:def,fix:fix,merge:merge});function P(){if(!isO(S.r3pl))S.r3pl=def();if(!isO(S.r3pl.k)||!isO(S.r3pl.f))fix(S.r3pl);return S.r3pl;}
function sv(){try{save();}catch(e){}}
function boatName(s){s=String(s==null?'':s).replace(/[^0-9A-Za-zА-Яа-яЁё .\-!]/g,'').replace(/\s+/g,' ').replace(/^ /,'').slice(0,14);return s.replace(/ $/,'');}
var IT={lodka:{vk:11,ic:'🚣',name:'Моя лодка',desc:'Своё имя на борту, расцветка и флажок. Менять можно когда угодно. Навсегда. На клёв не влияет',done:'🚣 Лодка твоя — давай наряжать!'},shenok:{vk:14,ic:'🐶',name:'Щенок на мостках',desc:'Выбери щенка и кличку. Встречает, радуется улову, дружит с Васькой, за месяц подрастёт. Навсегда',done:'🐶 Щенок остаётся жить на мостках!'},ostrov:{vk:21,ic:'🏝',name:'Ночёвка на острове',desc:'История на пять вечеров: остров, костёр, туман, загадка и памятная вещь. Навсегда',done:'🏝 Лодка у острова — вечера ждут!'}};var PRICE={tea:4,lodka:11,shenok:14,ostrov:21};var PAID=2,tmp='',tmpO=null,tok='',TN=0;function key(o){if(!op())return;try{var k=tok?short(tok):'~'+Date.now().toString(36)+(TN++).toString(36);if(!o[k])o[k]=1;if(!tok){tmp=k;tmpO=o;}}catch(e){warn('key',e);}}
function short(s){s=String(s);if(/^\d{1,18}$/.test(s)&&s.length<16)return(+s).toString(36);var h=5381,i,g=7;for(i=0;i<s.length;i++){h=(h*33^s.charCodeAt(i))>>>0;g=(g*31+s.charCodeAt(i))>>>0;}return h.toString(36)+g.toString(36);}
function tickets(){return Object.keys(P().k).length;}
function wire(){var k0;try{for(k0 in IT){IT[k0].perm=1;IT[k0].en=IT[k0].name;IT[k0].de=IT[k0].desc;PAY_ITEMS[k0]=IT[k0];}recall();apply();var iv=PAY.initVK;PAY.initVK=function(){return Promise.resolve(iv.apply(PAY,arguments)).then(function(r){ask();return r;});};var T0=PAY_ITEMS.tea,g0=T0.give;T0.give=function(){var r=g0.apply(this,arguments);key(P().k);return r;};if(typeof payMark==='function'){var pm=payMark;payMark=function(v){try{if(tmp){if(!/^x:/.test(v)&&tmpO&&tmpO[tmp]){delete tmpO[tmp];if(!tmpO[short(v)])tmpO[short(v)]=1;}tmp='';}}catch(e){warn('mark',e);}return pm.apply(this,arguments);};}
if(PAY.credit){var cr=PAY.credit;PAY.credit=function(x){tok=x&&x.productID==='tea'?String(x.purchaseToken||''):'';var r;try{r=cr.apply(PAY,arguments);}finally{tok='';tmp='';}return r;};}}catch(e){warn('wire',e);}}
return{wire:wire,kassa:kassa,otkr:otkr,op:op,ON:ON,on:on,ON3:ON3,P:P,sv:sv,def:def,fix:fix,merge:merge,tickets:tickets,short:short,PRICE:PRICE,PAID:PAID,boatName:boatName,dk:dk,ev:ev,warn:warn,num:num,int:int,isO:isO,ru:ru};})();