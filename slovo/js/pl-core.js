'use strict';
(function(){
if(typeof ZB==='undefined'||!window.ZB2||typeof PAY_ITEMS==='undefined'||!ZB2.reg('pl',{t:'Памятные вещи (личные товары)',who:'PLAT'}))return;
var P=window.PL={v:1};
var GOODS=P.GOODS=[
{id:'tetr',f:'tetr',on:true,lv:20},
{id:'gl_sunduk',fl:'glava',f:'glava',on:true,lv:40},
{id:'skam',f:'skam',on:true,lv:60},
{id:'kniga',f:'kniga',on:true,lv:100},
{id:'kot',f:'kot',on:true,lv:80},
{id:'gl_me',fl:'me',f:'glava',on:true,lv:120},
{id:'dar',f:'dar',on:true,lv:150}];
var BY={};GOODS.forEach(function(g){var I=PAY_ITEMS[g.id];g.vk=I.vk;g.ic=I.ic;g.name=I.name;g.desc=I.desc;BY[g.id]=g;g.flag=ZB2.reg('pl-'+(g.fl||g.id),{t:g.name,who:'PLAT',on:g.on});});
P.good=function(id){return BY[id];};
var DAY=864e5,D0=Date.UTC(2026,11,1),NM=14;
function now(){try{return nowMs();}catch(e){return Date.now();}}
P.day=function(ms){return Math.max(0,Math.floor(((ms||now())+108e5-D0)/DAY));};
P.date=function(d){var x=new Date(D0+d*DAY),M=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];return x.getUTCDate()+' '+M[x.getUTCMonth()]+' '+x.getUTCFullYear();};
P.esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});};
P.clean=function(s){s=String(s==null?'':s).replace(/[^A-Za-zА-Яа-яЁё .\-]/g,'').replace(/\s+/g,' ').replace(/^[ .\-]+/,'').slice(0,NM);return s?s.charAt(0).toUpperCase()+s.slice(1):'';};
P.NM=NM;
function int(x,max){x=Math.floor(+x);return isFinite(x)&&x>0?Math.min(x,max==null?4e9:max):0;}
function rec(s,n,max){s=typeof s==='string'?s.replace(/[^0-9a-z]/g,''):'';s=s.slice(0,s.length-s.length%n);return s.length>max*n?s.slice(-max*n):s;}
function uni(a,b,n,max){var o={},L=[];(a+'|'+b).split('|').forEach(function(s){for(var i=0;i+n<=s.length;i+=n){var x=s.substr(i,n),k=x.slice(0,2);if(o[k]==null){o[k]=L.length;L.push(x);}else if(x<L[o[k]])L[o[k]]=x;}});L.sort();return L.slice(-max).join('');}
function obj(x){return x&&typeof x==='object'&&!Array.isArray(x)?x:{};}
function fix(m){m.t=int(m.t);m.n=P.clean(m.n).trim();m.c=int(m.c,3);m.k=int(m.k,2);m.b=int(m.b,8);m.o=int(m.o,7);m.w=int(m.w,29);m.z=rec(m.z,5,40);m.h=rec(m.h,5,53);
m.m=typeof m.m==='string'&&/^[0-9a-b]{3}$/.test(m.m)?m.m:'';var g=obj(m.g),f=obj(m.f),s=obj(m.s),d=obj(m.d),q={};['s','m'].forEach(function(k){if(int(g[k]))q[k]=int(g[k],1023);});m.g=q;
q={};GOODS.forEach(function(x){if(int(f[x.id]))q[x.id]=int(f[x.id],99999);});m.f=q;m.s=BY[s.i]?{i:s.i,d:int(s.d,99999),n:int(s.n,99)}:{};
q={};if(typeof d.o==='string')q.o=d.o.replace(/[^0-9A-Za-z._\-]/g,'').slice(0,3);if(int(d.p))q.p=int(d.p,99);if(int(d.r))q.r=int(d.r,99);if(int(d.n))q.n=int(d.n,99);m.d=q;
Object.keys(m).forEach(function(k){if('tnckbowzgmhdfs'.indexOf(k)<0||k.length!==1)delete m[k];});}
ZB2.field('z4f',{def:{},fix:function(m){if(Object.keys(m).length)fix(m);},
merge:function(m,c,newer){c=JSON.parse(JSON.stringify(c));fix(m);fix(c);
if(c.t>m.t||c.t===m.t&&newer&&c.t)['t','n','c','k','b','o','w','m'].forEach(function(k){m[k]=c[k];});
m.z=uni(m.z,c.z,5,40);m.h=uni(m.h,c.h,5,53);['s','m'].forEach(function(k){var v=(m.g[k]|0)|(c.g[k]|0);if(v)m.g[k]=v;});
GOODS.forEach(function(x){var v=Math.max(m.f[x.id]|0,c.f[x.id]|0);if(v)m.f[x.id]=v;});if((c.s.d|0)>(m.s.d|0))m.s=c.s;
['p','r','n'].forEach(function(k){var v=Math.max(m.d[k]|0,c.d[k]|0);if(v)m.d[k]=v;});if(!m.d.o&&c.d.o&&(c.d.n|0)>=(m.d.n|0))m.d.o=c.d.o;}});
function F(){if(!S.z4f)S.z4f={};if(!S.z4f.g||!S.z4f.f||!S.z4f.d)fix(S.z4f);return S.z4f;}
P.F=F;P.b36=function(v,n){v=(v|0).toString(36);while(v.length<n)v='0'+v;return v.slice(-n);};
P.set=function(o){var f=F();for(var k in o)f[k]=o[k];f.t=Math.max(f.t+1,Math.floor(now()/1000));fix(f);P.save();};
P.save=function(){try{save();cloudSoon();}catch(e){}};
P.name=function(){return F().n;};
var GD=null;
function vkp(){return PLAT==='vk';}
P.goods=function(g){GD=g;};
P.ask=function(){if(!vkp()||!VK_REAL){if(PAY.test)GD=all();return Promise.resolve();}
var L=null;try{L=JSON.parse(localStorage.getItem('pl-goods')||'null');}catch(e){}
if(L&&L.g&&typeof L.g==='object'&&Date.now()-L.t<(Object.keys(L.g).length?DAY:216e5)&&Date.now()>=L.t){GD=L.g;return Promise.resolve();}
if(typeof fetch!=='function')return Promise.resolve();
return fetch(P.url+'?op=goods',{method:'POST',body:JSON.stringify({app:(/[?&]vk_app_id=(\d+)/.exec(location.search)||[])[1]||'',ok:okp()?1:0})}).then(function(r){return r.json();}).then(function(r){
GD=r&&r.ok&&r.g&&typeof r.g==='object'?r.g:{};try{localStorage.setItem('pl-goods',JSON.stringify({t:Date.now(),g:GD}));}catch(e){}},function(){});};
P.url=typeof EV_URL!=='undefined'?String(EV_URL).split('?')[0]:'';
function all(){var o={};GOODS.forEach(function(g){o[g.id]=okp()?okPrice(g.vk):g.vk;});return o;}
function okp(){return typeof OK!=='undefined'&&!!OK;}
P.own=function(id){return PAY.own(id);};
P.sale=function(id){var g=BY[id];if(!g||!g.flag||P.own(id)||typeof PAY==='undefined'||!PAY.on||!PAY.item(id))return false;
if(id==='dar'&&(okp()||!vkp()&&!PAY.test))return false;
if(!vkp())return true;return!!GD&&+GD[id]===(okp()?okPrice(g.vk):g.vk);};
P.price=function(id){var x=PAY.item(id);return x?PAY.price(x):'';};
P.any=function(){return GOODS.some(function(g){return P.sale(g.id)||P.own(g.id);})||!!(F().d.p||F().d.o||F().d.r);};
P.show=function(id,w){try{STAT.ev('buy',{i:id,r:'show',v:BY[id].vk,w:w});}catch(e){}};
P.GAP=7;P.REST=30;
P.offer=function(){var f=F(),d=P.day(),lv=+S.lv||0,cur=f.s.i;
if(cur&&(!P.sale(cur)||f.s.n>=3&&f.s.d<d)){if(!P.own(cur)&&f.s.n>=3&&!(f.f[cur]>=f.s.d))f.f[cur]=f.s.d;cur='';}
if(f.s.d&&d-f.s.d<P.GAP)return'';
function ok(g){return lv>=g.lv&&P.sale(g.id)&&!(f.f[g.id]&&d-f.f[g.id]<P.REST)&&!(P.busy&&P.busy(g.id));}
if(cur&&ok(BY[cur]))return cur;
var L=GOODS.filter(ok);L.sort(function(a,b){return(f.f[a.id]|0)-(f.f[b.id]|0);});return L.length?L[0].id:'';};
P.offered=function(id,w){var f=F();f.s={i:id,d:P.day(),n:f.s.i===id?f.s.n+1:1};P.save();P.show(id,w);};
P.no=function(id){F().f[id]=P.day();P.save();try{STAT.ev('pl',{a:'no',i:id});}catch(e){}};
P.X={};
P.ui=function(){return ZB.load('js/pl-ui.js');};
P.need=function(id){return P.ui().then(function(){return id==='dar'?ZB.load('js/pl-glava.js'):0;}).then(function(){return ZB.load('js/pl-'+BY[id].f+'.js');});};
function sorry(){try{toast('Не открылось — проверь интернет',2400);}catch(e){}}
P.open=function(id,w,back){(id?P.need(id):P.ui()).then(function(){P.page(id,w,back);},sorry);};
var OF={};
ZB.add(ZB.chapSlots,{id:'pl',order:80,render:function(c){var r=c.r||{};if(r.plId==null)r.plId=P.offer();var id=r.plId;if(!id||r.plNo||P.own(id))return'';OF=c;
var g=BY[id];return'<div class="pl-of" id="plOf"><i>'+g.ic+'</i><span><b>'+P.esc(g.name)+'</b><small>'+(id==='gl_sunduk'?'Первые 3 урока бесплатно':P.price(id)+' · навсегда')+'</small></span>'+
'<button type="button" class="pl-ob" id="plOfGo">Посмотреть</button><button type="button" class="pl-on" id="plOfNo">Не сейчас</button></div>';},
mount:function(el,c){var id=c.r.plId,a=document.getElementById('plOfGo'),n=document.getElementById('plOfNo');if(!a)return;
setTimeout(function(){var m=document.getElementById('mcard'),z=m&&m.querySelector('.chfin .zz');if(z&&m.scrollHeight>m.clientHeight+1)z.style.width=z.style.height='56px';},0);
if(!c.r.plS){c.r.plS=1;P.offered(id,'chap');}
a.onclick=function(){try{SND.tap();}catch(e){}P.open(id,'chap',function(){var o=document.getElementById('plOf');if(o&&P.own(id))o.remove();});};
n.onclick=function(){try{SND.tap();}catch(e){}c.r.plNo=1;P.no(id);var o=document.getElementById('plOf');if(o)o.remove();};}});
var st=document.createElement('style');st.textContent='.pl-of{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;margin:6px 0;padding:8px 12px;border-radius:16px;background:#fff6dd;border:2px solid #ecd9a4;text-align:left;color:#3a2a22}'+
'.pl-of i{font-style:normal;font-size:30px;line-height:1}.pl-of span{flex:1 0 calc(100% - 50px);min-width:0}.pl-of b{display:block;font-size:17px;line-height:1.2}.pl-of small{font-size:15px;line-height:1.25;color:#5d4a3c}'+
'.pl-of button{flex:1;min-height:46px;border:0;border-radius:14px;font:inherit;font-size:16px;font-weight:700;cursor:pointer}.pl-ob{background:#2563c9;color:#fff}.pl-on{background:#fff;color:#3a2a22;box-shadow:inset 0 0 0 2px #dccfae}'+
'.pl-nm{display:block;font:700 19px/1 var(--z3-font-hand,cursive);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}';document.head.appendChild(st);
function keep(id){if(!vkp()||!window.vkBridge||typeof vkSend!=='function'||!BY[id]||id==='dar')return;try{vkSend('VKWebAppStorageSet',{key:'own_'+id,value:'1'},8000).catch(function(){});}catch(e){}}
function wrap(){var f=window.payAfter;if(typeof f!=='function'||f.__pl)return;var w=function(id){var r=f.apply(this,arguments);
ZB.safe('pl:after',function(){if(id&&BY[id]){keep(id);P.need(id).then(function(){if(P.X[id]&&P.X[id].bought)P.X[id].bought();if(P.re)P.re(id,1);},function(){});}else mine();});return r;};w.__pl=1;window.payAfter=w;}
function mine(){if(F().d.r)P.need('dar');GOODS.forEach(function(g){if(P.own(g.id)||g.id==='gl_sunduk'&&g.flag&&F().g.s)P.need(g.id).then(null,function(){});});}
P.gift=null;(function(){var h='',m;try{h=location.hash||'';var q=/[?&]hash=([^&]*)/.exec(location.search);if(q)h+='&'+decodeURIComponent(q[1]);m=/(?:^|[#&?])dar=(\d{1,15})\.(\d{1,20})\.([0-7])\.(\d)\.([0-9a-f]{20})(?![0-9a-z])/.exec(h);
if(m){m=m.slice(1).join('.');localStorage.setItem('pl-dar',m);}else m=localStorage.getItem('pl-dar');if(m){m=m.split('.');P.gift={u:m[0],o:m[1],p:+m[2],g:+m[3],m:m[4]};}}catch(e){}})();
P.giftOff=function(){P.gift=null;try{localStorage.removeItem('pl-dar');}catch(e){}};
function gift(){if(!P.gift||P.gs||!vkp()||okp()||!BY.dar.flag||!(S.lv>0))return;P.gs=1;var n=0;(function go(){var m=document.getElementById('modal');if(typeof G!=='undefined'&&G&&!G.won){P.gs=0;return;}
if(m&&m.classList.contains('on')&&n++<120){setTimeout(go,1000);return;}ZB.load('js/pl-ui.js').then(function(){return ZB.load('js/pl-glava.js');}).then(function(){return ZB.load('js/pl-dar.js');}).then(function(){if(P.gift)P.page('dar!','link');},function(){P.gs=0;});})();}
ZB.on('home',function(){setTimeout(gift,900);});
function boot(){wrap();mine();setTimeout(gift,1500);P.ask().then(function(){ZB.emit('pl');});}
ZB.on('ready',function(){boot();});
function kio(){var o=ZB._scr.z3kiosk;if(!o||!o.render||o.__pl)return;var r=o.render;o.__pl=1;o.render=function(){var x=r.apply(this,arguments);if(P.any())P.ui().then(function(){P.row();},function(){});return x;};}
var g0=ZB.go;ZB.go=function(){ZB.safe('pl:kio',kio);return g0.apply(this,arguments);};
})();
