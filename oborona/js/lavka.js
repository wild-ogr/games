'use strict';
/* ob2-LAVKA: лавка за голоса, украшения по главам, праздничная лавка. Флаг lavka, поле S.o2k. На старте — товары (довыдача), подарок, обёртки; остальное — js/lavka-x.js (там описание).
   LAV_CAT=1 (13.10: vk-pay all-1310 выкачен и знает kvas 4, starter 5, speed_box 7, night_kit 10, skins_firebird 11; 0 — новых товаров в VK нет, Жар-птица 14) */
const LAV_CAT=1;
const LAV={x:null,up:-1,t:0,ios:0,dch:[0,0,2,3,4,5]};
if(OB2.reg('lavka',{s:'LAVKA',t:'Лавка, украшения по главам'})){
  OB2.field('k',{id:'lavka',def:()=>({d0:dayKey()}),fix(o){if(typeof o.d0!=='string')o.d0=dayKey();}});
  const P=PAY_ITEMS,cat=LAV_CAT||PAY.test,xb=id=>{if(typeof xbnGive==='function')xbnGive(id);},it=(id,v,ic,o)=>{P[id]=Object.assign({vk:cat?v:0,ic:ic,name:id,desc:''},o);PAY_TEST[id]=v*7;};
  if(cat)P.skins_firebird.vk=11;
  it('kvas',4,'🍺',{give(){lkBoost(1200);lkK().kv=(lkK().kv|0)+1;}});
  it('starter',5,'🎒',{perm:1,give(){const b=payObj(S.buyB)?S.buyB:(S.buyB={});if(!b.starter){b.starter=1;lkBoost(3600);lkK().sf=1;}xb('voev');}});   // v6.8: отметка «подарок выдан» (S.buyB, в облаке — объединение): час ускорения — один раз на игрока
  it('speed_box',7,'⏩',{give(){lkBoost(10800);}});
  it('night_kit',10,'🎃',{perm:1,give(){for(const t of TW_ORDER)S.skins[t+'.night']=1;lkDeco('lantern');xb('luna');}});
  OB2.slot('map','lavka',()=>{if(S.wins>=2||lkK().gw===1)lkX().then(x=>x.map()).catch(lkE);});
  OB2.on('end',(g,win)=>{if(win)lkGift();},'lavka');
  OB2.on('menu',()=>{if(S.deco.lantern||S.deco.scare||S.bns.voev||S.bns.luna||lkFest())lkX().catch(lkE);},'lavka');
  OB2.enter('lavka',40,()=>{if(lkK().gw||!lkGift())return false;lkX().then(x=>x.gift()).catch(lkE);return true;});
  {const c0=cosmeticsHTML;cosmeticsHTML=function(){if(LAV.x)return LAV.x.cos();lkX().then(()=>{if(curTab==='Village'&&!G)renderVillage();}).catch(lkE);return c0();};}
  {const h0=payHtml;payHtml=function(ids,o){return h0(ids||['no_ads','speed_x2','skins_firebird'],o);};}
  {const a0=payAfter;payAfter=function(){a0.apply(this,arguments);if(!G&&(lkK().sf||curTab==='Map'&&lkShow()))lkX().then(x=>{x.map();if(lkK().sf)x.pick();}).catch(lkE);};}
  {const v0=PAY.give;PAY.give=function(){PAY.gv=(PAY.gv|0)+1;return v0.apply(PAY,arguments);};}
}
function lkK(){return S.o2k||(S.o2k={d0:dayKey()});}
function lkBoost(s){S.boost=(+S.boost||0)+s;}
function lkFest(){return typeof festOn==='function'&&festOn();}
function lkDeco(id){if(S.deco[id])return;S.deco[id]=1;let n=0;for(const k in S.deco)if(S.deco[k])n++;OB2.emit('deco',{id:id,n:n});}
function lkDOpen(i){return vilDone()||!!S.stars[CH_ORDER[LAV.dch[i]]+'-5'];}
function lkX(){return OB2.need('js/lavka-x.js').then(()=>LAV.x);}
/* OB-ERR 17.10: окна Лавки не загрузились (медленная сеть) — молча, без «Uncaught (in promise)»; при следующем входе грузим снова */
function lkE(e){try{console.warn('lavka-x',e&&e.message||e);}catch(x){}}
function lkGift(){const k=lkK();if(k.gw||!S.stars[CH_ORDER[0]+'-5'])return false;k.gw=1;if(S.deco.well){k.gw=2;return false;}lkDeco('well');save();return true;}
function lkShow(){return !OK&&S.wins>=2&&(PAY.on&&!LAV.ios||lkFest());}
/* ================= uq «Памятное» — личные товары (ветка platnoe-2612, 26.12.2026; журнал prokachka-2512/platnoe/ОБОРОНА.md) =================
   Здесь — только стартовая часть: товары (чтобы восстановление их узнало), поле S.o2u, вопрос кассе. Всё остальное (окна, рисунки, крепость) — js/ob2-mail.js
   по требованию: новичок его не качает (в архиве уже 100 файлов, новый завести нельзя).
   Товары: znamya «Своё знамя» 7 · kot «Кот на стене» 7 · letopis «Летопись твоей заставы» 7 · voin «Свой воин» 11 · krepost «Старая крепость» 21. Навсегда, только вид и рассказ.
   ВЫКЛЮЧАТЕЛИ: ?off=uq — всё; uq-znamya, uq-kot, uq-letopis, uq-voin, uq-krepost — продажа этого товара (или on:0 ниже); у купивших он остаётся.
   КОГДА ВИДНО: бывалому (UQ.vet) и только если площадка знает товар: Яндекс — есть в каталоге; ВК/ОК — касса ответила на ?op=goods и цена та же. В ОК оплата включается только так.
   S.o2u: z [мин,цвет,цвет знака,зверь,имя] · k [мин,окрас,кличка,молчит] · v [мин,набор воина,имя,1 — прежний вид] · l 'записи по 6 знаков' · c 'звёзды боёв' · g кот гостил · n {товар:[отказов,день]} · d день предложения.
   Имена вводит сам игрок; в статистику и журналы они не идут. Тексты русские, в английской игре товары не предлагаются. */
const UQ={x:null,gate:{},P:{znamya:{v:7,on:1},kot:{v:7,on:1},letopis:{v:7,on:1},voin:{v:11,on:1},krepost:{v:21,on:1}},
  on:OB2.reg('uq',{s:'UQ',t:'«Памятное» — личные товары'}),
  ok:v=>Math.round(v*6/5)*5,
  clean:(s,n)=>String(s==null?'':s).replace(/[^0-9A-Za-zА-Яа-яЁё !.?,\-]/g,'').replace(/\s+/g,' ').replace(/^\s/,'').slice(0,n),
  own:id=>PAY.own(id),
  // бывалый: 10-й заход, 10 побед, первая земля пройдена — новичку не показываем и файл не качаем
  vet:()=>((S.stc||{}).n|0)>=10&&(S.wins|0)>=10&&!!S.stars[CH_ORDER[0]+'-5'],
  part:id=>UQ.on&&!!UQ.P[id].on&&!OB2.off('uq-'+id),
  can:id=>UQ.part(id)&&LANG!=='en'&&!PAY.own(id)&&PAY.on&&!!PAY.item(id)&&UQ.vet(),
  any:()=>Object.keys(UQ.P).some(id=>PAY.own(id)),
  load:()=>OB2.need('js/ob2-mail.js').then(()=>UQ.x)};
if(UQ.on){
  const I=(a,b,v)=>{v=Math.floor(+v);return isFinite(v)&&v>=a&&v<=b?v:a;},C=(s,n)=>UQ.clean(s,n).replace(/\s+$/,''),A=(v,n)=>Array.isArray(v)&&v.length>=n;
  const fix=o=>{const T=4e7;if(A(o.z,5))o.z=[I(0,T,o.z[0]),I(0,9,o.z[1]),I(0,9,o.z[2]),I(0,11,o.z[3]),C(o.z[4],20)];else delete o.z;
    if(A(o.k,4))o.k=[I(0,T,o.k[0]),I(0,7,o.k[1]),C(o.k[2],12),I(0,1,o.k[3])];else delete o.k;
    if(A(o.v,3)&&/^[0-9a-z]{1,24}$/.test(o.v[1]))o.v=[I(0,T,o.v[0]),o.v[1],C(o.v[2],12),I(0,1,o.v[3])];else delete o.v;
    if(typeof o.l!=='string'||o.l.length%6||!/^[0-9a-zA-Z]*$/.test(o.l))delete o.l;if(typeof o.c!=='string'||!/^[0-3]{1,5}$/.test(o.c))delete o.c;
    if(!o.n||typeof o.n!=='object'||Array.isArray(o.n))delete o.n;else for(const k in o.n)if(UQ.P[k]&&A(o.n[k],2))o.n[k]=[I(0,9,o.n[k][0]),I(0,1e6,o.n[k][1])];else delete o.n[k];
    o.g=I(0,9,o.g);o.d=I(0,1e6,o.d);if(!o.g)delete o.g;if(!o.d)delete o.d;};
  // два устройства: знамя, кот и воин — кто менял позже; записи — вместе; звёзды и отметки — больше
  UQ.merge=(a,b)=>{b=JSON.parse(JSON.stringify(b));fix(a);fix(b);for(const k of['z','k','v'])if(b[k]&&(!a[k]||b[k][0]>a[k][0]))a[k]=b[k];
    if(b.l)a.l=UQ.uni((a.l||'')+b.l);if(b.c){let s='',x=a.c||'';for(let i=0;i<Math.max(x.length,b.c.length);i++)s+=Math.max(+x[i]||0,+b.c[i]||0);a.c=s;}
    if(b.g>(a.g||0))a.g=b.g;if(b.d>(a.d||0))a.d=b.d;if(b.n){a.n=a.n||{};for(const k in b.n){const p=a.n[k]||[0,0];a.n[k]=[Math.max(p[0],b.n[k][0]),Math.max(p[1],b.n[k][1])];}}};
  // записи летописи: без повторов, по дням; e f g m — одна за день (большая); больше 200 — сначала забываем самые старые будни (g, m)
  UQ.uni=s=>{let a=Array.from(new Set(s.match(/.{6}/g)||[])).sort();a=a.filter((x,i)=>!(/[efgm]/.test(x[3])&&a[i+1]&&a[i+1].slice(0,4)===x.slice(0,4)));
    for(let i=0;a.length>200&&i<a.length;)if(/[gm]/.test(a[i][3]))a.splice(i,1);else i++;return a.slice(-200).join('');};
  OB2.field('u',{id:'uq',def:()=>({}),fix:fix,merge:UQ.merge});
  if(OK)for(const k in PAY_ITEMS)PAY_ITEMS[k].vk=0;   // в ОК прежние товары не продавались и не продаются
  for(const id in UQ.P){const p=UQ.P[id],it={perm:1,ic:'✨',name:id,desc:'',give(){if(id==='znamya'){S.bns.svoe=1;S.bn='svoe';}UQ.boot(1);}};
    Object.defineProperty(it,'vk',{enumerable:true,get:()=>PLAT!=='vk'||UQ.gate[id]?p.v:0});PAY_ITEMS[id]=it;PAY_TEST[id]=p.v*7;}
  {const p0=PAY.price;PAY.price=function(pr){return OK&&UQ.P[pr.id]?UQ.ok(UQ.P[pr.id].v)+' ОК':p0.apply(PAY,arguments);};}
  // касса ответила: g {товар: цена}
  UQ.open=g=>{let n=0;for(const id in UQ.P)if(!UQ.gate[id]&&+g[id]===(OK?UQ.ok(UQ.P[id].v):UQ.P[id].v)){UQ.gate[id]=1;n=1;if(PAY.on&&!PAY.item(id))PAY.list.push({id:id});}
    if(OK&&n&&!PAY.v)return PAY.initVK();UQ.boot();};
  UQ.ask=()=>{if(PLAT!=='vk'||UQ.asked||!UQ.vet())return;UQ.asked=1;const K='oborona-uqg',all={};for(const id in UQ.P)all[id]=OK?UQ.ok(UQ.P[id].v):UQ.P[id].v;
    if(!VK_REAL){if(PAY.test)UQ.open(all);return;}
    if(!OK&&!PAY.on){UQ.asked=0;return;}   // оплата ещё не готова (или iPhone в ВК) — спросим, когда включится
    let c=null;try{c=JSON.parse(localStorage.getItem(K));}catch(e){}if(c&&c.d===dayKey()&&c.g&&typeof c.g==='object'){UQ.open(c.g);return;}
    withTimeout(fetch(EV_URL.split('?')[0]+'?op=goods',{method:'POST',body:JSON.stringify({app:(/[?&]vk_app_id=(\d+)/.exec(location.search)||[])[1]||'',ok:OK?1:0})}).then(r=>r.json()),8000).then(r=>{
      const g=r&&r.ok&&r.g&&typeof r.g==='object'?r.g:{};try{localStorage.setItem(K,JSON.stringify({d:dayKey(),g:g}));}catch(e){}UQ.open(g);},()=>{UQ.asked=0;});};
  // подгрузить остальное: владельцу товара — сразу, бывалому — когда есть что показать
  UQ.boot=f=>{if(!UQ.x&&(f||UQ.any()||UQ.vet()&&PAY.on&&Object.keys(UQ.P).some(UQ.can)))UQ.load().catch(lkE);else if(UQ.x&&!G)UQ.x.re();};
  OB2.on('menu',()=>{UQ.ask();UQ.boot();},'uq');
  {const a0=payAfter;payAfter=function(id){a0.apply(this,arguments);UQ.ask();UQ.boot();};}
}
