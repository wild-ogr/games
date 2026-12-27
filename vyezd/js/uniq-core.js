(function(){'use strict';
var W=window,D=document;if(!W.V3||!V3.reg||!W.UI)return;
if(!V3.reg('uq',{s:'UNIQ',t:'платные новинки'}))return;
var IDS=['nasha','prazd','sosed','detstvo','podarok'],R={},gate={},APP='54791564',PAYURL='https://functions.yandexcloud.net/d4e7egf62asn7suf30m0?op=goods',LS='vyezd-uqg';
function ok(f,d){try{return f();}catch(e){return d;}}
function L(a,b){return ok(function(){return LANG==='en';},false)?b:a;}
function isO(v){return!!v&&typeof v==='object'&&!Array.isArray(v);}
function int(v,a,b){v=Math.floor(+v);return isFinite(v)&&v>=a&&v<=b?v:a;}
function day(){return ok(function(){return MY.dayNo();},Math.floor(Date.now()/864e5));}
function min(){return Math.floor(ok(function(){return nowMs();},Date.now())/6e4);}
function clean(s,n,up){s=String(s==null?'':s).replace(/[^0-9A-Za-zА-Яа-яЁё !?.,\-]/g,'').replace(/\s+/g,' ').replace(/^\s/,'').slice(0,n);return up?s.toUpperCase():s;}
function trim(s){return String(s).replace(/\s+$/,'');}
var TID=/^[0-9A-Za-z]{1,24}$/,COD=/^[0-9A-Z]{6}$/;
function fix(v){if(!isO(v))return undefined;var r={},a,k;
if(Array.isArray(a=v.c)&&a.length>4)r.c=[int(a[0],0,1e9),int(a[1],0,3),int(a[2],0,7),trim(clean(a[3],8,1)),trim(clean(a[4],12))];
if(Array.isArray(a=v.p)&&a.length>2)r.p=[int(a[0],0,1e9),/^(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])$/.test(a[1])?a[1]:'',int(a[2],0,5),(Array.isArray(a[3])?a[3]:[]).filter(function(x){return typeof x==='number'&&x>2025&&x<2100;}).slice(-5)];
if(Array.isArray(a=v.n)&&a.length>4)r.n=[int(a[0],0,1e9),int(a[1],0,5),int(a[2],0,7),trim(clean(a[3],10)),int(a[4],0,7)];
if(typeof v.d==='string'&&/^[0-3]{1,20}$/.test(v.d))r.d=v.d;
if(isO(a=v.g)){r.g={h:(Array.isArray(a.h)?a.h:[]).filter(function(x){return typeof x==='string'&&TID.test(x);}).slice(-10),
u:(Array.isArray(a.u)?a.u:[]).filter(function(x){return Array.isArray(x)&&TID.test(x[0])&&COD.test(x[1]);}).map(function(x){return[x[0],x[1]];}).slice(-20),
r:(Array.isArray(a.r)?a.r:[]).filter(function(x){return COD.test(x);}).slice(-10)};
r.g.h=r.g.h.filter(function(x){return!r.g.u.some(function(y){return y[0]===x;});});}
if(isO(v.o)){r.o={};for(k in v.o)if(IDS.indexOf(k)>=0&&Array.isArray(v.o[k]))r.o[k]=[int(v.o[k][0],0,99),int(v.o[k][1],0,1e6)];}
if(v.od>0)r.od=int(v.od,0,1e6);return r;}
function uni(a,b){a=a||[];(b||[]).forEach(function(x){if(a.indexOf(x)<0)a.push(x);});return a;}
function merge(a,b){a=fix(a);b=fix(b);if(!a)return b;if(!b)return a;
['c','p','n'].forEach(function(k){var x=a[k],y=b[k];if(!y)return;if(!x||y[0]>x[0])a[k]=y;if(k==='p'&&x)a.p[3]=uni(x[3].slice(),y[3]).sort().slice(-5);});
if(a.d||b.d){var s='',x=a.d||'',y=b.d||'';for(var i=0;i<Math.max(x.length,y.length);i++)s+=Math.max(+x[i]||0,+y[i]||0);a.d=s;}
if(b.g){if(!a.g)a.g=b.g;else{var u=a.g.u.slice();b.g.u.forEach(function(q){if(!u.some(function(w){return w[0]===q[0];}))u.push(q);});a.g={h:uni(a.g.h,b.g.h),u:u,r:uni(a.g.r,b.g.r)};}}
if(b.o){a.o=a.o||{};for(var k in b.o){var p=a.o[k]||[0,0],q=b.o[k];a.o[k]=[Math.max(p[0],q[0]),Math.max(p[1],q[1])];}}
if(b.od>(a.od||0))a.od=b.od;return fix(a);}
V3.field('v3uq',{s:'UNIQ',def:null,fix:fix,merge:merge});
function U(){if(!isO(S.v3uq))S.v3uq={};return S.v3uq;}
function sv(){ok(function(){save();});}
function part(id){return ok(function(){return!V3.off('uq.'+id);},false);}
function own(id){return ok(function(){return PAY.own(id);},false);}
function can(id){return!!R[id]&&part(id)&&(!R[id].ru||L(1,0))&&ok(function(){return PAY.on&&!!PAY.item(id)&&!(PAY_ITEMS[id].perm&&PAY.own(id));},false);}
function price(id){return ok(function(){return PAY.price(PAY.item(id));},'');}
function reg(id,o){if(R[id])return;R[id]=o;var it=o.item,v=o.votes;Object.defineProperty(it,'vk',{enumerable:true,get:function(){return gate[id]?v:0;}});PAY_ITEMS[id]=it;PAY_TEST[id]=v*7;}
function match(g){return IDS.filter(function(id){return R[id]&&isO(g)&&+g[id]===(OK?ok(function(){return okPrice(R[id].votes);},-1):R[id].votes);});}
function open(list){var add=0;list.forEach(function(id){if(IDS.indexOf(id)<0||gate[id]||!part(id))return;gate[id]=1;if(R[id]&&PAY.v&&PAY.on&&!PAY.item(id)){PAY.list.push({id:id});add=1;}});
if(add)ok(function(){UI.emit('uniq');if(UI.cur==='lavka'&&!VY.modalOn)UI.lavka.render();if(ok(function(){return MY.isOpen();},false)&&!VY.modalOn)MY.render();});}
function ask(){if(!(PAY.v&&PAY.on)||ask.b)return;if(PAY.test&&!VK_REAL){open(IDS);return;}
var c=ok(function(){return JSON.parse(localStorage.getItem(LS));},null),d=day();if(isO(c)&&isO(c.g)){open(match(c.g));if(c.d===d)return;}
ask.b=1;var x=new XMLHttpRequest();x.open('POST',PAYURL);x.timeout=8000;
x.onload=function(){ask.b=0;var r=ok(function(){return JSON.parse(x.responseText);},null);if(!isO(r)||!r.ok||!isO(r.g))return;
var g={},i;IDS.forEach(function(id){if(+r.g[id]>0)g[id]=+r.g[id];});i=match(g);ok(function(){localStorage.setItem(LS,JSON.stringify({d:d,g:g}));});
IDS.forEach(function(id){if(gate[id]&&i.indexOf(id)<0){gate[id]=0;PAY.list=PAY.list.filter(function(p){return p.id!==id;});}});open(i);};
x.onerror=x.ontimeout=function(){ask.b=0;};x.send(JSON.stringify({app:APP,ok:OK?1:0}));}
{var pa0=W.payAfter;W.payAfter=function(id){var r=pa0.apply(this,arguments);if(!id)setTimeout(function(){ok(ask);},0);return r;};}
function ev(id,r,w){ok(function(){STAT.ev('buy',{i:id,r:r,v:R[id].votes,w:w||UI.cur||''});});}
function buyBtn(id,t){return'<button class="btn accent buy noenter uqBuy" data-uqb="'+id+'">'+t+' — '+price(id)+'</button>';}
function bindBuy(root,pre,after){[].forEach.call(root.querySelectorAll('[data-uqb]'),function(b){b.onclick=function(){if(PAY.busy)return;ok(function(){SND.tap();});if(pre)pre();PAY.re=after;ok(function(){PAY.buy(b.getAttribute('data-uqb'));});};});}
function bindInput(e,n,up,f){['keydown','keyup','keypress'].forEach(function(k){e.addEventListener(k,function(x){if(x.key!=='Escape')x.stopPropagation();if(x.key==='Enter'&&k==='keydown'){x.preventDefault();e.blur();}});});
e.addEventListener('input',function(){var v=clean(e.value,n,up);if(v!==e.value){var p=e.selectionStart;e.value=v;ok(function(){e.setSelectionRange(p,p);});}f(v);});}
function vet(n){return(S.levelsDone||0)>=n;}
function nm(id){var it=PAY_ITEMS[id];return L(it.name,it.en&&it.en.name||it.name);}
function ds(id){var it=PAY_ITEMS[id];return L(it.desc,it.en&&it.en.desc||it.desc);}
function list(){return IDS.filter(function(id){return R[id]&&(own(id)||can(id));});}
function shelf(){if(!vet(10))return'';var l=list();if(!l.length)return'';
return'<h3>✨ '+L('Особенное','Something special')+'</h3>'+l.map(function(id){var o=own(id)&&PAY_ITEMS[id].perm;return'<button class="uqRow noenter" data-uqo="'+id+'"><span class="uqRi">'+ok(R[id].icon,PAY_ITEMS[id].ic)+'</span><span class="uqRt"><b>'+nm(id)+'</b><small>'+ds(id)+'</small><em>'+(o?L('твоё навсегда','yours forever'):L('Посмотреть','Preview')+' · '+price(id))+'</em></span><span class="uqRp">'+(o?'✓':'›')+'</span></button>';}).join('');}
function bindShelf(el){var q=el.querySelectorAll('[data-uqo]'),sh=[];[].forEach.call(q,function(b){var id=b.getAttribute('data-uqo');if(can(id))sh.push(id);b.onclick=function(){ok(function(){SND.tap();});go(id,'lavka');};});if(sh.length)payShown(sh);}
function go(id,w){if(can(id))ev(id,'open',w);ok(function(){R[id].open(w);});}
var OFF=['nasha','prazd','sosed','detstvo','podarok'];
function offerId(){if(!vet(20)||ok(function(){return(S.v3&&S.v3.n||0)<3&&!V3.vet();},true))return'';var u=U(),d=day();
if(offerId.id&&can(offerId.id))return offerId.id;if(u.od&&d-u.od<3)return'';
for(var i=0;i<OFF.length;i++){var id=OFF[i],o=(u.o||{})[id];if(!can(id)||!vet(R[id].min||20)||o&&(o[0]>1||d-o[1]<30))continue;return id;}return'';}
function offer(){var id=offerId();if(!id)return'';
return'<div class="uqOff" data-uqid="'+id+'"><button class="uqOo noenter" data-a="go"><span class="uqRi">'+ok(R[id].icon,PAY_ITEMS[id].ic)+'</span><span class="uqRt"><b>'+nm(id)+'</b><small>'+ds(id)+'</small><em>'+L('Посмотреть','Preview')+' · '+price(id)+'</em></span></button><button class="uqX noenter" data-a="x">'+L('Не сейчас','Not now')+'</button></div>';}
function bindOffer(el){var e=el.querySelector('.uqOff');if(!e)return;var id=e.getAttribute('data-uqid'),u=U();if(offerId.id!==id){offerId.id=id;u.od=day();sv();}
payShown([id],'offer');
e.querySelector('[data-a=go]').onclick=function(){ok(function(){SND.tap();});go(id,'offer');};
e.querySelector('[data-a=x]').onclick=function(){no(id,'offer');e.parentNode.removeChild(e);};}
function no(id,w){ev(id,'later',w);var u=U(),o=u.o||(u.o={}),p=o[id]||[0,0];o[id]=[p[0]+1,day()];u.od=day();if(offerId.id===id)offerId.id='';sv();}
var link=ok(function(){var h=String(location.hash||'').replace(/^#/,'');if(!h){var m=/[?&]hash=([^&]*)/.exec(location.search);if(m)h=decodeURIComponent(m[1]).replace(/^#/,'');}m=/(?:^|&)uqg=([0-9A-Za-z]{6})/.exec(h);return m?m[1]:'';},'');
function isDay(m,d){if(!m)return false;var t=(d.getMonth()+101+'').slice(1)+(d.getDate()+100+'').slice(1);return t===m||m==='0229'&&t==='0228'&&new Date(d.getFullYear(),1,29).getMonth()!==1;}
function homeFirst(){return!!link&&part('podarok')||own('prazd')&&!!U().p&&isDay(U().p[1],new Date(ok(function(){return nowMs();},Date.now())));}
W.UNIQ={link:link,isDay:isDay,homeFirst:homeFirst,reg:reg,own:own,can:can,part:part,price:price,buyBtn:buyBtn,bindBuy:bindBuy,bindInput:bindInput,U:U,save:sv,clean:clean,trim:trim,day:day,min:min,L:L,ok:ok,ev:ev,go:go,list:list,offer:offer,bindOffer:bindOffer,offerId:offerId,shelf:shelf,bindShelf:bindShelf,vet:vet,esc:function(s){return UI.esc(s);},R:R,fix:fix,merge:merge,IDS:IDS,open:open,ask:ask,no:no};
if(!Array.isArray(W.shopSlots))W.shopSlots=[];
shopSlots.push({id:'uniq',order:5,render:function(){return shelf()||null;},mount:function(el){bindShelf(el);}});
{var h0=PAY.html;PAY.html=function(ids,owned){if(ids)return h0.call(PAY,ids,owned);var l=PAY.list;PAY.list=l.filter(function(p){return IDS.indexOf(p.id)<0;});try{return h0.call(PAY,ids,owned);}finally{PAY.list=l;}};}
var YD=[];UNIQ.onYard=function(f){YD.push(f);};
if(W.MY&&MY.render){var mr0=MY.render;MY.render=function(){var r=mr0.apply(this,arguments);ok(yard);ok(function(){if(MY.cur()==='album'&&UNIQ.onAlbum)UNIQ.onAlbum(D.getElementById('myPane'));});return r;};
for(var mk in mr0)MY.render[mk]=mr0[mk];}
function yard(){if(!MY.cur||MY.cur()!=='yard')return;var pane=D.getElementById('myPane'),st=D.getElementById('myStage');if(!pane||!st)return;
YD.forEach(function(f){ok(function(){f(st,pane);});});
var h=ok(offer,'');if(h){var e=D.createElement('div');e.innerHTML=h;var a=pane.querySelector('.uqRoad')||st;a.parentNode.insertBefore(e,a.nextSibling);bindOffer(e);}}
UNIQ.ready=function(){if(PAY.p||PAY.v)ok(function(){PAY.restore().then(function(){if(PAY.v)ask();else if(PAY.p)payT(PAY.p.getCatalog()).then(function(c){(Array.isArray(c)?c:[]).forEach(function(x){if(x&&R[x.id]&&!PAY.item(x.id))PAY.list.push(x);});},function(){});},function(){});});};
})();