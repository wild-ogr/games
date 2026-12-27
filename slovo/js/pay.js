'use strict';
const PAY_ROW='prow';
const PAY_ITEMS={
no_ads:{perm:1,bonus:150,vk:20,ic:'🚫',name:'Без рекламы между уровнями',desc:'Навсегда — и сразу +150 монет. Кнопки «🎬 за рекламу» остаются — по желанию'},
coins_s:{n:250,vk:5,ic:COIN_I,name:'Кошелёк: 250 монет',desc:'Примерно на 7 букв-подсказок',done:'+250 монет — спасибо!'},
coins_l:{n:800,vk:14,ic:COIN_I,name:'Мешочек: 800 монет',desc:'Выгоднее кошелька',done:'+800 монет — спасибо!'},
starter:{perm:1,bonus:300,vk:5,ic:'🎁',name:'Узелок новичка',desc:'300 монет, 5 подсказок 💡 в запас и наряд «Праздничный платок» — его нет в магазине. Один раз',done:'Узелок твой! Платок — в «Нарядах», подсказки — в запасе',
give(){if(typeof hbAdd==='function'&&window.ZBECO&&!(S.buyB&&S.buyB.starter_hb)){S.buyB.starter_hb=1;hbAdd(ZBECO.pay.uzelok.hb,'buy');}}},
abon:{vk:15,ic:'📚',name:'Абонемент в библиотеку',desc:'На 30 дней: платная дорожка четверти — наряды, блюдца, украшения кабинетов, золотые рамки открыток — и 500 монет',done:'Абонемент выписан! Библиотекарь кланяется',
give(){if(window.ZBECO)ZBECO.abonGive();}},
remont:{vk:7,ic:'🔨',name:'Ремонт кабинета',desc:'Толик с бригадой за день сделают кабинет «как новенький»: обои, паркет, цветы. Только красота',done:'Бригада Толика выехала! Выбери кабинет',
give(){if(window.ZBECO)ZBECO.remontGive();}},
portfel:{n:700,vk:10,ic:'🎒',name:'Портфель отличника',desc:'700 монет и 5 подсказок 💡 в запас — выгоднее Копилки',done:'Портфель собран! Подсказки — в запасе',
give(){if(typeof hbAdd==='function'&&window.ZBECO)hbAdd(ZBECO.pay.portfel.hb,'buy');}},
remont_all:{perm:1,vk:25,ic:'🏛',name:'Ремонт всей школы',desc:'Все 8 кабинетов — «как новенькие»: шторы, паркет, цветы, и табличка «Почётный попечитель». Только красота. Навсегда',done:'Бригада Толика взялась за всю школу! Спасибо, попечитель',
give(){if(window.ZBECO&&ZBECO.remontAllGive)ZBECO.remontAllGive();}},
hw_uzel26:{perm:1,bonus:500,vk:10,ic:'🎃',name:'Хэллоуинский узелок',desc:'Наряд «Вожатая с фонариком», 500 монет и 5 подсказок 💡. Только на осенних каникулах',done:'Узелок твой! Наряд — в «Нарядах», подсказки — в запасе',
give(){if(typeof hbAdd==='function'&&window.ZBECO&&!(S.buyB&&S.buyB.hw_uzel26_hb)){S.buyB=S.buyB||{};S.buyB.hw_uzel26_hb=1;hbAdd(ZBECO.pay.hwUzel.hb,'buy');}}},
tea:{n:100,vk:4,ic:'☕',name:'Угостить Зину чаем',desc:'Поддержать автора: +100 монет и спасибо от бабы Зины',done:'Зина: «Ох, уважил! Вот тебе 100 монет к чаю»'},
th_kitchen:{perm:1,vk:11,ic:'🎨',name:'Оформление «Кухня бабы Зины»',desc:'Обои, окно с геранью и стол со скатертью. Навсегда',done:'Оформление «Кухня бабы Зины» включено!'},
th_veranda:{perm:1,vk:11,ic:'🎨',name:'Оформление «Веранда. Летний вечер»',desc:'Закат над садом и гирлянда лампочек. Навсегда',done:'Оформление «Веранда» включено!'},
tetr:{perm:1,vk:7,ic:'📓',name:'Именная тетрадь',desc:'Имя на обложке и в каждом уроке, записи Зины на полях. Навсегда',done:'Тетрадь подписана!'},
gl_sunduk:{perm:1,vk:7,ic:'🧳',name:'Глава «Бабушкин сундук»',desc:'10 уроков и одна история. Первые 3 урока бесплатно. Навсегда',done:'Сундук открыт — читай дальше!'},
skam:{perm:1,vk:5,ic:'🪑',name:'Табличка на скамейке',desc:'Во дворе — скамейка с табличкой и твоим именем. Навсегда',done:'Табличка прикручена!'},
kniga:{perm:1,vk:10,ic:'📖',name:'Памятная книга «Мои уроки»',desc:'Даты, длинные слова и слова Зины о пройденном пути. Навсегда',done:'Книга заведена!'},
kot:{perm:1,vk:11,ic:'🐈',name:'Свой кот во дворе',desc:'Выбери окрас и кличку — кот поселится у окна. Навсегда',done:'Кот дома!'},
gl_me:{perm:1,vk:14,ic:'🌻',name:'Глава «Про меня»',desc:'Выбери 3 темы из 12 — Зина соберёт главу из новых уроков. Навсегда',done:'Глава собрана!'},
dar:{vk:10,ic:'🎁',name:'Глава в подарок',desc:'Глава «Бабушкин сундук» с посвящением — для близкого человека',done:'Подарок готов — осталось вручить',
give(){const f=payObj(S.z4f)?S.z4f:(S.z4f={}),d=payObj(f.d)?f.d:(f.d={});d.p=(d.p|0)+1;}}
};
const PAY_TEST={no_ads:149,coins_s:39,coins_l:99,starter:39,abon:99,remont:59,tea:29,portfel:79,remont_all:199,hw_uzel26:79,th_kitchen:79,th_veranda:79,tetr:49,gl_sunduk:49,skam:35,kniga:70,kot:77,gl_me:98,dar:70};
function payAdd(n){S.coins=Math.max(0,(+S.coins||0)+n);if(n>0&&typeof STAT!=='undefined')STAT.earn('buy',n);}
function payFlush(){cloudSave(true);}
function payPause(on){setPause('pay',on);}
var payOk=null;
function payAfter(id){if(id)payOk=id;updCoins();if($('modal').classList.contains('on')&&PAY.re)PAY.re();else if($('shopS').classList.contains('on'))openShop();}
const OK_PER_VOTE=6;
const okPrice=v=>Math.round(v*OK_PER_VOTE/5)*5;
const payObj=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
const PAY={on:false,p:null,v:null,list:[],busy:false,
test:/[?&]paytest=/.test(location.search),
async init(){if(PAY.p||PAY.v)return;
if(PLAT==='vk')return PAY.initVK();
try{if(ysdk)PAY.p=ysdk.getPayments?await payT(ysdk.getPayments({signed:false})):ysdk.payments;
else if(PAY.test&&!window.YaGames)PAY.p=payStub();}catch(e){PAY.p=null;}
if(!PAY.p)return;
try{await PAY.restore();}catch(e){}
try{const c=await payT(PAY.p.getCatalog());PAY.list=(Array.isArray(c)?c:[]).filter(x=>x&&PAY_ITEMS[x.id]);}catch(e){PAY.list=[];}
PAY.on=PAY.list.length>0;if(PAY.on)payAfter();},
async initVK(){
if(VK){let ok=false;try{ok=!!(VK.supportsAsync&&await payT(VK.supportsAsync('VKWebAppShowOrderBox'),8000));}catch(e){}if(ok)PAY.v=payVK();}
else if(PAY.test&&!VK_REAL)PAY.v=payStubVK();
if(!PAY.v)return;
try{await PAY.restore();}catch(e){}
PAY.list=Object.keys(PAY_ITEMS).filter(id=>PAY_ITEMS[id].vk>0).map(id=>({id}));
PAY.on=PAY.list.length>0;if(PAY.on)payAfter();},
own(id){return!!(payObj(S.buy)&&S.buy[id]);},
item(id){return PAY.list.find(x=>x.id===id)||null;},
give(id,ord){const it=PAY_ITEMS[id],c0=+S.coins||0,h0=+S.hb||0,b0=payObj(S.buyB)&&S.buyB[id];PAY.give0(id);
if(it.perm?!b0&&payObj(S.buyB)&&S.buyB[id]:ord)payNote(it.perm?'b:'+id:ord,(+S.coins||0)-c0,(+S.hb||0)-h0);},
give0(id){const it=PAY_ITEMS[id];
if(it.perm){if(!payObj(S.buy))S.buy={};S.buy[id]=1;
if(it.bonus){if(!payObj(S.buyB))S.buyB={};if(!S.buyB[id]){S.buyB[id]=1;payAdd(it.bonus);}}}
else payAdd(it.n||0);
if(it.give)it.give();},
async restore(){let got=0;if(AKK.sw)return 0;if(payBlind()){PAY.late=1;return 0;}
if(PAY.v)got=await PAY.restoreVK();
else{const ps=await payT(PAY.p.getPurchases());
for(const x of(Array.isArray(ps)?ps:[])){const it=x&&PAY_ITEMS[x.productID];if(!it)continue;
if(it.perm){if(!PAY.own(x.productID)){PAY.give(x.productID);got=1;}}else if(await PAY.credit(x))got=1;}}
if(got){save();payFlush();payAfter();toast('Покупка зачислена',2600);}
return got;},
async restoreVK(){const ks=await PAY.v.keys();let got=0;const done=[];if(!Array.isArray(S.payV))S.payV=[];
for(const k of ks){const m=/^(own|pay)_(.+)$/.exec(k.key||'');if(!m||!k.value)continue;
if(m[1]==='own'){const it=PAY_ITEMS[m[2]];if(it&&it.perm&&!PAY.own(m[2])){PAY.give(m[2]);got=1;}continue;}
const id=String(k.value),it=PAY_ITEMS[id];if(!it)continue;
if(S.payV.indexOf(m[2])<0){const x=S.payV.indexOf('x:'+id);
if(x>=0)S.payV[x]=m[2];else{PAY.give(id,m[2]);payMark(m[2]);got=1;}}
done.push(m[2]);}
if(done.length){save();for(const o of done)payHold(o);payFlush();}
return got;},
async credit(x){const t=String(x.purchaseToken||'');if(!Array.isArray(S.payT))S.payT=[];let fresh=false;
if(!t||S.payT.indexOf(t)<0){PAY.give(x.productID,t);if(t)S.payT.push(t);if(S.payT.length>30)S.payT=S.payT.slice(-30);save();fresh=true;}
if(t)payHold(t);payFlush();if(!(typeof ysdk!=='undefined'&&ysdk))payDone(1);
return fresh;},
async buy(id){const it=PAY_ITEMS[id];if(!it||AKK.sw||PAY.busy||!PAY.on||!PAY.item(id)||(it.perm&&PAY.own(id)))return;PAY.busy=true;payPause(true);
try{if(PAY.v){const r=await PAY.v.order(id);if(!r||!r.success)throw new Error('cancel');
const oid=r.order_id!=null?String(r.order_id):'';if(!Array.isArray(S.payV))S.payV=[];
if(!oid||S.payV.indexOf(oid)<0){PAY.give(id,oid);payMark(oid||'x:'+id);}
save();if(oid&&!it.perm)payHold(oid);payFlush();if(!(typeof VK!=='undefined'&&VK))payDone(1);}
else{const x=await PAY.p.purchase({id});
if(it.perm){PAY.give(id);save();payFlush();}
else await PAY.credit(x&&x.productID===id?x:{productID:id,purchaseToken:x&&x.purchaseToken});}
SND.coin();toast(it.done||'Готово! Спасибо за покупку',2800);payAfter(id);}
catch(e){toast('Покупка не состоялась',2200);}
finally{PAY.busy=false;payPause(false);}},
async again(){if(!(PAY.p||PAY.v)||PAY.busy)return;PAY.busy=true;let got=0;try{got=await PAY.restore();}catch(e){}PAY.busy=false;if(!got)toast(payBlind()?'Сохранение пока не прочиталось — проверю покупки, как только откроется':'Покупки проверены — всё на месте',payBlind()?4000:2400);},
price(pr){if(PAY.v&&typeof OK!=='undefined'&&OK)return okPrice(PAY_ITEMS[pr.id].vk)+' ОК';
if(PAY.v){const n=PAY_ITEMS[pr.id].vk,a=n%10,b=n%100;return n+' '+(a===1&&b!==11?'голос':a>=2&&a<=4&&(b<12||b>14)?'голоса':'голосов');}
let img='';try{img=pr.getPriceCurrencyImage?pr.getPriceCurrencyImage('svg'):'';}catch(e){}
return img&&pr.priceValue?payEsc(pr.priceValue)+'<img class="pcur" src="'+payEsc(img)+'" alt="">':payEsc(pr.price||pr.priceValue||'');},
row(pr){const it=PAY_ITEMS[pr.id],own=it.perm&&PAY.own(pr.id),txt='<span>'+it.ic+' '+payEsc(it.name)+'<br><small>'+payEsc(it.desc)+'</small></span>';
return own?'<div class="'+PAY_ROW+' pown">'+txt+'<i>куплено</i></div>':'<button class="'+PAY_ROW+' pbuy" data-pid="'+payEsc(pr.id)+'">'+txt+'<b>'+PAY.price(pr)+'</b></button>';},
html(ids,owned){const L=PAY.list.filter(pr=>(!ids||ids.indexOf(pr.id)>=0)&&(owned!==false||!(PAY_ITEMS[pr.id].perm&&PAY.own(pr.id))));
return L.length?'<div class="pay"><h3>Покупки</h3>'+L.map(PAY.row).join('')+'</div>':'';},
bind(root){(root||document).querySelectorAll('.pbuy').forEach(b=>b.onclick=()=>{try{(SND.tap||SND.click)();}catch(e){}PAY.buy(b.dataset.pid);});}
};
function payLs(k,v){try{if(v===undefined){const o=JSON.parse(localStorage.getItem(k)||'{}');return payObj(o)?o:{};}localStorage.setItem(k,JSON.stringify(v));}catch(e){}return{};}
let PAYH=null;const payHs=()=>PAYH||(PAYH=payLs('slovo-payh'));
function payNote(o,c,h){if(!(c>0||h>0))return;const g=payLs('slovo-payg');g[o]=[c,h];const k=Object.keys(g);if(k.length>30)for(const x of k.slice(0,k.length-30))delete g[x];payLs('slovo-payg',g);}
function payHold(o){const h=payHs();h[o]=1;payLs('slovo-payh',h);}
let payDoneB=false;async function payDone(all){const h=payHs();if(payDoneB||!Object.keys(h).length||!(PAY.v||PAY.p))return;payDoneB=true;
try{for(const o of Object.keys(h))if(all||(BOOT.pv||[]).includes(o)){if(PAY.v)await PAY.v.clear('pay_'+o);else await payT(PAY.p.consumePurchase(o));delete h[o];payLs('slovo-payh',h);}}catch(e){}finally{payDoneB=false;}}
function payTwice(d){const r=[0,0];if(!BOOT.pv)return r;const g=payLs('slovo-payg'),me=payIds(S);for(const o of payIds(d))if(g[o]&&me.includes(o)&&!BOOT.pv.includes(o)){r[0]+=+g[o][0]||0;r[1]+=+g[o][1]||0;}return r;}
function payBlind(){return!BOOT0&&!cloudReady&&!!(PLAT==='vk'?VK:typeof ysdk!=='undefined'&&ysdk);}
function payLate(){if(PAY.late&&(PAY.v||PAY.p)){PAY.late=0;Promise.resolve(PAY.restore()).catch(()=>{});}}
function payMark(v){if(!Array.isArray(S.payV))S.payV=[];if(S.payV.indexOf(v)<0)S.payV.push(v);if(S.payV.length>30)S.payV=S.payV.slice(-30);}
function payMerge(d,T){T=T||S;if(!payObj(d)||!payObj(T))return;
for(const f of['buy','buyB'])if(payObj(d[f])){if(!payObj(T[f]))T[f]={};for(const k in d[f])if(d[f][k])T[f][k]=1;}
for(const f of['payT','payV'])if(Array.isArray(d[f])){if(!Array.isArray(T[f]))T[f]=[];for(const t of d[f])if(typeof t==='string'&&T[f].indexOf(t)<0)T[f].push(t);if(T[f].length>30)T[f]=T[f].slice(-30);}}
function payT(p,ms){return Promise.race([p,new Promise((_,no)=>setTimeout(()=>no(new Error('timeout')),ms||15000))]);}
function payEsc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);}
function payVK(){return{order:id=>vkSend('VKWebAppShowOrderBox',{type:'item',item:id},600000),
keys:async()=>{vkLog.push(Date.now());const r=await vkSend('VKWebAppStorageGetKeys',{count:1000,offset:0},8000),ks=((r&&r.keys)||[]).filter(k=>/^(own|pay)_/.test(k));
if(!ks.length)return[];const g=await vkSend('VKWebAppStorageGet',{keys:ks},8000);return(g&&g.keys)||[];},
clear:k=>{vkLog.push(Date.now());return vkSend('VKWebAppStorageSet',{key:k,value:''},8000);}};}
function payStub(){const K='paytest',rd=()=>{try{return JSON.parse(localStorage.getItem(K))||[];}catch(e){return[];}},wr=a=>{try{localStorage.setItem(K,JSON.stringify(a));}catch(e){}};
const cur='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#f5b400"/><text x="10" y="14.5" font-size="12" text-anchor="middle" font-family="Arial" font-weight="700" fill="#fff">T</text></svg>');
const wait=v=>new Promise(ok=>setTimeout(()=>ok(v),250)),fail=()=>window.__payCancel||/[?&]paytest=fail/.test(location.search);
return{getCatalog:()=>wait(Object.keys(PAY_TEST).map(id=>({id,title:id,description:'',imageURI:'',price:PAY_TEST[id]+' тест',priceValue:String(PAY_TEST[id]),priceCurrencyCode:'TST',getPriceCurrencyImage:()=>cur}))),
getPurchases:()=>wait(rd()),
purchase:({id})=>fail()?Promise.reject(new Error('cancel')):wait(null).then(()=>{const x={productID:id,purchaseToken:'t'+Date.now()+Math.random().toString(36).slice(2,6),developerPayload:''};const a=rd();a.push(x);wr(a);return x;}),
consumePurchase:t=>{if(window.__payNoConsume)return Promise.reject(new Error('fail'));wr(rd().filter(x=>x.purchaseToken!==t));return wait();}};}
function payStubVK(){const K='paytestvk',rd=()=>{try{return JSON.parse(localStorage.getItem(K))||{};}catch(e){return{};}},wr=o=>{try{localStorage.setItem(K,JSON.stringify(o));}catch(e){}};
const wait=v=>new Promise(ok=>setTimeout(()=>ok(v),250)),fail=()=>window.__payCancel||/[?&]paytest=fail/.test(location.search);
return{order:id=>fail()?Promise.reject({error_type:'client_error'}):wait().then(()=>{const oid=String(Date.now()),o=rd();
if(PAY_ITEMS[id].perm)o['own_'+id]='1';else o['pay_'+oid]=id;wr(o);return window.__payNoOid?{success:true}:{success:true,order_id:+oid};}),
keys:()=>wait(Object.entries(rd()).filter(([k,v])=>v).map(([key,value])=>({key,value}))),
clear:k=>{if(window.__payNoClear)return Promise.reject(new Error('fail'));const o=rd();delete o[k];wr(o);return wait();}};}
