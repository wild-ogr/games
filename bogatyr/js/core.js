'use strict';
/* ================= утилиты ================= */
const $=id=>document.getElementById(id);
const TAU=Math.PI*2;
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const lerp=(a,b,t)=>a+(b-a)*t;
const rand=(a,b)=>a+Math.random()*(b-a);
const randi=(a,b)=>Math.floor(a+Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
function hash(x,y,s){let h=(x*374761393+y*668265263+s*982451653)|0;h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967296;}
// a>0 — светлее, a<0 — темнее
function shade(hex,a){let n=parseInt(hex.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;
  if(a>0){r+=(255-r)*a;g+=(255-g)*a;b+=(255-b)*a;}else{r*=1+a;g*=1+a;b*=1+a;}
  return 'rgb('+(r|0)+','+(g|0)+','+(b|0)+')';}
function rgba(hex,al){const n=parseInt(hex.slice(1),16);return 'rgba('+(n>>16)+','+(n>>8&255)+','+(n&255)+','+al+')';}
function fmtTime(t){t=Math.max(0,Math.floor(t));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0');}
function fmtNum(n){return String(Math.floor(n)).replace(/\B(?=(\d{3})+(?!\d))/g,LANG==='en'?',':' ');} // 1 000 / 1,000
function dec(v,n){return LANG==='en'?v.toFixed(n):v.toFixed(n).replace('.',',');} // дробь: 1,45 / 1.45

/* ================= площадка: Яндекс Игры или VK =================
   VK передаёт в адрес игры параметры запуска (vk_app_id и др.); ?vk=1 — проверка VK-режима на маке */
const PLAT=/[?&](vk_app_id|vk)=/.test(location.search)?'vk':'yandex';
const OK=PLAT==='vk'&&/[?&](vk_client=ok|vk_platform=[a-z_]*_ok|ok=1)(&|$)/.test(location.search);
const OK_LINK='https://ok.ru/game/512005580574'; // ссылка на игру в ОК (пусто — «Поделиться» в ОК спрятано)
// своя машина (localhost) — там вместо рекламы заглушка; на площадке без SDK награды даром нет
const LOCAL=location.protocol==='file:'||/^(localhost|127\.0\.0\.1|\[::1\]|.*\.local|.*\.localhost)$/.test(location.hostname);
let ysdk=null,YP=null,VK=null,paused=false,muted=false,adShowing=false;
/* время (27.09, аудит 12): казна и Дар Жар-птицы — не по часам телефона, чтобы перевод часов вперёд не давал золото.
   srvMs(): Яндекс — ysdk.serverTime(), иначе часы устройства (мак, SDK ещё грузится).
   nowMs() — для золота: в VK сервера нет, но есть vk_ts (время сервера VK при запуске, в параметрах адреса) — часы устройства
   принимаем, только если они не убежали вперёд больше чем на 10 мин от «vk_ts + сколько прошло с запуска».
   dayMs() — для смены дня (задания, вход, поход дня): Яндекс — сервер, VK — часы устройства (vk_ts может отставать после сна телефона) */
const T0P=performance.now(),VK_TS=(function(){const m=/[?&]vk_ts=(\d+)/.exec(location.search);return m?+m[1]*1000:0;})();
function srvMs(){try{if(ysdk&&ysdk.serverTime){const t=ysdk.serverTime();if(typeof t==='number'&&t>1.6e12)return t;}}catch(e){}return 0;}
function nowMs(){const t=srvMs();if(t)return t;if(VK_TS>1.6e12)return Math.min(Date.now(),VK_TS+(performance.now()-T0P)+600000);return Date.now();}
function dayMs(){const t=srvMs();if(t)return t;if(VK_TS>1.6e12)return Math.min(Date.now(),VK_TS+(performance.now()-T0P)+12*3600e3);return Date.now();} // VK: не дальше 12 ч вперёд от запуска (перевод даты не даёт новый день)

/* v27.7: АККАУНТ. Память телефона одна на всех, кто входит с него. Сохранение — того, кто вошёл первым (own): его имена ключей прежние; у остальных к именам приписан хвост '#'+метка (AK.s).
   Ничего не копируем и не стираем: обрыв в миг смены ничего не портит, вернулся первый — видит своё. Метка — свёртка номера аккаунта, сам номер не храним и не шлём.
   ВК и ОК: номер в адресе запуска — известен сразу. Яндекс: известен после getPlayer — тогда AK.ya до чтения облака запоминает метку и перезагружает страницу. Номера нет, гость Яндекса — всё как раньше.
   Хвостов держим 4: лишний, самый давний, убираем, только если всё его уже в облаке (ok — начало последней удачной записи — не раньше сохранения) */
const AK=(()=>{const R='bogatyr-ak',I=['bogatyr-v1','bogatyr-cb','bogatyr-did','bogatyr-fresh','bogatyr-wait','bogatyr-old','bogatyr-bad','bogatyr-cl','bb2orda','bb2rp'];let o={};
  const h=x=>{let a=2166136261,b=5381;for(let i=0;i<x.length;i++){const c=x.charCodeAt(i);a=Math.imul(a^c,16777619);b=Math.imul(b,33)^c;}return (a>>>0).toString(36)+(b>>>0).toString(36);};
  try{o=JSON.parse(localStorage.getItem(R));}catch(e){}if(!o||typeof o!=='object')o={};if(!o.l||typeof o.l!=='object')o.l={};
  const put=()=>{try{const j=JSON.stringify(o);localStorage.setItem(R,j);return localStorage.getItem(R)===j;}catch(e){return false;}},A={s:'',sw:false};let t='';
  if(PLAT==='vk'){const m=/[?&]vk_user_id=(\d+)/.exec(location.search);t=m&&+m[1]?(OK?'o':'v')+h(m[1]):'';}else t=o.cur||'';
  if(t&&!o.own){o.own=t;put();}
  if(t&&t!==o.own){A.s='#'+t;const n=Date.now(),l=o.l[t]||[0,0];o.l[t]=[n,l[1]];
    const K=Object.keys(o.l).filter(k=>k!==t).sort((a,b)=>o.l[a][0]-o.l[b][0]);for(const k of K){if(Object.keys(o.l).length<=4)break;let ts=1/0;try{ts=+(JSON.parse(localStorage.getItem(I[0]+'#'+k))||{ts:0}).ts||0;}catch(e){}
      if(ts<=o.l[k][1]){for(const i of I)try{localStorage.removeItem(i+'#'+k);}catch(e){}delete o.l[k];}}
    put();}
  A.ok=n=>{if(A.s&&o.l[t]){o.l[t][1]=n;put();}};
  A.ya=p=>{let u='';try{if(p.getMode?p.getMode()!=='lite':p.isAuthorized&&p.isAuthorized())u=String(p.getUniqueID()||'');}catch(e){}if(!u)return false;const n='y'+h(u);
    if(!o.own){o.own=o.cur=t=n;put();return false;}if(n===(t||o.own))return false;const c=o.cur;o.cur=n;if(!put()){o.cur=c;return false;}
    A.sw=true;const go=()=>{if(typeof G!=='undefined'&&G||typeof PAY!=='undefined'&&PAY.busy||typeof adShowing!=='undefined'&&adShowing)setTimeout(go,1000);else location.reload();};go();return true;};
  return A;})();
/* ================= сохранение =================
   localStorage — сразу. Облако (Яндекс: player.setData, VK: VKWebAppStorage) — ТОЛЬКО после того, как облако прочитано
   и слито с тем, что на устройстве (cloudReady). Слияние, а не замена: прогресс — максимум/объединение,
   золото — облако + заработанное здесь с последней сверки (cloudBase — сколько золота лежит в облаке). */
const SKEY='bogatyr-v1'+AK.s;
function freshSave(){return {v:1,ts:0,gold:0,forge:{},village:{},armory:{},done:{},best:{},endBest:0,afkT:0,hero:'dob',sound:1,music:1,vm:.6,vs:.8,runs:0,kills:0,gift:0,tut:0};}
let S=freshSave();
try{const r=localStorage.getItem(SKEY);if(r){const o=JSON.parse(r);if(o&&typeof o==='object'&&!Array.isArray(o))S=Object.assign(S,o);}}catch(e){}
/* Оружейная: растяжка 07.10 (PROG.md) — было 5 ур. по +10 % урона (+10 % размаха на 3/5), стало 10 ур. по +4,5 % (+5 % размаха на 4/7/10).
   Старый уровень → новый с тем же или большим эффектом: 1→3, 2→5, 3→7, 4→9, 5→10 + «старый бонус» armL[id]=1 (пол +50 % урона, +20 % размаха).
   Сейв: S.armV=2 — уже новые уровни. Облако без armV мигрирует перед слиянием (mergeProgress). Значение >5 в старом сейве — уже новый уровень (не трогаем). */
const ARM_OLD=[0,3,5,7,9,10];
function armMig(arm,leg){for(const k in arm){const o=Math.floor(+arm[k]||0);if(o<=0||o>5)continue;arm[k]=ARM_OLD[o];if(o===5&&leg)leg[k]=1;}}
function fixSave(){const ob=v=>v&&typeof v==='object'&&!Array.isArray(v);
  for(const k of['forge','village','armory','armL','done','best','rank','bought','stats','bossKill','evoSeen','skins','skin','ach','meet','bk','ask','stars','dfc'])if(!ob(S[k]))S[k]={};
  if(S.armV!==2){armMig(S.armory,S.armL);S.armV=2;} // Оружейная 5 → 10 ур. (см. armMig)
  // уровни сложности (difficulty 05.10): S.dfc — выбор {глава:'n'|'s'|'h'}; победы и звёзды уровней — в S.stars (Обычная — без приставки, Сложная 's', Адская 'h')
  for(const i in S.done)if(S.done[i])S.stars[i+'w']=1; // звёзды глав (boost 2): пройденной главе — первая звезда Обычной; старые сейвы: всё пройденное → Обычная, в этих главах сразу открыта Сложная
  if(typeof S.gold!=='number'||!isFinite(S.gold))S.gold=0;if(!S.afkT)S.afkT=nowMs();if(typeof S.th!=='string')S.th=''; // S.th — тема оформления (js/look.js), '' = основная
  for(const k of['payT','payV'])if(S[k]!=null&&!Array.isArray(S[k]))S[k]=[];if(S.buy!=null&&!ob(S.buy))S.buy={};if(S.buyB!=null&&!ob(S.buyB))S.buyB={}; // покупки (js/pay.js)
  if(typeof META_HK==='function')META_HK('FIX',S);} /* мета «Подворье»: починка своих ключей (при самой первой загрузке META_HK ещё нет — meta.js чинит S сам при загрузке) */
fixSave();
/* 27.12 «чистое устройство»: метка держится, пока облако ни разу не слито (закрыл игру посреди первого боя — и при втором входе облако главное, а золото первого боя прибавляется) */
const FRKEY='bogatyr-fresh'+AK.s;let FR0=false;try{if(!S.ts)localStorage.setItem(FRKEY,'1');FR0=localStorage.getItem(FRKEY)==='1';}catch(e){}
const BOOT={ts:S.ts||0,fresh:!S.ts||FR0}; // что было на этом устройстве при запуске
/*STAT*/
/* ===== STAT v1.9 (06.11.2026; v1.8 — 29.10, v1.7 — 24.10, v1.6 — 12.10, v1.5 — 11.10, v1.4 — 09.10, v1.3 — 08.10, v1.2 — 04.10, v1 — 29.09): своя ОБЕЗЛИЧЕННАЯ статистика — общий модуль всех игр =====
   Источник — ~/Projects/hobby-analytics/stat/stat.js (правки только тут, в игры — stat-sync.sh). Как встраивать — stat/README.md.
   Никогда не отправляем: vk_user_id и параметры адреса запуска (кроме vk_platform, vk_ref), имя, IP, User-Agent целиком,
   номер игрока на площадке. Ключ — случайная строка СЕАНСА (только в памяти). На устройстве: день установки, число сеансов,
   день отметки, неотправленные пачки (stat-q-<игра>), признак новой функции (stat-srv), буквы опытов (stat-ab-<игра>-<опыт>),
   с v1.9 — случайный код устройства для этой игры (stat-di-<игра>; ни с чем не связан, стирается при выключении статистики) и метка «свой» (stat-own).
   v1.2: очередь «без потерь» (включается сама по ответу функции {"v":2} / X-Stat: 2), bd — день пачки по Москве, adReq→ms, offer/hold с n,
   progress→start, bal→cb, ранние ошибки и незагрузившиеся файлы, act, perf, ab+cfg, adchk, earn, idle. Старый синтаксис: только var/function.
   05.10: perf v:2 — плавность меряем по кадрам БРАУЗЕРА, пока игра зовёт STAT.frame(); паузы игры, сворачивание и реклама в «подвисания» не идут.
   08.10 (v1.3, sv:13): «без хода» (idle) обнуляется при новом сеансе после перерыва — раньше тянулся из прошлого (idle 2612 с у сеанса в 72 с).
   09.10 (v1.4, sv:14): STAT.pl(n) — прогресс сейчас (то же, что pl в STAT.progress) → поле pl в pause (прогресс на конец захода) и в start нового сеанса.
   11.10 (v1.5, sv:15): запасной адрес U2 (stat.assortiz.ru/ev), пока основной лежит.
   12.10 (v1.6, sv:16; Оборона ob2-core, образец Зины zb2-core d41d683): последняя пачка при закрытии (sendBeacon) — на запасной адрес, пока основной в сеансе
     ни разу не ответил «ОК» или недавно падал (bUrl; sendBeacon отвечает true сразу — пачка в лежащее облако терялась молча);
     STAT.slow(sc,ms,o) — событие slow «медленный переход» (≥300 мс; sc — экран/переход, ms; не больше 8 за сеанс); в start — mem (ГБ, deviceMemory) и cpu (ядер).
   24.10 (v1.7, sv:17; BK-VK): earn('mg') — монеты мини-игр (затеи Викторины, Выезда) отдельной строкой, раньше уходили в 'oth'.
   29.10 (v1.8, sv:18; V3F-NIGHTX, был только в Выезде): earn белый список шире — fin, bet, v3p, don, story.
   06.11 (v1.9, sv:19; FIX-STAT): (1) метка «свой»: адрес с stat=own (в ?…, #…, в VK-параметре hash или в custom_args ОК) → stat-own=1 на этом
     устройстве в этой игре, stat=notown — снять; пока стоит — src:'own' в каждой пачке и own:1 в day (дашборд и report.py такие сеансы не считают);
     (2) di — случайный код устройства (12 знаков, stat-di-<игра>) в событии day: возврат по источнику; выключил статистику — код стёрт;
     (3) Одноклассники: vk_ref там почти всегда 'other' → src = vk_ok_ref / refplace + «~метка» нашей ссылки (okSrc — как в Зине с 25.10). */
var STAT=(function(){
  var V=1,SV=19,FB='https://stat.assortiz.ru/ev',U2='',pFail=0,pOk=0,slN=0,SLMAX=8,FLUSH=90,MAXQ=40,MAXB=60,PMAX=30,PBYTES=3e5,SESS_GAP=30*60e3,MAXERR=5,THR=2e4;
  var O={},on=false,dev=false,G='',Q=[],pend=[],sk='',seq=0,t0=0,act=0,actT=0,vis=true,hideT=0,timer=0,
      st={c:0,n:0,d:0},hdr={},lvl=null,scr='',errN=0,resN=0,errSeen={},once={},lastErr='',
      srv=false,nm=0,fly={},fails=0,nextT=0,sP=null,sTm=0,prog=null,cb,mvT=0,aR={},thr={},eS=null,aC={},
      cfgO=null,cfgS=0,abs={},rdT=0,acted=0,pre=0,tp=0,fL=0,fP=0,fR=0,fX=0,fA=0,fC=0,fN=0,fH=[],fLo=999,fHg=0,fJ=0,pfS=0,FGR=100;
  function ls(k,v){try{if(v===undefined)return window.localStorage.getItem(k);if(v===null)window.localStorage.removeItem(k);else window.localStorage.setItem(k,v);}catch(e){}return null;}
  function jp(s){try{return s?JSON.parse(s):null;}catch(e){return null;}}
  function now(){var t=0;try{t=O.now?O.now():0;}catch(e){}return typeof t==='number'&&t>1.6e12?t:Date.now();}
  function dk(t){var d=new Date(t);return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate();}
  function bdk(){var d=new Date(now()+108e5);return d.getUTCFullYear()*10000+(d.getUTCMonth()+1)*100+d.getUTCDate();} // день по Москве
  function dms(k){return Date.UTC(Math.floor(k/1e4),Math.floor(k/100)%100-1,k%100);}
  function ddiff(a,b){return Math.round((dms(b)-dms(a))/864e5);}
  function rnd(){var s='',i;for(i=0;i<3;i++)s+=('0000'+Math.floor(Math.random()*1679616).toString(36)).slice(-4);return s;}
  function qp(k){var m=new RegExp('[?&]'+k+'=([^&#]*)').exec(location.search);try{return m?decodeURIComponent(m[1]):'';}catch(e){return '';}}
  // v1.9 (из Зины, Z3-SRV 25.10, D39): в ОК vk_ref почти всегда «other» → src = место перехода ОК (vk_ok_ref; у старых ОК-приложений refplace)
  // + «~метка» своей части ссылки (hash= / custom_args / #…): только имя первого параметра (≤5 строчных букв/цифр) и короткое
  // значение из строчных букв — z3n=wd → «~z3n.wd», gift=КОД → «~gift», zfg_… → «~zfg». Коды и номера не уходят.
  // Проверено на живых данных Зины: с v5.0 «other» в ОК — 3 % вместо 100 % (user_apps, eoi_recent, vitrine_user_apps_portlet, new_apps…).
  function okSrc(){var r=qp('vk_ok_ref')||qp('refplace')||qp('vk_ref'),h=qp('hash')||qp('custom_args')||String(location.hash||'').slice(1),m,k='';
    try{h=decodeURIComponent(h);}catch(e){}
    m=/^([a-z][a-z0-9]{0,4})(?:[^a-z0-9]|$)/.exec(h);if(m){k=m[1];var v=/^[a-z][a-z0-9]{0,4}=([a-z][a-z.]{0,7})(&|$)/.exec(h);if(v)k+='.'+v[1];}
    return scrub(r,k?31-k.length:32)+(k?'~'+k:'');}
  // v1.9: метка «свой» — stat=own / stat=notown в ?…, #…, VK-параметре hash (vk.com/app…#stat=own) или custom_args ОК
  function ownMark(){var m=/(?:^|[?&#])stat=(own|notown)(?:[&#]|$)/.exec([location.search,location.hash,'?'+qp('hash'),'?'+qp('custom_args')].join('#'));
    if(m)ls('stat-own',m[1]==='own'?'1':null);return ls('stat-own')==='1';}
  function devId(){var k='stat-di-'+G,v=ls(k);if(!v||!/^[a-z0-9]{12}$/.test(v)){v=rnd();ls(k,v);}return ls(k)===v?v:'';}
  function sec(){return Math.round((Date.now()-t0)/100)/10;}
  function actSec(){return Math.round((act+(vis?Date.now()-actT:0))/1000);}
  // чистка: без длинных чисел (вдруг id), без адресов с параметрами, короткие строки, не больше 8 полей
  function scrub(s,n){s=String(s).replace(/[?&#][\w.\-]+=[^\s&#)'"]*/g,'').replace(/(https?:\/\/[^\s?#)'"]*)[?#][^\s)'"]*/g,'$1').replace(/https?:\/\/[^\/\s)'"]+/g,'').replace(/\d{7,}/g,'#');return s.slice(0,n||40);}
  function clean(p){var o={},n=0,k,v;if(!p||typeof p!=='object')return o;
    for(k in p){if(!p.hasOwnProperty(k)||n>=8)continue;v=p[k];
      if(typeof v==='number'){if(!isFinite(v))continue;v=Math.round(v*100)/100;}
      else if(typeof v==='boolean')v=v?1:0;else if(typeof v==='string')v=scrub(v);else continue;
      o[String(k).slice(0,12)]=v;n++;}return o;}
  function device(){var ua=navigator.userAgent||'',w=Math.round(window.innerWidth||0),h=Math.round(window.innerHeight||0),
      os=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1)?'ios':/Android/.test(ua)?'android':/Windows/.test(ua)?'win':/Mac OS X/.test(ua)?'mac':/Linux|CrOS/.test(ua)?'linux':'other',
      touch=('ontouchstart' in window)||navigator.maxTouchPoints>0,m=Math.min(w,h);
    var cv=/Chrome\/(\d+)/.exec(ua),sv=/Version\/(\d+)[.\d]* (Mobile\/\S+ )?Safari/.exec(ua);
    return {os:os,dv:touch?(m<600?'m':'t'):'d',sw:Math.round(w/20)*20,sh:Math.round(h/20)*20,
      wv:/; wv\)|VKAndroidApp|com\.vkontakte/.test(ua)||(os==='ios'&&!/Safari\//.test(ua))?1:0,
      br:cv?'c'+cv[1]:sv?'s'+sv[1]:/Firefox\/(\d+)/.test(ua)?'f'+/Firefox\/(\d+)/.exec(ua)[1]:'?'};}
  // v1.6: память (ГБ, только Chrome/Android) и число ядер — в start
  function hw(p){try{var m=+navigator.deviceMemory,c=+navigator.hardwareConcurrency;if(m>0)p.mem=m;if(c>0)p.cpu=Math.min(64,Math.round(c));}catch(e){}return p;}
  // v1.6: STAT.slow('t:map',420,{mk:'…'}) — медленный переход между экранами (≥300 мс), не больше SLMAX за сеанс
  function slow(sc,ms,o){if(!on||!(ms>=300)||slN>=SLMAX)return;slN++;var p={sc:String(sc||'').slice(0,24),ms:Math.round(ms)},k;for(k in o||{})if(p[k]===undefined)p[k]=o[k];ev('slow',p);}
  function saveSt(){if(O.S){O.S.stc={c:st.c,n:st.n,d:st.d};}ls('stat-'+G,JSON.stringify(st));}

  /* STAT.init({g:'gastronom', gv:'v16', plat:PLAT, lang:LANG, url:STAT_URL, now:nowMs, S:S, rate:1}) — README.
     url пустой → модуль молчит. Боевой адрес на маке/LAN/file:// или в автомате (webdriver, HeadlessChrome) обнуляется (_dbg().cut);
     ?stat=dev на localhost — журнал в консоль и window.__stat без отправки. Площадка yandex на *.github.io пишется как p:'web',
     vk в Одноклассниках (vk_client=ok) — как p:'ok' (игра по-прежнему передаёт plat:PLAT, модуль различает сам). */
  var first=false,hooked=false,cut='',lnk={};
  function locH(h){return /^(localhost|127\.\d+\.\d+\.\d+|\[::1\]|0\.0\.0\.0|)$|\.localhost$|\.local$|\.test$|^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(String(h||''));}
  function locU(u){var m=/^https?:\/\/(\[[^\]]*\]|[^\/:?#]+)/i.exec(u);return !!m&&locH(m[1]);}
  function init(o){O=o||{};O.url=String(O.url||'');G=String(O.g||'game').slice(0,16);t0=Date.now();actT=t0;
    cut='';if(/^https?:/i.test(O.url)&&!locU(O.url)){var wd=false;try{wd=navigator.webdriver===true||/HeadlessChrome|PhantomJS|Puppeteer|Playwright/.test(navigator.userAgent||'');}catch(e){}
      cut=wd?'wd':location.protocol==='file:'?'file':locH(location.hostname)?'local':'';if(cut)O.url='';}
    U2=O.url?String(O.url2!==undefined?O.url2:/^https?:\/\/functions\.yandexcloud\.net\//i.test(O.url)?FB:''):'';
    dev=!O.url&&(O.dev===true||(/[?&]stat=dev/.test(location.search)&&/^(localhost|127\.0\.0\.1|\[::1\])$|\.localhost$|\.test$/.test(location.hostname)));
    var s=jp(ls('stat-'+G))||{},c=O.S&&O.S.stc||{};
    st={c:+s.c||+c.c||0,n:Math.max(+s.n||0,+c.n||0),d:Math.max(+s.d||0,+c.d||0)};
    var today=dk(now());first=!st.c;if(first)st.c=today;st.n++;srv=ls('stat-srv')==='2';
    if(!O.url&&!dev){on=false;window.__se=[];saveSt();return;}          // адреса нет — молчим
    if(!enabled()||Math.random()>=(typeof O.rate==='number'?O.rate:1)){on=false;ls('stat-q-'+G,null);if(!enabled())ls('stat-di-'+G,null);saveSt();return;}
    start();}
  function start(){var d=device(),i,x,se=window.__se;on=true;sk=rnd();seq=0;
    // Одноклассники: та же VK-сборка, запущенная с vk_client=ok (vk_platform — с хвостом _ok; на маке ?vk=1&ok=1) → площадка p:'ok',
    // а vp — без хвоста (mobile_android_ok не влезает в 16 знаков; значения те же, что в VK: desktop_web, mobile_android, mobile_iphone, mobile_web)
    var okp=/[?&](vk_client=ok|vk_platform=[a-z_]*_ok|ok=1)(&|$)/.test(location.search),own=ownMark();lnk={own:own};
    hdr={v:V,sv:SV,g:G,gv:String(O.gv||'').slice(0,20),p:String(O.plat==='yandex'&&/\.github\.io$/.test(location.hostname)?'web':O.plat==='vk'&&okp?'ok':O.plat||'').slice(0,8),l:String(O.lang||'').slice(0,4),
      vp:scrub(qp('vk_platform').replace(/_ok$/,''),16),src:own?'own':okp?okSrc():scrub(qp('vk_ref'),32),os:d.os,dv:d.dv,wv:d.wv,br:d.br,sw:d.sw,sh:d.sh,sk:sk};
    pend=dev&&!O.url?[]:jp(ls('stat-q-'+G))||[];if(!(pend instanceof Array))pend=[]; // журнал мака очередь не трогает
    // start ждёт STAT.progress() (поля pl, cn, bt), но не дольше 3 с; события до него встанут после
    sP=['start',sec(),hw({sn:st.n,f:first?1:0,ld:Math.round(window.performance&&performance.now?performance.now():0)})];slN=0;
    if(prog)rel();else sTm=setTimeout(rel,3000);
    dayMark();saveSt();
    if(se&&se.length){for(i=0;i<se.length;i++){x=se[i];if(x&&x[0]===2)res(x[1],x[2]);else if(x)err(x[1],x[2],x[3],0,{e:1});}}window.__se=[];
    if(!hooked){hooked=true;
      window.addEventListener('error',function(e){var x=e&&e.target;if(x&&x!==window&&x.tagName){res(x.src||x.href||'',x.tagName);return;}
        err(e&&e.message,e&&e.filename,e&&e.lineno,e&&e.colno);},true);
      window.addEventListener('unhandledrejection',function(e){var r=e&&e.reason;err('promise: '+(r&&r.message||r),r&&r.stack?String(r.stack).split('\n')[1]:'');});
      document.addEventListener('visibilitychange',function(){document.visibilityState==='hidden'?hide():show();});
      window.addEventListener('pagehide',hide);
      window.addEventListener('blur',function(){fBrk();});window.addEventListener('focus',function(){fBrk();});
      var ts=['pointerdown','touchstart','keydown'];for(i=0;i<3;i++)document.addEventListener(ts[i],tap,{capture:true,passive:true});
      timer=setInterval(function(){if(on&&vis&&(Q.length||pend.length))flush();},FLUSH*1000);}
    setTimeout(flush,5000); // старое неотправленное + первые шаги — быстро (воронка первой минуты)
  }
  function rel(){if(!sP)return;clearTimeout(sTm);var e=sP,k;sP=null;if(prog)for(k in prog)e[2][k]=prog[k];e[2]=clean(e[2]);Q.unshift(e);log(e);
    if(cfgO||hasAb())cfg();}
  function log(e){if(dev){try{(window.__stat=window.__stat||[]).push(e);if(window.console)console.log('[STAT]',e[0],JSON.stringify(e[2]));}catch(x){}}}
  // «зашёл сегодня» — раз в календарный день, dn = дней с установки (по дню устройства/сервера игры)
  // v1.9: в day — di (случайный код устройства этой игры, для возврата по источнику) и own:1 на устройстве с меткой «свой»
  function dayMark(){var t=dk(now());if(st.d===t)return;st.d=t;var p={dn:Math.max(0,ddiff(st.c,t)),sn:st.n},di=devId();if(di)p.di=di;
    if(lnk.own)p.own=1;ev('day',p);saveSt();}
  function ev(n,p){if(!on)return;var e=[String(n).slice(0,16),sec(),clean(p)];Q.push(e);log(e);
    if(e[0]==='ready'&&!rdT)rdT=Date.now();
    if(Q.length>=MAXQ)flush();}
  function onceEv(n,p){if(once[n])return;once[n]=1;ev(n,p);}

  // --- вход: STAT.progress({pl:уровень, cn:монеты, bt:1}) — после загрузки сохранения; STAT.bal(n) — баланс монет (в pause → cb) ---
  function progress(o){o=o||{};prog={};if(o.pl!==undefined)prog.pl=+o.pl||0;if(o.cn!==undefined){prog.cn=+o.cn||0;if(cb===undefined)cb=prog.cn;}
    if(o.bt!==undefined)prog.bt=o.bt?1:0;rel();}
  function bal(n){if(typeof n==='number'&&isFinite(n))cb=n;}
  // v1.4: STAT.pl(n) — прогресс изменился (уровень пройден и т. п.): событий не шлёт, уходит полем pl в pause и в start следующего сеанса
  function setPl(n){n=+n;if(!isFinite(n))return;prog=prog||{};prog.pl=n;}

  // --- уровни: STAT.lvl(5,'daily',{n:3}) в начале, STAT.use('hint') по ходу, STAT.end('win',{st:3}) в конце; STAT.move() — каждый ход ---
  function lvlStart(l,m,x){if(lvl)lvlEnd('quit');lvl={l:l,m:m||'',t:Date.now(),h:0,u:0,x:{}};var p={l:l},k,n=0;if(m)p.m=m;
    if(x)for(k in x)if(x.hasOwnProperty(k)&&n++<3)p[k]=x[k];ev('lvl',p);}
  function use(k,n){if(lvl){if(k==='hint')lvl.h+=n||1;else if(k==='undo')lvl.u+=n||1;else lvl.x[k]=(lvl.x[k]||0)+(n||1);}}
  function lvlEnd(r,p){if(!lvl)return;var o={l:lvl.l,r:r,s:Math.round((Date.now()-lvl.t)/1000)},k;if(lvl.m)o.m=lvl.m;if(lvl.h)o.h=lvl.h;if(lvl.u)o.u=lvl.u;
    if(r==='quit'&&mvT)o.idle=idle();for(k in p||{})if(p.hasOwnProperty(k))o[k]=p[k];lvl=null;ev('end',o);}
  function screen(n){if(n===scr)return;scr=String(n).slice(0,16);if(!once['s_'+scr]){once['s_'+scr]=1;ev('scr',{n:scr});}}
  function move(){mvT=Date.now();}
  function idle(){return Math.round((Date.now()-mvT)/1000);}

  /* --- реклама: STAT.place('hint') у кнопки; STAT.adReq('rew'|'int') прямо перед вызовом SDK; STAT.ad(f, r, код) — итог (поле ms — от adReq).
     Место живёт до итога (r не 'show'/'hold'). STAT.ad('rew','hold') — нажали по погасшей кнопке; STAT.offer(p) — кнопку показали:
     оба не чаще раза в 20 с на место, поле n — сколько набежало. STAT.ad('int','none','cap'|'gap'|'nosdk'|'nofill') — межэкранная не показана. --- */
  var place='';
  function setPlace(p){place=String(p||'').slice(0,16);}
  function adReq(f){aR[f]=Date.now();fBrk(2e5);}
  function thrN(k,n,p){var x=thr[k]||(thr[k]={c:0,t:0}),t=Date.now();x.c++;x.n=n;x.p=p;if(t-x.t>=THR){x.t=t;thrOut(x);}}
  function thrOut(x){if(!x.c)return;x.p.n=x.c;x.c=0;ev(x.n,x.p);}
  function ad(f,r,code,x){var p={f:f,r:r,p:f==='int'?'int':(place||'?')},k;if(code!==undefined&&code!==null&&code!=='')p.c=scrub(code,24);
    if(x)for(k in x)if(x[k]!==undefined&&x[k]!==null&&p[k]===undefined)p[k]=x[k]; /* 4-й параметр — свои поля итога, напр. {pr:1} «ролик был готов к нажатию» */
    if(r==='hold'){thrN('h'+p.p,'ad',p);return;}
    fX=0;fBrk(r==='show'?2e5:1000); /* плавность: пока идёт реклама (и секунду после итога) кадры не меряем */
    if(aR[f]){p.ms=Date.now()-aR[f];aR[f]=0;}ev('ad',p);if(f!=='int'&&r!=='show')place='';}
  function offer(p){p=String(p).slice(0,13);thrN('o'+p,'of_'+p,{p:p});}
  function adChk(f,ok){var x=aC[f]||(aC[f]={y:0,n:0});x[ok?'y':'n']++;}
  // --- монеты: STAT.earn('lvl'|'ad'|'gift'|'chest'|'buy'|'quest'|'mg'|'fin'|'bet'|'v3p'|'don'|'story'|'oth', n) — сводка earn при сворачивании ---
  function earn(s,n){if(!(n>0))return;s=/^(lvl|ad|gift|chest|buy|quest|mg|fin|bet|v3p|don|story)$/.test(s)?s:'oth';eS=eS||{};eS[s]=(eS[s]||0)+n;}
  // --- опыты: STAT.ab('fr1',2) → 'A'|'B' (после init; вариант хранится на устройстве, наружу — только имя и буква в cfg).
  //     nw=true — только новичкам (первый запуск), остальным '' ; STAT.cfg({th, snd, calm}) — настройки сеанса → событие cfg ---
  function ab(id,n,nw){id=String(id).toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,8);n=Math.max(2,Math.min(26,n|0||2));
    var k='stat-ab-'+G+'-'+id,v=abs[id]||ls(k)||'';if(!/^([A-Z]|-)$/.test(v)){v=nw&&!first?'-':String.fromCharCode(65+Math.floor(Math.random()*n));ls(k,v);}
    abs[id]=v;return v==='-'?'':v;}
  function hasAb(){for(var k in abs)if(abs[k]!=='-')return true;return false;}
  function cfg(o){var k,a=[],p;if(o){cfgO=cfgO||{};for(k in o)if(/^(th|snd|calm)$/.test(k))cfgO[k]=o[k];}
    if(!on||sP||cfgS)return;cfgS=1;for(k in abs)if(abs[k]!=='-')a.push(k+':'+abs[k]);p={};if(a.length)p.ab=a.join(',');
    for(k in cfgO||{})p[k]=cfgO[k];p.lg=String(O.lang||'');ev('cfg',p);}

  // --- первое нажатие: act {ms} от ready (без ready — от начала сеанса, при сворачивании, nr:1) ---
  function tap(){if(acted||!on)return;var t=Date.now();if(!rdT){pre++;if(!tp)tp=t;return;}acted=1;var p={ms:t-rdT};if(pre)p.pre=pre;ev('act',p);}
  /* --- плавность: STAT.frame() раз за кадр игрового цикла → perf {fps (медиана), lo (худшая секунда), hg (подвисаний > 1 с), jk (рывков > 0,25 с), s (секунд замера), v:2}.
     v:2 (05.10): игра своим вызовом только говорит «я сейчас рисую» (fL). Модуль сам ведёт цепочку кадров браузера (ftick) и меряет промежутки
     между НИМИ. Промежуток идёт в счёт, только если игра звала frame() прямо перед ним (не раньше FGR мс до его начала) — то есть ждала кадр.
     Игра перестала звать (пауза, окно, спящий цикл) → цепочка гаснет, после возобновления первый промежуток не считается: пауза — не подвисание.
     Помехи (fX): сворачивание/возврат, потеря/возврат фокуса (системные окна поверх игры), реклама от adReq/ad('show') до итога + 1 с — промежутки с ними
     выбрасываются. Старый счёт (до 05.10, без v) мерил разрыв между вызовами игры и принимал её паузы за подвисания — его hg и lo не верить. --- */
  function frame(){fL=Date.now();if(!fR&&on&&window.requestAnimationFrame){fR=1;requestAnimationFrame(ftick);}}
  function ftick(){var t=Date.now(),d=t-fP,ok=fP>0&&fL>=fP-FGR&&fX<fP&&vis&&d>=0&&d<=5000;fR=0;
    if(t-fL>FGR&&!ok){fP=0;return;}                 // игра кадров не просит — серия кончилась
    fP=t;fR=1;requestAnimationFrame(ftick);if(!ok)return;
    fN++;fC++;fA+=d;if(d>1000)fHg++;if(d>250)fJ++;
    if(fA>=1000){d=Math.min(240,Math.round(fC*1000/fA));fH[d]=(fH[d]||0)+1;if(d<fLo)fLo=d;fA=0;fC=0;}}
  function fBrk(ms){var t=Date.now()+(ms||0);if(t>fX)fX=t;}   // помеха: промежутки кадров до этой минуты не считаем
  function perf(){var i,s=0,h=0;if(pfS||fN<300)return;for(i=0;i<=240;i++)s+=fH[i]||0;if(!s)return;pfS=1;for(i=0;i<=240;i++){h+=fH[i]||0;if(h*2>=s)break;}
    ev('perf',{fps:i,lo:fLo,hg:fHg,jk:fJ,s:s,v:2});}

  // --- ошибки JS: не больше MAXERR разных за сеанс, без адресов с параметрами (в них vk_user_id!); x — доп. поля (e:1 — до запуска) ---
  function err(m,src,ln,col,x){if(!on||errN>=MAXERR)return;m=scrub(m||'?',120);src=scrub(String(src||'').replace(/[?#].*$/,'').replace(/^.*\//,''),40)+(ln?':'+ln+(col?':'+col:''):'');
    var k=m+'|'+src,p={m:m,s:src,l:lvl?lvl.l:'',sc:scr};if(errSeen[k])return;errSeen[k]=1;errN++;lastErr=m;if(x&&x.e)p.e=x.e;ev('err',p);if(!sP)flush();}
  // незагрузившийся файл → err {e:2, f:имя файла}; SDK Яндекса вне Яндекса — не ошибка
  function res(u,tag){u=String(u||'');if(!on||resN>=MAXERR||(/\/sdk\.js([?#]|$)/.test(u)&&hdr.p!=='yandex'))return;
    var f=scrub(u.replace(/[?#].*$/,'').replace(/^.*\//,''),40);if(errSeen['f|'+f])return;errSeen['f|'+f]=1;resN++;
    ev('err',{m:'load '+String(tag||'').toLowerCase(),e:2,f:f,sc:scr});}

  /* --- отправка: пачка сначала в очередь pend (localStorage), потом fetch cors. Функция с признаком v2 ({"v":2} / X-Stat: 2) →
     режим «без потерь» (stat-srv=2): удаляем только после 2xx, при сворачивании sendBeacon не удаляет. Без признака (старая 204) —
     как раньше: доставлено сразу, beacon удаляет. Сеть/5xx/429 — повтор (после 3 неудач подряд пауза 90 → 180 → … ≤ 900 с). --- */
  function pack(){var b={},k;for(k in hdr)b[k]=hdr[k];b.dk=dk(now());b.dn=Math.max(0,ddiff(st.c,b.dk));b.sn=st.n;b.q=++seq;b.bd=bdk();b.e=Q.splice(0,MAXB);return b;}
  function bk(b){return b.sk+'.'+b.q;}
  function keep(){var s=JSON.stringify(pend),n=0;while(pend.length&&(pend.length>PMAX||s.length>PBYTES)){pend.shift();n++;s=JSON.stringify(pend);}
    if(n){var L=pend[pend.length-1],e=['lost',sec(),{n:n}];if(L&&L.e.length<MAXB){L.e.push(e);s=JSON.stringify(pend);}else Q.push(e);} // lost — в самую свежую пачку
    if(O.url)ls('stat-q-'+G,pend.length?s:null);}
  function drop(b){for(var i=0;i<pend.length;i++)if(bk(pend[i])===bk(b)){pend.splice(i,1);keep();return;}}
  function got(b,s,mark){if(mark){if(!srv)ls('stat-srv','2');srv=true;nm=0;}else if(s>=200&&s<300&&srv&&++nm>=3){srv=false;ls('stat-srv',null);}
    if(s>=500||s===429||!s)return bad();fails=0;nextT=0;drop(b);flush();}
  function bad(){fails++;if(fails>=3)nextT=Date.now()+Math.min(900,90*Math.pow(2,fails-3))*1000;}
  /* v1.5: запасной адрес. Основной — облако Яндекса; если оно не отвечает (сеть, 5xx, 429) — ТА ЖЕ пачка уходит на свой сервер (U2).
     После сбоя основного 10 минут сразу пробуем запасной первым. Повтор пачки не задваивает (ключ day,g,sk,q,i; INSERT IGNORE). */
  function post(u,s,done){
    try{if(window.fetch){fetch(u,{method:'POST',mode:'cors',body:s,keepalive:s.length<6e4,headers:{'Content-Type':'text/plain'}}).then(function(r){
        var h='';try{h=r.headers.get('X-Stat')||'';}catch(e){}
        return r.text().then(function(x){done(r.status,h==='2'||/"v"\s*:\s*2/.test(x));},function(){done(r.status,h==='2');});},function(){done(0,false);});return;}
      var x=new XMLHttpRequest();x.open('POST',u,true);x.setRequestHeader('Content-Type','text/plain');
      x.onload=function(){done(x.status,/x-stat:\s*2/i.test(x.getAllResponseHeaders()||'')||/"v"\s*:\s*2/.test(x.responseText||''));};x.onerror=function(){done(0,false);};x.send(s);}catch(e){done(0,false);}}
  function urls(){return U2?(pFail&&Date.now()-pFail<6e5?[U2,O.url]:[O.url,U2]):[O.url];}
  function send(b){var s=JSON.stringify(b),k=bk(b),t=Date.now();if(fly[k]&&t-fly[k]<3e4)return;fly[k]=t;
    var L=urls();
    function go(i){post(L[i],s,function(c,mark){
      var okc=c>=200&&c<300;
      if(L[i]===O.url){if(okc){pFail=0;pOk=1;}else if(c>=500||c===429||!c)pFail=Date.now();}
      if(!okc&&(c>=500||c===429||!c)&&i+1<L.length)return go(i+1);
      delete fly[k];got(b,c,mark);});}
    go(0);}
  function flush(){if(!on||sP)return;while(Q.length)pend.push(pack());keep();
    if(dev&&!O.url){pend=[];keep();return;}
    if(navigator.onLine===false||!pend.length||Date.now()<nextT)return;send(pend[0]);}
  // v1.6: адрес для sendBeacon — запасной, пока основной в этом сеансе ни разу не ответил «ОК» или падал последние 10 мин
  function bUrl(){return U2&&(!pOk||(pFail&&Date.now()-pFail<6e5))?U2:O.url;}
  function beacon(){var i,b,ok,left=[];if(dev&&!O.url){pend=[];keep();return;}if(navigator.onLine===false)return;
    for(i=0;i<pend.length;i++){b=pend[i];ok=false;try{ok=!!(navigator.sendBeacon&&navigator.sendBeacon(bUrl(),JSON.stringify(b)));}catch(e){}
      if(!ok||srv)left.push(b);}
    pend=left;keep();if(pend.length&&!srv)send(pend[0]);}
  function hide(){if(!on||!vis)return;vis=false;act+=Date.now()-actT;hideT=Date.now();fP=0;fBrk();rel();var k,p={d:actSec()};
    for(k in thr)thrOut(thr[k]);if(eS){ev('earn',eS);eS=null;}for(k in aC){if(aC[k].y||aC[k].n)ev('adchk',{f:k,y:aC[k].y,n:aC[k].n});aC[k]={y:0,n:0};}
    perf();if(!acted&&tp&&!rdT){acted=1;ev('act',{ms:tp-t0,nr:1});}
    if(lvl)p.l=lvl.l;if(scr)p.sc=scr;if(cb!==undefined)p.cb=cb;if(mvT)p.idle=idle();if(prog&&prog.pl!==undefined)p.pl=prog.pl;ev('pause',p);
    while(Q.length)pend.push(pack());keep();beacon();}
  function show(){if(!on||vis)return;vis=true;actT=Date.now();fBrk();
    if(Date.now()-hideT>SESS_GAP){ // долго не было — новый сеанс (новый ключ, счётчик сеансов +1)
      if(lvl)lvl=null;once={};errN=0;resN=0;errSeen={};mvT=0;sk=rnd();hdr.sk=sk;seq=0;t0=Date.now();act=0;st.n++;saveSt();cfgS=0;
      var p=hw({sn:st.n,f:0,r:1}),k;slN=0;for(k in prog||{})p[k]=prog[k];if(cb!==undefined)p.cn=cb;ev('start',p);if(cfgO||hasAb())cfg();}
    dayMark();}

  // облако игры: в mergeSave — STAT.merge(d.stc): раньше установлен, больше сеансов
  function merge(c){if(!c||typeof c!=='object')return;if(+c.c&&(!st.c||+c.c<st.c))st.c=+c.c;if(+c.n>st.n)st.n=+c.n;if(+c.d>st.d)st.d=+c.d;saveSt();}
  // --- переключатель «Анонимная статистика» для ⚙ (по умолчанию ВКЛ.; выбор — на устройстве, localStorage 'stat-off') ---
  function tx(ru,en){return typeof LANG!=='undefined'&&LANG==='en'?en:ru;}
  function enabled(){return ls('stat-off')!=='1';}
  function available(){return !!(O.url||dev);}          // адреса нет — строку в ⚙ не показываем
  function setEnabled(v){if(v){ls('stat-off',null);if(!on&&available())start();}
    else{ls('stat-off','1');Q=[];pend=[];sP=null;clearTimeout(sTm);ls('stat-q-'+G,null);ls('stat-di-'+G,null);on=false;}}
  function optOut(v){setEnabled(!v);}
  function label(){return tx('📊 Анонимная статистика: ','📊 Anonymous statistics: ')+(enabled()?tx('вкл','on'):tx('выкл','off'));}
  function note(){return tx('Уровни, ошибки и нажатия кнопок — без имени, ID и IP. Помогает делать игру лучше.',
    'Levels, errors and button taps — no name, ID or IP. Helps us improve the game.');}
  function toggle(){setEnabled(!enabled());return label();}
  return {v:SV,init:init,enabled:enabled,available:available,setEnabled:setEnabled,label:label,note:note,toggle:toggle,ev:ev,once:onceEv,lvl:lvlStart,use:use,end:lvlEnd,screen:screen,
    place:setPlace,ad:ad,adReq:adReq,offer:offer,adChk:adChk,err:err,flush:function(){rel();flush();},merge:merge,optOut:optOut,
    progress:progress,pl:setPl,bal:bal,move:move,earn:earn,frame:frame,ab:ab,cfg:cfg,slow:slow,
    _dbg:function(){return {on:on,dev:dev,cut:cut,Q:Q,pend:pend,st:st,hdr:hdr,lvl:lvl,lastErr:lastErr,srv:srv,nm:nm,fails:fails,nextT:nextT,sP:!!sP,cb:cb,fN:fN,fHg:fHg,fJ:fJ,pl:place,own:!!lnk.own,di:ls('stat-di-'+G)};}};
})();
/*/STAT*/
// STAT — своя ОБЕЗЛИЧЕННАЯ статистика (hobby-analytics/stat): без vk_user_id, IP и постоянного номера; выключатель — ⚙ «Анонимная статистика».
// Адрес боевой; на маке/LAN/в headless модуль молчит сам (03.10). ?stat=dev на localhost — журнал [STAT] в консоль без отправки.
// S: облако ЗАМЕНЯЕТ объект S (mergeSave) — модулю даём «окно» в текущий S (отметки stc всегда пишутся в живое сохранение)
const STAT_URL='https://functions.yandexcloud.net/d4efqgmii6honbajplim?op=ev',STAT_FB='https://stat.assortiz.ru/ev'; /* bb2 (13.10): облако Яндекса лежит с 11.10 → свой сервер ПЕРВЫМ, облако — запасным. Вернуть как было: url:STAT_URL и убрать url2 */
STAT.init({g:'bogatyr',gv:'v27.8-123113',plat:PLAT,lang:LANG,url:STAT_FB,url2:STAT_URL,now:()=>nowMs(),S:{get stc(){return S.stc;},set stc(v){S.stc=v;}}});
// STAT v1.2 (04.10): ern — откуда золото (lvl поход, ad ролик, gift подарок/вход, chest сундук дня, buy покупка, quest задания/достижения, oth казна и прочее);
// statProg — прогресс на входе (pl: пройдено глав, cn: золото, bt: облако хоть раз отдало сохранение — метка устройства bogatyr-cl) + cfg; после облака, не позже 2,5 с
function ern(s,n){cloudNow=1;n=Math.round(n);if(n>0)STAT.earn(s,n);}
let statPr=false;
function statProg(cl){if(cl)try{localStorage.setItem('bogatyr-cl'+AK.s,'1');}catch(e){}if(statPr)return;statPr=true;let bt=0;try{bt=localStorage.getItem('bogatyr-cl'+AK.s)?1:0;}catch(e){}
  STAT.progress({pl:Object.keys(S.done||{}).length,cn:Math.floor(S.gold||0),bt:bt});STAT.bal(Math.floor(S.gold||0));
  const c={snd:S.sound?1:0,calm:S.calm?1:0};try{if(window.LOOK&&LOOK.cur)c.th=String(LOOK.cur());}catch(e){}STAT.cfg(c);statPrg();}
setTimeout(()=>statProg(0),2500);
/* upd0910 (STAT v1.4): STAT.pl — пройдено глав сейчас (уходит в pause/start); prg — прокачка одним событием (02-dash-progress.md):
   p сила богатыря (powerNow), r Σ званий, a Σ оружейной, f Σ кузни, v Σ деревни, h открыто богатырей. Сразу после progress, после похода/трат — только если изменилось, и в новом сеансе (после 30 мин в фоне) */
function statSum(o){let n=0;for(const k in o||{})n+=+o[k]||0;return n;}
let statPrgK='',statHidT=0;
function statPrg(){if(typeof vkmCheck==='function')vkmCheck(); /* миссии VK (js/vkm-chk.js) */
  try{STAT.pl(Object.keys(S.done||{}).length);if(!statPr)return;const o={p:typeof powerNow==='function'?powerNow():0,r:statSum(S.rank),a:statSum(S.armory),f:statSum(S.forge),v:statSum(S.village),h:HEROES.filter(heroOpen).length},k=JSON.stringify(o);
  if(k===statPrgK)return;statPrgK=k;STAT.ev('prg',o);}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.hidden){statHidT=Date.now();return;}if(statPr&&statHidT&&Date.now()-statHidT>30*60e3){statPrgK='';statPrg();}});
/* 27.12, VK: сколько золота было при последней сверке с облаком — помним и после закрытия: заработанное без сети не пропадает.
   t — отметка сохранения: играла другая версия (она о записи не знает) — не верим, считаем по-старому. y — своя запись, ответа на которую не дождались: облако её уже держит */
const CBKEY='bogatyr-cb'+AK.s,CB0=(()=>{try{const c=PLAT==='vk'&&JSON.parse(localStorage.getItem(CBKEY));return c&&c.t===S.ts&&isFinite(c.b)&&!BOOT.fresh?c:null;}catch(e){return null;}})();
function cbSave(){if(PLAT!=='vk'||BOOT.fresh)return;try{localStorage.setItem(CBKEY,JSON.stringify({t:S.ts,b:cloudBase}));}catch(e){}}
let loginMerge=false,cloudBase=BOOT.fresh?0:CB0?+CB0.b:S.gold||0,cloudReady=false,cloudPending=null,cloudT=0,cloudLast=0,cloudBusy=false;
/* v27.7: СЧЁТ ЗОЛОТА ПО УСТРОЙСТВАМ. Раньше: «облако + заработанное здесь с последней сверки» — два телефона, писавшие разом, теряли заработок и купленное за голоса.
   Золото = L + счётчики в S.stats (ключи с «~»): ~a<устройство> заработано, ~m<устройство> потрачено, ~o<заказ> золото заказа, ~l<заказ> заказ выдан вещью (его золото не считаем), ~p<заказ> доплата к нему золотом, ~b<товар> разовый бонус, ~k<строка> её золото уже в остатке устройства, где заказ выдала прежняя версия, ~d<…> прощённый долг.
   Все только растут, а S.stats и прежние версии сливают по максимуму: порядок и повтор слияний не важны, один заказ на двух телефонах — одна строка.
   L — что насчитали прежние версии: S.gz={s:метка записи, L:[золото, время, строки, чьё золото в нём уже есть]}; gz.s не равно ts — писала прежняя версия, L считаем заново. Пока облако ни разу не слито, gz нет: своё — всё сверх cloudBase */
const LDG=(()=>{const IDK='bogatyr-did'+AK.s,me=Math.random().toString(36).slice(2,8),r2=x=>Math.round((+x||0)*100)/100,ob=v=>!!v&&typeof v==='object'&&!Array.isArray(v),newId=()=>'x'+Math.random().toString(36).slice(2,8);
  let id='',p0=[0,0],loc=false,hzG=null; // hzG — золото записи v27.6, о которой неизвестно, легла ли она: поверх уже чужая
  const own=n=>{id=n;try{localStorage.setItem(IDK,id+':'+me);}catch(e){}},snap=()=>{p0=[+S.stats['~a'+id]||0,+S.stats['~m'+id]||0];};
  const val=(t,K)=>{let v=0;const no=q=>t['~k'+q]||Array.isArray(K)&&K.indexOf(q)>=0;if(ob(t))for(const k in t)if(k[0]==='~'){const c=k[1],n=+t[k]||0;if(c==='k'||(c==='o'||c==='p'||c==='b')&&no((c==='p'?'o':c)+k.slice(2)))continue;if(c==='m'||c==='p')v-=n;else if(c!=='l'&&!(c==='o'&&t['~l'+k.slice(2)]))v+=n;}return r2(v);};
  /* заказ или бонус выдала прежняя версия — его золото уже лежит в общем числе, и строка того же заказа с другого телефона не считается второй раз. Лежит в L — список L[2] (выбрали другое L — список другой);
     лежит в остатке этого устройства (~a) — метка ~k. rk — покупки сохранения x, для которых в счёте D нет строки */
  const rk=(x,D)=>{const K=(Array.isArray(x.payV)?x.payV:[]).filter(o=>!/^x:/.test(o)).map(o=>'o'+o).concat((Array.isArray(x.payT)?x.payT:[]).map(t=>'o'+tok(t)));if(ob(x.buyB))for(const k in x.buyB)if(x.buyB[k])K.push('b'+k);
    return K.filter(k=>!D['~'+k]&&!(k[0]==='o'&&D['~l'+k.slice(1)]));},uni=(a,b)=>[...new Set((Array.isArray(a)?a:[]).concat(b||[]))];
  let k0=[]; // L[2] сохранения, поверх которого играла v27.6
  const gzOk=o=>ob(o.gz)&&Array.isArray(o.gz.L)&&isFinite(o.gz.L[0]);
  const add=x=>{let q='';try{q=localStorage.getItem(IDK)||'';}catch(e){}if(q&&q!==id+':'+me){own(newId());p0=[0,0];} /* игру открыли ещё раз на этом же устройстве — своё дальше пишем под новым именем */
    const k=(x>0?'~a':'~m')+id;S.stats[k]=r2((+S.stats[k]||0)+Math.abs(x));};
  function mark(){if(!S.gz||typeof S.gold!=='number'||!isFinite(S.gold))return;const x=r2(S.gold-S.gz.L[0]-val(S.stats,S.gz.L[2]));if(x)add(x);S.gz.s=S.ts;}
  function first(){if(!S.gz){S.gz={s:0,L:[r2(cloudBase-val(S.stats,k0)),0,k0]};mark();}} // первая встреча с облаком: сверенное раньше — L, остальное — это устройство
  {let q='';try{q=(localStorage.getItem(IDK)||'').split(':')[0];}catch(e){}own(q&&!BOOT.fresh?q:newId());snap();
    if(S.gz&&(!gzOk(S)||S.gz.s!==S.ts)){k0=gzOk(S)?uni(S.gz.L[2]):[];if(CB0)delete S.gz;else{k0=uni(k0,rk(S,ob(S.stats)?S.stats:{}));S.gz={s:S.ts,L:[r2(S.gold-val(S.stats,k0)),S.ts,k0]};}loc=!CB0;} // после v27.7 здесь играла прежняя версия: v27.6 помнит, сколько уже в облаке (CB0), — остальное своё; v27.5 не помнит
    if(BOOT.fresh&&!S.gz)S.gz={s:0,L:[0,0]};}
  /* облако d перед слиянием → L итога */
  function take(d,prev){if(loginMerge){for(const k in S.stats)if(k[0]==='~')delete S.stats[k];delete S.gz;cloudBase=S.gold;own(newId());} // вход в аккаунт Яндекса: счёт — аккаунта, больше из двух золот возьмёт mergeProgress
    const D=ob(d.stats)?d.stats:{},V=Array.isArray(d.payV)?d.payV:[];
    if(!S.gz){ // первый вход после прежней версии. Легла ли её последняя запись: нет в облаке хоть одного нашего заказа — не легла
      if(hzG!==null&&(Array.isArray(S.payV)?S.payV:[]).every(o=>V.indexOf(o)>=0)&&(S.gold!==hzG||(+d.runs||0)>=(+S.runs||0)&&(+d.kills||0)>=(+S.kills||0)))cloudBase=hzG;
      if(!ob(S.stats))S.stats={};const syn=gzOk(d)&&d.gz.s===d.ts?uni(d.gz.L[2]):rk(d,D);for(const k of rk(S,S.stats))if(syn.indexOf(k)<0)S.stats['~k'+k]=1;} // уже в облаке — оно в L, иначе в своём остатке
    hzG=null;first();mark();const a='~a'+id,m='~m'+id;
    if((+D[a]||0)>(+S.stats[a]||0)||(+D[m]||0)>(+S.stats[m]||0)){const x=r2((+S.stats[a]||0)-p0[0]),y=r2((+S.stats[m]||0)-p0[1]);S.stats[a]=p0[0];S.stats[m]=p0[1];own(newId());if(x)S.stats['~a'+id]=x;if(y)S.stats['~m'+id]=y;} // под нашим именем пишет ещё кто-то (копия): своё за этот заход — под новым
    const M=S.gz.L;if(gzOk(d)&&d.gz.s===d.ts)return (+d.gz.L[1]||0)>M[1]?[r2(d.gz.L[0]),+d.gz.L[1],uni(d.gz.L[2])]:M;
    if((loc||prev)&&M[1]>+d.ts)return M;const kd=gzOk(d)?uni(d.gz.L[2]):[],v=r2((+d.gold||0)-val(D,kd)),K=uni(kd,rk(d,D)); // писала прежняя версия
    return v===M[0]&&K.every(k=>uni(M[2]).indexOf(k)>=0)?[v,M[1]||+d.ts||1,uni(M[2])]:[v,Math.max(+d.ts||1,M[1]+1),K];}
  function tok(t){let h=5381;t=String(t);for(let i=0;i<t.length;i++)h=Math.imul(h,33)^t.charCodeAt(i);return 'y'+(h>>>0).toString(36);}
  /* золото итога; потратили на двух телефонах больше, чем было, — долг прощаем одной строкой: на обоих она одинаковая */
  function sum(o,L){let v=r2(L[0]+val(o.stats,L[2]));if(v<0){let h=5381;const q=L[0]+Object.keys(o.stats).filter(k=>k[0]==='~').sort().map(k=>k+o.stats[k]).join();for(let i=0;i<q.length;i++)h=Math.imul(h,33)^q.charCodeAt(i);o.stats['~d'+(h>>>0).toString(36)]=-v;v=0;}return v;}
  function done(L){S.gz={s:S.ts,L};loc=false;snap();}
  /* выдача покупки: золото — строкой заказа (или разового бонуса) */
  function as(key,fn){mark();const g=S.gold;fn();const x=r2(S.gold-g);if(!key)return;if(x>0)S.stats['~'+key]=Math.max(+S.stats['~'+key]||0,x);else if(key[0]==='o'){const o=key.slice(1);S.stats['~l'+o]=1;if(x<0)S.stats['~p'+o]=Math.max(+S.stats['~p'+o]||0,-x);}}
  const has=o=>!!(S.gz&&uni(S.gz.L[2]).indexOf('o'+o)>=0||ob(S.stats)&&(S.stats['~ko'+o]||S.stats['~o'+o]||S.stats['~l'+o]));
  const keeps=(a,b)=>{for(const k in a)if(k[0]==='~'&&!((+b[k]||0)>=a[k]))return false;return true;}; // всё ли из счёта a есть в b
  return {mark,first,take,hz:g=>{hzG=g;},sum,done,as,has,tok,keeps,id:()=>id};})();
/* v27.7 (образец — Оборона v6.7): у VK предел обращений к хранилищу — около 1000 в час на игрока, на всех его устройствах. Держим не больше 700 на два телефона: обычная запись — раз в минуту и реже (по цене записи),
   награда — через 1,5 с, но не чаще раза в 20 с; покупка и сворачивание — сразу. Рядом пишет второй телефон — у каждого половина. Яндекс — лимит 100 записей за 5 мин */
let vkCalls=[],vkTwo=0,vkTill=0,vkErrN=0,vkErrT=0,vkCost=9,vkTot=0,vkTot0=0,cloudNow=0,cloudSoon=0,cloudSeq=0,cloudWait=[];
function vkUsed(){const t=Date.now()-36e5;while(vkCalls.length&&vkCalls[0]<t)vkCalls.shift();return vkCalls.length;}
const vkPair=()=>Date.now()-vkTwo<36e5;
function cloudGap(){return PLAT==='vk'?Math.max(60000,vkCost*36e5/(vkPair()?230:560)):3500;}
// сдержит слово, когда в облако ляжет запись, начатая не раньше этой минуты
function cloudDone(ms){return new Promise((ok,no)=>{const w={n:cloudSeq,ok};cloudWait.push(w);setTimeout(()=>{const i=cloudWait.indexOf(w);if(i>=0)cloudWait.splice(i,1);no(new Error('cloud'));},ms||90000);});}
function save(){if(AK.sw)return;S.ts=Date.now();LDG.mark();STAT.bal(Math.floor(S.gold||0));try{localStorage.setItem(SKEY,JSON.stringify(S));}catch(e){}cbSave();cloudQueue();}
function cloudQueue(){const now=Date.now(),soon=cloudNow&&PLAT==='vk'&&!cloudSoon&&vkUsed()<(vkPair()?170:480);cloudNow=0;if(!cloudReady||cloudPending)return;if(soon&&cloudT){clearTimeout(cloudT);cloudT=0;}if(cloudT)return;
  if(soon)cloudSoon=1;cloudT=setTimeout(cloudSave,Math.max(soon?1500:2000,(soon?20000:cloudGap())-(now-cloudLast),PLAT==='vk'?vkTill-now:0));}
function cloudLater(ms){clearTimeout(cloudT);cloudT=setTimeout(cloudSave,ms);}
function cloudSave(now){clearTimeout(cloudT);cloudT=0;cloudSoon=0;if(!cloudReady||cloudPending)return;now=now===true;
  if(YP){if(cloudBusy&&!now){cloudLater(2000);return;}LDG.mark();const str=JSON.stringify(S),gold=S.gold,n=++cloudSeq,ak0=Date.now();cloudLast=Date.now();
    try{cloudBusy=true;YP.setData(JSON.parse(str),!!now).then(()=>{cloudBase=gold;cloudOk(n,ak0);},()=>{}).then(()=>{cloudBusy=false;});}catch(e){cloudBusy=false;}return;}
  if(PLAT!=='vk'||!VK)return;if(cloudBusy){vkAgain=1;return;}
  const w=Date.now(),cap=vkPair()?290:650;if(w<vkTill&&!(now&&(vkErrN<2||w-vkErrT>30000))){cloudLater(vkTill-w);return;} // хранилище отказывает — ждём, всё лежит на устройстве
  if(vkUsed()+vkCost>cap){cloudLater(Math.max(5000,Math.min(cloudGap(),vkCalls[0]+36e5-w)));return;}
  cloudLast=w;vkRun();}
function cloudOk(n,a){AK.ok(a);for(const x of cloudWait.filter(x=>x.n<n)){cloudWait.splice(cloudWait.indexOf(x),1);x.ok();}}
function cloudFlush(){if(cloudReady&&!cloudPending)cloudSave(true);} // сворачивание — сразу
// слияние: d — облако, L — это устройство; useCloud — настройки брать из облака
const MOD_MG={pet:'petMerge',tro:'troMerge',terem:'tmMerge',slava:'SL_MERGE',zab:'ZAB_MERGE',meta:'META_MERGE',wpn:'wpnMerge'}; // ключ сохранения → слияние его модуля
let goldL=[0,0],vkOldSet=false; // goldL — L итога (LDG.take), vkOldSet — облако прочитано из прошлого набора
function mergeProgress(d,loc,useCloud){const ob=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{},o=Object.assign(freshSave(),JSON.parse(JSON.stringify(loc)));
  if(d.armV!==2){d=Object.assign({},d,{armory:Object.assign({},ob(d.armory)),armL:Object.assign({},ob(d.armL))});armMig(d.armory,d.armL);} // облако старой версии: Оружейная → новые уровни до максимума
  if((ob(loc).armV|0)!==2){o.armory=Object.assign({},ob(o.armory));o.armL=Object.assign({},ob(o.armL));armMig(o.armory,o.armL);}o.armV=2;
  const mx=k=>{const a=Object.assign({},ob(o[k])),b=ob(d[k]);for(const i in b)if(typeof b[i]==='number')a[i]=Math.max(+a[i]||0,b[i]);o[k]=a;};
  for(const k of['forge','village','armory','armL','rank','best','bk','stats'])mx(k);
  for(const k of['done','bought','bossKill','evoSeen','skins','ach','meet','ask','stars','mapSeen'])o[k]=Object.assign({},ob(d[k]),ob(o[k]));
  {const a=ob(o.lairL),b=ob(d.lairL),m={};for(const s in Object.assign({},a,b))if(!o.done[s])m[s]=Math.max(a[s]|0,b[s]|0);o.lairL=m;} /* поблажка Логова: максимум, пройденное — стёрто */
  for(const k of['endBest','runs','kills','bosses','curseMax','eco','gift','tut','nb'])o[k]=Math.max(+o[k]||0,+d[k]||0);
  for(const k in d)if(/^seen\d+$/.test(k)&&d[k])o[k]=1;
  o.afkT=BOOT.fresh?(+d.afkT||o.afkT):Math.max(+o.afkT||0,+d.afkT||0);
  o.gold=LDG.sum(o,goldL); // v27.7: счёт по устройствам
  if(loginMerge){loginMerge=false;o.gold=Math.max(o.gold,Math.round(+loc.gold||0));} // гость вошёл в аккаунт: золото гостя не «пропадает» — берём большее
  const later=(a,b)=>!a?b:!b?a:(b.last>a.last||b.last===a.last&&(b.n||0)>(a.n||0))?b:a;
  o.login=later(ob(o.login).last?o.login:null,ob(d.login).last?d.login:null)||o.login;o.streak=later(ob(o.streak).last?o.streak:null,ob(d.streak).last?d.streak:null)||o.streak;
  const ab=ob(o.afkBoost),db=ob(d.afkBoost);if(db.day&&(!ab.day||db.day>ab.day))o.afkBoost=db;else if(db.day&&db.day===ab.day)o.afkBoost={day:ab.day,n:Math.max(ab.n||0,db.n||0)};
  const aq=ob(o.dq),dq=ob(d.dq);if(dq.day&&Array.isArray(dq.list)){if(!aq.day||dq.day>aq.day)o.dq=dq;else if(dq.day===aq.day&&Array.isArray(aq.list)){
    aq.list.forEach((x,i)=>{const y=dq.list[i];if(y&&y.id===x.id){x.p=Math.max(x.p||0,y.p||0);x.c=Math.max(x.c||0,y.c||0);}});aq.bonus=Math.max(aq.bonus||0,dq.bonus||0);}}
  const ar=ob(o.dr),dr=ob(d.dr);if(dr.day&&(!ar.day||dr.day>ar.day))o.dr=dr;else if(dr.day&&dr.day===ar.day)for(const k of['best','got','runs'])ar[k]=Math.max(ar[k]||0,dr[k]||0); // поход дня
  const aw=ob(o.wk),dw=ob(d.wk);if(dw.w&&(!aw.w||dw.w>aw.w))o.wk=dw;else if(dw.w&&dw.w===aw.w)for(const k of['best','got','runs'])aw[k]=Math.max(aw[k]||0,dw[k]||0);
  if(useCloud)for(const k of['hero','skin','curse','dfc','sound','music','vm','vs','calm','vib','th'])if(k in d)o[k]=d[k];
  if(typeof payMerge==='function')payMerge(d,o); // покупки (js/pay.js): купленное — объединение
  if(typeof TRO_MERGE==='function')TRO_MERGE(d,o); /* трофеи меты */
  if(typeof META_HK==='function')META_HK('MERGE',d,o); /* мета «Подворье»: свои ключи S.yard/S.tro/… — максимум/объединение */
  /* 27.12: питомцы, трофеи, терем, слава, забавы у новичка догружаются ПОСЛЕ слияния, а при обрыве сети могут не приехать вовсе. Раньше их ключи облака терялись и бедное сохранение стирало их в облаке (с v25.1).
     Модуля нет: ключа нет здесь — несём облачный как есть, есть оба — максимум/объединение */
  for(const k in d){if(d[k]==null)continue;if(o[k]==null)o[k]=JSON.parse(JSON.stringify(d[k]));
    else if(MOD_MG[k]&&typeof window[MOD_MG[k]]!=='function'&&typeof BB2==='object'&&BB2.mx)o[k]=BB2.mx(o[k],JSON.parse(JSON.stringify(d[k])));}
  o.ts=Math.max(+o.ts||0,+d.ts||0);return o;}
function mergeSave(d){if(!d||typeof d!=='object'||Array.isArray(d)||!d.ts)return false;
  if(!BOOT.cts)BOOT.cts=+d.ts; // v27.8 (bb2-dar): когда облако писали в прошлый раз — до первой записи этого запуска
  const soc=S.soc;goldL=LDG.take(d,vkOldSet);S=mergeProgress(d,S,BOOT.fresh||d.ts>(S.ts||0));if(soc&&typeof soc==='object'){S.soc=soc;if(typeof SOC!=='undefined')SOC.merge(d.soc);} // «Друзья и игры»: тот же объект (модуль держит ссылку), облако — слиянием
  STAT.merge(d.stc); // статистика: день установки — раньше, сеансов — больше
  fixSave();LDG.done(goldL);cloudBase=+d.gold||0;BOOT.fresh=false;return true;}
// облако прочитано: d — сохранение из облака или null (облако пустое). Во время похода — ждём возврата в меню (cloudApply)
function cloudIn(d){if(typeof G!=='undefined'&&G){cloudPending={d};return;}applyCloud(d);}
function applyCloud(d){cloudPending=null;let changed=false;
  try{changed=mergeSave(d);if(!changed){LDG.first();if(!S.gz.L[1])S.gz.L[1]=S.ts||1;}}catch(e){console.warn('cloud merge',e);return;} // не слилось — в облако не пишем
  loginMerge=false;cloudReady=true;BOOT.fresh=false;save();if(PLAT==='vk')cloudSave(true);try{localStorage.removeItem(FRKEY);localStorage.removeItem('bogatyr-bad'+AK.s);}catch(e){}statProg(d&&d.ts?1:0);if(changed&&typeof onCloud==='function')onCloud();}
function cloudApply(){if(cloudPending&&!(typeof G!=='undefined'&&G))applyCloud(cloudPending.d);}
function withTimeout(p,ms){return Promise.race([p,new Promise((_,no)=>setTimeout(()=>no(new Error('timeout')),ms))]);}
// Яндекс: читаем облако с таймаутом; не вышло — повторяем (3 раза через 10 с, дальше раз в минуту)
async function yCloud(n){if(!ysdk)return;
  try{if(!YP)YP=await withTimeout(ysdk.getPlayer({scopes:false}),10000);if(AK.ya(YP))return;const d=await withTimeout(YP.getData(),10000);cloudIn(d&&d.ts?d:null);}
  catch(e){setTimeout(()=>yCloud(Math.max(0,n-1)),n>0?10000:60000);}}
const YG={
  start(){try{ysdk&&ysdk.features.GameplayAPI&&ysdk.features.GameplayAPI.start();}catch(e){}},
  stop(){try{ysdk&&ysdk.features.GameplayAPI&&ysdk.features.GameplayAPI.stop();}catch(e){}}
};
function loadScript(src,ms){return new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s);setTimeout(no,ms||20000);});}
// ответ VK с ограничением по времени (вне VK мост не отвечает)
function vkSend(method,params,ms){if(/^VKWebAppStorage/.test(method)){vkCalls.push(Date.now());vkTot++;}return Promise.race([window.vkBridge.send(method,params||{}),new Promise((_,no)=>setTimeout(()=>no(new Error('timeout')),ms||4000))]);}
/*SOC*/
/* ===== SOC v2.6 (24.10, решение владельца: сообщество «Игры во дворе» — предложение СО 2-ГО захода и первым в очереди (после уведомлений); НАГРАДА за вступление (п. 2.6.2 разрешает) — настройка SOC.init(…,{grp:{n,c,give}}), один раз на игрока, помним в S.soc.grw (облако); кнопки в ⚙ «📣 Новости двора» и «🔔 Сообщать о новом» (VKWebAppAllowMessagesFromGroup); статистика soc a:'grp' r:'rew', a:'msg' — см. «v2.6» ниже. v2.5 — 15.10: в Одноклассниках «Ещё игры» НЕТ — SOC.list() там пуст, open() сразу false, кнопка «🎲 Игры» прячется сама по SOC.can('more'); причина — VKWebAppOpenApp {app_id:<ID в ОК>, app_is_local:true} в ОК игру не открывает, модерация ОК отклонила Выезд 15.10. v2.4 — 06.10 вечер: уведомления в статистике — день игрока, код ошибки, «включены ли» раз за сеанс; кнопка в ⚙ возвращается, если игрок выключил их в VK; Гастроном в «Ещё игры»; off:'all' действует и в ОК — см. «v2.4» ниже. v2.3 — 06.10: события VK — лента друзей, таблица, миссии: SOC.level/score/mission через свою функцию ?op=vkev; разрешение на уведомления — SOC.ntf и предложение 'ntf'; см. «v2.3» ниже. v2.2 — 04.10: Одноклассники — см. «ОК» ниже; v2.1 — 04.10: итоги в STAT — событие soc; v2 — 29.09.2026; v2 — дружит с REF: «Позвать друзей» = ссылка с #ref): друзья, избранное, «Ещё игры во дворе» — ТОЛЬКО VK с мостом; в Яндексе молчит =====
   Общий модуль для всех игр. Источник — ~/Projects/hobby-analytics/soc/soc.js (правки — только там, потом soc-sync.sh).
   Правила VK (ред. 17.03.2026): 2.6.2 — никаких наград за приглашение/«поделиться»/избранное/экран; за вступление в сообщество — можно
   (с v2.6 даём, если игра передала grp:{n,c,give}; только ВКонтакте); 2.6.3 — само-предложения не в первую сессию, отказ помним, повтор не чаще раза в 30 дней, ≤3 раз.
   Покер (18+) в список не добавлять никогда. 12+ (Дурак, Козёл) — с пометкой «12+».
   Старый синтаксис: без optional chaining и nullish-оператора, без CSS-свойства inset. Нужны из игры: PLAT ('vk'|…), VK (мост после VKWebAppInit или null), vkSend(метод,параметры,мс).
   ОК (Одноклассники; та же игра VK, запущенная с vk_client=ok — модуль узнаёт сам, SOC.isOk): в ОК нет избранного и значка на экран,
   ссылки на vk.com запрещены, группа у нас только ВКонтакте, ID игр в ОК другие. Поэтому в ОК остаётся только «Позвать друзей»
   (окно приглашения с обязательным message), а остальное включается настройками SOC.init: okLink — ссылка на игру в ОК («Поделиться»),
   okGroup — ID группы в ОК («Наше сообщество»), поле ok у игры в GAMES — её ID в ОК (с v2.5 не используется: «Ещё игр» в ОК нет вовсе — переход в другую игру
   там не работает ни на сайте, ни в приложениях; поле оставлено на случай, если ОК даст рабочий способ; вернуть — только с проверкой на живой площадке). */
var SOC=(function(){
  var GROUP=241793582,DAY=864e5,VER=2.6;
  // i — место в спрайте dvor.jpg (по 96 px), g — группа (c карты, p головоломки, s сказка, r спокойные), a — возраст,
  // off — где игры НЕТ в каталоге VK: 'all' — нигде, 'web' — нет на компьютере (desktop_web). Обновлять по platforms.md.
  // ok — ID этой игры в Одноклассниках (vk_ok_app_id). С v2.5 (15.10) в ОК «Ещё игр» нет вообще — поле сейчас не используется.
  // v2.4: off:'all' прячет игру везде, и в ОК тоже (Козёл: номер ОК вписан заранее, показ включится, когда уберём off).
  var GAMES=[
    {id:54791564,t:'Выезд со двора',a:6,i:0,g:'p',ok:512004864050},
    {id:54787973,t:'Баба Зина: слова из букв',a:0,i:1,g:'p',ok:512005727621},
    {id:54791567,t:'Богатырь против нечисти',a:6,i:2,g:'s',ok:512005580574},
    {id:54791569,t:'Тридевятая оборона: защита башен',a:6,i:3,g:'s',ok:512005500650},
    {id:54791634,t:'Гастроном номер 1',a:0,i:4,g:'p',ok:512005037494},
    {id:54792006,t:'Дурак во дворе',a:12,i:5,g:'c',ok:512005141228},
    {id:54792009,t:'Косынка во дворе',a:0,i:6,g:'c',ok:512005597603},
    {id:54792011,t:'Паук на даче',a:0,i:7,g:'c',ok:512005626567},
    {id:54792015,t:'Свободная ячейка в санатории',a:0,i:8,g:'c',ok:512005010476},
    {id:54792674,t:'Козёл во дворе',a:12,i:9,g:'c',off:'all',ok:512005062986},
    {id:54792676,t:'Кирпичики во дворе',a:0,i:10,g:'p',ok:512005552366},
    {id:54794412,t:'Рыбалка с Петровичем',a:0,i:11,g:'r',ok:512005219424},
    {id:54794419,t:'Дворовая викторина',a:6,i:12,g:'p',ok:512005471658}
  ];
  var N=GAMES.length;
  function qp(k){var m=new RegExp('[?&]'+k+'=([^&#]*)').exec(location.search);return m?decodeURIComponent(m[1]):'';}
  var APP=+qp('vk_app_id')||0,PF=qp('vk_platform'),WEB=PF.indexOf('desktop')===0;
  // Одноклассники: vk_client=ok (и vk_platform с хвостом _ok); на маке — ?vk=1&ok=1. То же правило, что у константы OK в играх
  var OKP=/[?&](vk_client=ok|vk_platform=[a-z_]*_ok|ok=1)(&|$)/.test(location.search),OKWEB=PF.indexOf('web')>=0;
  var st={},O={},T0=Date.now(),asked=false,askedK='',homeOk=null,readyOn=false;
  function tx(ru,en){return typeof LANG!=='undefined'&&LANG==='en'?en:ru;} // VK всегда по-русски; обёртка — по правилам игр
  function nop(){}
  function saveFn(){(O.save||nop)();}
  function toastFn(t){(O.toast||nop)(t);}

  // только настоящий VK (vk_app_id в адресе) и живой мост
  function ok(){return typeof PLAT!=='undefined'&&PLAT==='vk'&&typeof VK!=='undefined'&&!!VK&&APP>0;}
  function send(m,p){return vkSend(m,p||{},60000);}
  // что доступно на этой площадке: inv|share|fav|home|grp|more. В VK — всё (как было), в ОК — см. шапку модуля
  function can(k){if(!ok())return false;
    if(k==='more')return list(1).length>0;
    if(k==='ntf')return !OKP&&!ntfOn(); // уведомления — пока только ВКонтакте
    if(k==='msg')return !OKP&&!(st.msg&&st.msg.d); // v2.6: сообщения от сообщества — только ВКонтакте, пока не разрешили
    if(!OKP)return k==='home'?!!homeOk:k==='fav'?!(st.fav&&st.fav.d):true;
    return k==='inv'||(k==='share'&&!!O.okLink)||(k==='grp'&&!!O.okGroup);}
  function me(){for(var i=0;i<N;i++)if(GAMES[i].id===APP)return GAMES[i];return null;}
  function done(k){st[k]={d:1};saveFn();}
  function tried(k){var x=st[k]||{};x.n=(x.n||0)+1;x.t=Date.now();st[k]=x;saveFn();}
  // STAT v1.2 (А15): итог предложения площадки → soc {a: fav|home|inv|grp|shr|more, r: show|ok|no|err}; отказ игрока (код 4 / «denied») — no
  function sx(a,r,n,x){try{if(typeof STAT!=='undefined'&&STAT.ev){var p={a:a,r:r},k;if(n)p.n=n;if(x)for(k in x)if(x[k]!==''&&x[k]!=null)p[k]=x[k];STAT.ev('soc',p);}}catch(e){}} // n — номер попытки (уведомления: 1–3); x — доп. поля (v2.4)
  function sr(a){return function(e){var d=e&&e.error_data||{};sx(a,d.error_code===4||/denied|cancel/i.test(String(d.error_reason||d.error_msg||''))?'no':'err');};}
  function due(k){var x=st[k]||{};return !x.d&&(x.n||0)<3&&(!x.t||Date.now()-x.t>30*DAY);}

  /* SOC.init(S, {save, toast, cls, modal, close}) — один раз при запуске, после загрузки сохранения (считает сессии).
     cls — классы кнопок (по умолчанию 'btn noenter': Enter их не жмёт); modal(html) — показать окно игры и вернуть его
     контейнер; close() — закрыть окно игры. Без modal — своё лёгкое окно. */
  function init(S,opt){O=opt||{};if(!S.soc||typeof S.soc!=='object')S.soc={};st=S.soc;
    if(!st.ses&&!st.d0)st.d0=nowFn(); // день первого запуска (для расписания уведомлений); у давних игроков его нет
    st.ses=(st.ses||0)+1;if(!OKP&&qp('vk_is_favorite')==='1')st.fav={d:1};evInit();saveFn();ready();}
  // после VKWebAppInit (мост готов): узнать, можно ли значок на экран (только Android)
  function ready(){if(readyOn||!ok())return;readyOn=true;evPlan(8000);ntfSes();
    if(!OKP&&PF.indexOf('android')>=0)vkSend('VKWebAppAddToHomeScreenInfo',{},4000).then(function(r){
      homeOk=!!(r&&r.is_feature_supported&&!r.is_added_to_home_screen);},function(){homeOk=false;});
    else homeOk=false;}
  // облако: вызвать из слияния сохранений игры — SOC.merge(d.soc); сессии — максимум, «сделано» — навсегда, попытки — больше/позже
  function merge(d){if(!d||typeof d!=='object')return;
    for(var k in d){var a=st[k],b=d[k];
      if(k==='ses'){if(typeof b==='number'&&b>(st.ses||0))st.ses=b;continue;}
      if(k==='ev'){evMerge(b);continue;}
      if(k==='d0'){if(+b>0&&(!st.d0||+b<st.d0))st.d0=+b;continue;} // первый запуск — более ранний
      if(!b||typeof b!=='object')continue;
      if(!a||typeof a!=='object'){st[k]=b;continue;}
      if(a.d||b.d){st[k]={d:1};continue;}
      a.n=Math.max(a.n||0,b.n||0);a.t=Math.max(a.t||0,b.t||0);}}

  // --- действия (кнопки в ⚙ жмёт сам игрок; ограничений частоты нет, наград нет) ---
  function fav(){return send('VKWebAppAddToFavorites').then(function(r){if(r&&r.result)done('fav');sx('fav',r&&r.result?'ok':'no');return !!(r&&r.result);},function(e){sr('fav')(e);tried('fav');return false;});}
  function home(){return send('VKWebAppAddToHomeScreen').then(function(r){if(r&&r.result){done('home');homeOk=false;}sx('home',r&&r.result?'ok':'no');return !!(r&&r.result);},function(e){sr('home')(e);tried('home');return false;});}
  // «Приведи друга» (модуль REF, если он есть в игре и включён): вместо окна приглашения — ссылка с меткой #ref=<id>,
  // иначе друг, открывший игру с телефона, не засчитается (окно приглашения передаёт автора только на сайте ВК)
  function refOn(){return typeof REF!=='undefined'&&!!REF&&typeof REF.on==='function'&&REF.on();}
  // ОК: ссылка REF ведёт на vk.com — не годится; окно приглашения, message обязателен на сайте и в мобильном браузере ОК
  function invite(){if(OKP)return send('VKWebAppShowInviteBox',{message:O.okMsg||tx('Заходи в игру — посоревнуемся!','Come and play — let us compete!')}).then(function(r){if(r&&r.success!==false)done('inv');sx('inv',r&&r.success!==false?'ok':'no');return true;},function(e){sr('inv')(e);tried('inv');return false;});
    if(refOn())return send('VKWebAppShare',{link:REF.link()}).then(function(){done('inv');sx('inv','ok');return true;},function(e){sr('inv')(e);tried('inv');return false;});
    return send('VKWebAppShowInviteBox').then(function(r){if(r&&r.success!==false)done('inv');sx('inv',r&&r.success!==false?'ok':'no');return true;},function(e){sr('inv')(e);tried('inv');return false;});}
  function share(){if(OKP&&!O.okLink)return Promise.resolve(false);
    return send('VKWebAppShare',{link:OKP?O.okLink:refOn()?REF.link():'https://vk.com/app'+APP}).then(function(){sx('shr','ok');return true;},function(e){sr('shr')(e);return false;});}
  function group(){if(OKP&&!O.okGroup)return Promise.resolve(false);
    return send('VKWebAppJoinGroup',{group_id:OKP?O.okGroup:GROUP}).then(function(r){var y=!!(r&&r.result);if(y)done('grp');sx('grp',y?'ok':'no');if(y)grpRew();return y;},function(e){sr('grp')(e);if(askedK!=='grp')tried('grp');return false;});} // v2.6: отказ сразу после показа предложения — та же попытка (показ уже посчитан), не вторая
  /* ===== v2.6 (24.10). Награда за вступление в сообщество и сообщения от сообщества =====
     Награда — настройка SOC.init(…,{grp:{n:сколько (число или функция), c:'💰' (значок валюты), give:function(n){начислить n и обновить экран}, ok:'текст тоста' (необязательно)}}).
     Только ВКонтакте (не ОК), только после VKWebAppJoinGroup с result:true (уже состоящий в группе тоже получает — VK вернёт result), один раз на игрока:
     S.soc.grw={d:1} в сохранении игры; облако — через SOC.merge (как «сделано»). Модуль денег не знает — начисляет give() игры, потом сохраняет.
     Статистика: soc {a:'grp', r:'rew', v:n}. Без grp у игры — наград нет, кнопки без «+N».
     Сообщения: кнопка «🔔 Сообщать о новом» в ⚙ → VKWebAppAllowMessagesFromGroup {group_id:241793582}; разрешил — кнопка пропадает (S.soc.msg={d:1}).
     Статистика: soc {a:'msg', r: ok|no|err}. Наград за сообщения нет (п. 2.6.2 не разрешает). В ОК, Яндексе, без моста — ничего этого нет. */
  function grpN(){if(OKP||!O.grp||typeof O.grp.give!=='function'||(st.grw&&st.grw.d))return 0;var n=0;try{n=+(typeof O.grp.n==='function'?O.grp.n():O.grp.n)||0;}catch(e){}return n>0?Math.floor(n):0;} // n — число или функция (награда растёт с игрой, напр. Богатырь)
  function grpC(){return O.grp&&O.grp.c||'💰';}
  function grpPlus(){var n=grpN();return n?' — +'+n+' '+grpC():'';}
  function grpRew(){var n=grpN();if(!n)return 0;st.grw={d:1};
    try{O.grp.give(n);}catch(e){}saveFn();sx('grp','rew',0,{v:n});
    toastFn(O.grp.ok||tx('Спасибо, что с нами! +'+n+' '+grpC(),'Thanks for joining! +'+n+' '+grpC()));return n;}
  function msg(){if(OKP)return Promise.resolve(false);
    return send('VKWebAppAllowMessagesFromGroup',{group_id:GROUP}).then(function(r){var y=!!(r&&r.result);if(y){done('msg');toastFn(tx('Готово — сообщим о новом','Done — we will let you know'));}sx('msg',y?'ok':'no');return y;},function(e){sr('msg')(e);return false;});}
  function open(g){if(OKP)return Promise.resolve(false); // v2.5: в ОК OpenApp игру не открывает (ни сайт, ни приложения) — не зовём
    return send('VKWebAppOpenApp',OKP?{app_id:g.ok,app_is_local:true}:{app_id:g.id,location:'from='+APP}).then(function(){return true;},function(){
    toastFn(tx('Найдите «'+g.t+'» в разделе «Игры»','Find "'+g.t+'" in the Games section'));return false;});}

  // --- список «Ещё игры»: без себя, без 18+, без неопубликованных на этой площадке; сначала родственные, дальше — сдвиг по дню ---
  function list(n){var m=me(),mg=m?m.g:'',out=[],i,g,day=Math.floor(Date.now()/DAY);
    for(i=0;i<N;i++){g=GAMES[i];if(g.id===APP||g.a>=18)continue;
      if(g.off==='all'||OKP||(g.off==='web'&&WEB))continue;out.push(g);} // v2.5 (15.10): в ОК «Ещё игры» НЕТ — переход в другую игру там не открывается (Выезд отклонён модерацией ОК 15.10)
    out.sort(function(a,b){var x=(b.g===mg)-(a.g===mg);if(x)return x;return ((a.i+day)%N)-((b.i+day)%N);});
    return out.slice(0,n||6);}

  function css(){if(document.getElementById('socCss'))return;var s=document.createElement('style');s.id='socCss';
    s.textContent='.soc-list{margin:6px 0 4px;text-align:left}'+
      '.soc-g{display:flex;align-items:center;width:100%;padding:7px 4px;border:0;border-top:1px solid rgba(0,0,0,.08);background:none;font:inherit;color:inherit;text-align:left;cursor:pointer}'+
      '.soc-g:first-child{border-top:0}'+
      '.soc-ic{width:48px;height:48px;border-radius:11px;flex:none;margin-right:12px;background-color:#ddd;background-repeat:no-repeat;box-shadow:0 1px 3px rgba(0,0,0,.2)}'+
      '.soc-t{flex:1;min-width:0;font-weight:700;font-size:17px;line-height:1.2}'+
      '.soc-t small{font-weight:800;color:#8a6d4b;margin-left:4px;white-space:nowrap}'+
      '.soc-a{font-size:24px;opacity:.5;margin-left:6px}'+
      '.soc-box{position:fixed;left:0;top:0;right:0;bottom:0;background:rgba(0,0,0,.55);z-index:9999;overflow:auto;padding:12px 16px}'+
      '.soc-card{background:#fff;color:#222;border-radius:16px;max-width:420px;margin:0 auto;padding:14px 16px;font:17px/1.3 sans-serif}'+
      '.soc-set>*+*{margin-top:8px}'+
      '@media (max-height:620px){.soc-g{padding:4px}}'+
      '@media (max-height:440px) and (min-width:600px){.soc-list{display:-webkit-box;display:flex;flex-wrap:wrap}.soc-g{width:50%;border-top:0}}';
    document.head.appendChild(s);}
  function btn(k,label){return '<button class="'+(O.cls||'btn noenter')+'" data-soc="'+k+'">'+label+'</button>';}

  // --- кнопки для ⚙ (HTML); в Яндексе и без моста — пусто ---
  function settingsHtml(){if(!ok())return '';
    var b=btn('inv',tx('👥 Позвать друзей','👥 Invite friends'));
    if(can('share'))b+=btn('share',tx('📤 Поделиться игрой','📤 Share the game'));
    if(can('fav'))b+=btn('fav',tx('⭐ В избранное','⭐ Add to favourites'));
    if(can('home'))b+=btn('home',tx('📲 На экран телефона','📲 Add to home screen'));
    if(can('grp'))b+=btn('grp',tx('📣 Новости двора','📣 Yard news')+grpPlus());
    if(can('msg'))b+=btn('msg',tx('🔔 Сообщать о новом','🔔 Tell me what is new'));
    if(O.ntf&&can('ntf'))b+=btn('ntf',O.ntf.s||tx('🔔 Напоминания от игры','🔔 Game reminders'));
    if(can('more'))b+=btn('more',tx('🎲 Ещё игры во дворе','🎲 More yard games'));
    return '<div class="soc-set">'+b+'</div>';}
  // навесить обработчики после вставки HTML: SOC.bind(контейнер, back) — back() вызывается при «Назад» из «Ещё игры»
  function bind(root,back){if(!root)return;var bs=root.querySelectorAll('[data-soc]');
    for(var i=0;i<bs.length;i++)bs[i].onclick=function(){var k=this.getAttribute('data-soc');
      if(k==='inv')invite();else if(k==='share')share();else if(k==='fav')fav().then(function(){if(back)back();});
      else if(k==='home')home().then(function(){if(back)back();});else if(k==='ntf')ntf(0).then(function(){if(back)back();});else if(k==='grp')group().then(function(){if(back)back();});else if(k==='msg')msg().then(function(){if(back)back();});else if(k==='more')showMore(back);};}

  // --- окно «Ещё игры во дворе»: через modal() игры (O.modal) или своё лёгкое. back — куда вернуться по «Назад» ---
  function showMore(back){if(!can('more'))return;css();var G=list(6),spr=O.sprite||'js/dvor.jpg',h='';
    for(var i=0;i<G.length;i++)h+='<button class="soc-g" data-g="'+i+'"><span class="soc-ic" style="background-image:url('+spr+');background-position:'+(-48*G[i].i)+'px 0;background-size:'+(48*N)+'px 48px"></span>'+
      '<span class="soc-t">'+G[i].t+(G[i].a>=12?'<small>'+G[i].a+'+</small>':'')+'</span><span class="soc-a">›</span></button>';
    var head='<h2>'+tx('Ещё игры во дворе','More yard games')+'</h2>',
      foot='<div class="row"><button class="'+(O.cls||'btn noenter')+'" id="socClose">'+(back?tx('← Назад','← Back'):tx('Закрыть','Close'))+'</button></div>',
      root,box=null;
    if(O.modal)root=O.modal(head+'<div class="soc-list">'+h+'</div>'+foot);
    else{box=document.createElement('div');box.className='soc-box';box.id='socBox';
      box.innerHTML='<div class="soc-card">'+head+'<div class="soc-list">'+h+'</div>'+foot+'</div>';document.body.appendChild(box);root=box;
      box.onclick=function(e){if(e.target===box)close();};}
    function close(){if(box){if(box.parentNode)box.parentNode.removeChild(box);}else if(O.close)O.close();}
    var c=root.querySelector('#socClose');if(c)c.onclick=function(){if(back&&O.modal)back();else close();};
    var rows=root.querySelectorAll('[data-g]');
    for(var j=0;j<rows.length;j++)rows[j].onclick=function(){open(G[+this.getAttribute('data-g')]);};}

  /* --- одно само-предложение за сессию (звать из окна победы). wins — число побед всего; busy — игра занята
     (реклама < 60 с назад, пауза, следом межэкранная). Вернёт {k, t, b, run} или null — строку и кнопку рисует игра.
     Показ сразу считается «отказом» (≤3 раз, не чаще раза в 30 дней); успех fav/home/inv/grp — больше никогда. --- */
  function offer(wins,busy){if(!ok()||asked||busy||Date.now()-T0<120000)return null;
    var o=null;
    // уведомления: до 3 показов за всё время — в 1-й, 3-й и 7-й день игрока (NTF_DAYS), после 3 побед; из ⚙ игрок может включить сам
    var nn=ntfDue()&&(wins||0)>=3?ntfN()+1:0,nt=nn?ntfText(nn):'';
    if(nn&&nt)o={k:'ntf',n:nn,t:nt,b:O.ntf.b||tx('🔔 Напоминать','🔔 Remind me'),ok:O.ntf.ok||'',run:function(){return ntf(nn);}};
    else if((st.ses||0)<2)return null; // остальные предложения — не в первую сессию (п. 2.6.3)
    else if(can('grp')&&!OKP&&due('grp')){var gn=grpN();o={k:'grp',v:gn,t:tx('Новости и новые игры — в сообществе «Игры во дворе».','News and new games — in the "Yard Games" community.')+(gn?tx(' За вступление — +'+gn+' '+grpC()+'.',' Join and get +'+gn+' '+grpC()+'.'):''),b:tx('📣 Вступить','📣 Join')+grpPlus(),run:group};} // v2.6: со 2-го захода, первым (было: с 4-го, последним)
    else if(can('fav')&&due('fav'))o={k:'fav',t:tx('Добавьте игру в избранное — будет всегда под рукой.','Add the game to favourites — always at hand.'),b:tx('⭐ В избранное','⭐ Add to favourites'),run:fav};
    else if(can('home')&&st.ses>=3&&due('home'))o={k:'home',t:tx('Значок игры на экране — заходить в одно касание.','A game icon on your screen — one tap to play.'),b:tx('📲 На экран телефона','📲 Add to home screen'),run:home};
    else if(st.ses>=3&&(wins||0)>=5&&due('inv'))o={k:'inv',t:tx('Позовите друзей — будет с кем посоревноваться.','Invite friends — someone to compete with.'),b:tx('👥 Позвать друзей','👥 Invite friends'),run:invite};
    else{var x=st.more||{};if(!x.t||Date.now()-x.t>7*DAY){var g=list(1)[0];
      if(g)o={k:'more',t:tx('Попробуйте ещё: «'+g.t+'»'+(g.a>=12?' ('+g.a+'+)':'')+'.','Try another one: "'+g.t+'".'),b:tx('🎲 Открыть','🎲 Open'),run:function(){return open(g);}};}}
    if(!o)return null;asked=true;askedK=o.k;sx(o.k,'show',o.n,o.k==='ntf'?{d:ntfDay()}:null);
    if(o.k==='more'){st.more={t:Date.now()};saveFn();}
    else if(o.k==='ntf'){st.ntf={n:o.n,t:nowFn()};saveFn();}
    else tried(o.k);return o;}

  /* ===== v2.3. Разрешение на уведомления (VKWebAppAllowNotifications) =====
     Сам модуль ничего не показывает: игра включает настройкой SOC.init(…,{ntf:{t:'вопрос' или function(n){…},b:'кнопка',ok:'ответ',s:'кнопка в ⚙'},now:часы игры}).
     Тогда: в ⚙ — кнопка (жмёт сам игрок, всегда, пока не разрешено), в SOC.offer — предложение 'ntf' до NTF_MAX=3 раз за всё время,
     по дням игрока NTF_DAYS=[1,3,7] (день 1 — день первого запуска, S.soc.d0; дни календарные, по часам игры O.now):
     показ №1 — в первый же день (условие «вторая сессия» на него НЕ действует; остаётся: не в первые 2 минуты сеанса и при ≥3 победах),
     №2 — не раньше 3-го дня, №3 — не раньше 7-го; не заходил в нужный день — при первом заходе позже; два показа в один день — никогда.
     Игрок, который начал играть до этой версии (нет S.soc.d0): №1 — сразу по обычному условию, №2 — через 2 дня после №1, №3 — через 4 дня после №2.
     t — строка или функция от номера попытки (1–3): каждый раз свой повод; вернула пусто — в этот раз не предлагаем (показ не тратится).
     S.soc.ntf: {n: сколько раз показали, t: когда в последний раз (часы игры O.now, иначе Date.now)} или {d:1} — разрешено, больше никогда.
     Облако (merge): счётчик — больший, дата — более поздняя, «разрешено» — навсегда. Окно VK вызывается только нажатием кнопки игроком.
     Статистика: soc {a:'ntf', r: show|ok|no|err, n: номер попытки 1–3; из ⚙ — без n}. Если VK уже сообщил vk_are_notifications_enabled=1 — не спрашиваем. В ОК пока выключено. Наград нет.
     v2.4 — статистика подробнее (событие то же, soc с a:'ntf'; сервер статистики править не надо):
       show {n, d}        — предложение показано: n — какое по счёту (1–3), d — день игрока (1 — день первого запуска; 0 — неизвестен, давний игрок);
       ok | no | err {n, d, e} — ответ на окно VK: разрешил | отказал (закрыл окно, код 4) | ошибка; e — код ошибки VK (число) или короткая причина; из ⚙ — без n;
       on {s}             — раз за сеанс, если уведомления включены: s:'vk' — так сообщил VK (vk_are_notifications_enabled=1), s:'me' — игрок разрешил нашей кнопкой, а VK параметра не дал;
       off                — раз за сеанс: игрок разрешал нашей кнопкой, а VK сообщает vk_are_notifications_enabled=0 (выключил в настройках VK).
     «Пришёл по уведомлению» модуль не пишет: метка захода vk_ref и так есть в шапке каждой пачки статистики (поле src).
     Если игрок выключил уведомления в VK (параметр = 0), кнопка в ⚙ появляется снова (включить может только он сам); само-предложение — никогда. */
  var ntfNow=false; // разрешил в этом сеансе (параметр запуска VK до перезапуска остаётся прежним)
  function ntfOn(){var v=qp('vk_are_notifications_enabled');return ntfNow||v==='1'||(v!=='0'&&!!(st.ntf&&st.ntf.d));}
  function ntfDay(){return st.d0?Math.max(0,dayNo(nowFn())-dayNo(st.d0)+1):0;}
  function ntfSes(){if(!O.ntf||OKP)return;var v=qp('vk_are_notifications_enabled'),d=!!(st.ntf&&st.ntf.d);
    if(v==='1')sx('ntf','on',0,{s:'vk'});else if(d)sx('ntf',v==='0'?'off':'on',0,v==='0'?null:{s:'me'});}
  var NTF_MAX=3,NTF_DAYS=[1,3,7]; // показов всего; в какой день игрока (от первого запуска) не раньше — показ №1, №2, №3
  function dayNo(t){var d=new Date(t);return Math.floor((t-d.getTimezoneOffset()*60000)/DAY);} // номер календарного дня (местное время)
  function nowFn(){var t=0;try{t=+(O.now&&O.now())||0;}catch(e){}return t>0?t:Date.now();}
  function ntfN(){return st.ntf&&+st.ntf.n||0;}
  function ntfDue(){if(!O.ntf||!can('ntf')||(st.ntf&&st.ntf.d))return false;var n=ntfN();
    if(n>=NTF_MAX)return false;if(!n)return true;
    var now=dayNo(nowFn()),last=dayNo(+st.ntf.t||0);if(now<=last)return false; // в один день — никогда
    return st.d0?now-dayNo(st.d0)+1>=NTF_DAYS[n]:now-last>=NTF_DAYS[n]-NTF_DAYS[n-1];}
  function ntfText(n){var t=O.ntf.t;if(typeof t==='function'){try{t=t(n);}catch(e){t='';}}
    return t==null?tx('Напомнить, когда появится что-то новое?','Remind you when there is something new?'):String(t||'');}
  // n — номер попытки из offer (1–3) или 0/пусто — кнопка в ⚙. Отказ счётчик показов не меняет (показ уже посчитан в offer)
  function ntf(n){n=+n||0;return send('VKWebAppAllowNotifications').then(function(r){var y=!!(r&&r.result);if(y){done('ntf');ntfNow=true;}sx('ntf',y?'ok':'no',n,{d:ntfDay()});return y;},
    function(e){var d=e&&e.error_data||{},c=+d.error_code||0,why=String(d.error_reason||d.error_msg||'');
      sx('ntf',c===4||/denied|cancel/i.test(why)?'no':'err',n,{d:ntfDay(),e:c||String(why||(e&&(e.error_type||e.message))||'?').slice(0,24)});return false;});}

  /* ===== v2.3. События VK: лента активности друзей, таблица результатов, миссии =====
     VK принимает их только с сервера (secure.addAppEvent), поэтому игра шлёт в свою функцию (hobby-pay, ?op=vkev) подписанные параметры
     запуска и список событий; сервер проверяет подпись. Включается настройками SOC.init: evUrl — адрес функции,
     evId(код) — номер миссии из кабинета VK (0/пусто — миссия ещё не заведена, не шлём), evGap — пауза между отправками уровня/очков (мс).
     Игра зовёт (в любой момент, хоть на каждую победу): SOC.level(n) — пройдено уровней, SOC.score(n) — очки, SOC.mission('код') — миссия выполнена.
     Модуль помнит в S.soc.ev: l/p — что надо отправить, ls/ps — что уже отправлено, m — миссии {код: 0 ждёт | 1 отправлена},
     f — {код: когда VK в последний раз отказал}. Отказ VK по миссии (ещё на проверке у модератора, отклонена, сбой) — НЕ навсегда:
     миссия остаётся ждать и повторяется при следующих запусках, но не чаще раза в сутки (EV_RETRY_DAYS) на миссию. Шлёт пачкой (до 4 событий, миссий — до 2 за запрос и до 4 за сеанс), уровень/очки — не чаще раза в evGap (3 мин),
     плюс при сворачивании игры; не отправилось (нет сети, сервер молчит) — уйдёт в следующий раз/при следующем запуске.
     Только ВКонтакте с мостом и подписью в адресе: в ОК, в Яндексе и на маке без vk_app_id — ни одного запроса. Всё молча: игрок ничего не видит.
     Статистика: STAT.ev('vkev',{a:'lvl'|'pts'|'mis'|'req', r:итог, k:код миссии}). Наград за это нет. */
  var evT=0,evBusy=false,evLast=0,evSes=0,evDead=false,evWait=0,evFails=0,evSkip={},EV_RETRY_DAYS=1;
  function evHold(k){var e=evSt(),t=e.f&&+e.f[k]||0;return evSkip[k]||(t>0&&nowFn()-t<EV_RETRY_DAYS*DAY&&nowFn()>=t);} // недавно отказали — пока не шлём
  function evSt(){if(!st.ev||typeof st.ev!=='object')st.ev={};if(!st.ev.m||typeof st.ev.m!=='object')st.ev.m={};return st.ev;}
  function evKeep(){return typeof PLAT!=='undefined'&&PLAT==='vk'&&!OKP;} // запоминать достижения (даже без сети/моста)
  function evOn(){return ok()&&!OKP&&!!O.evUrl&&!!qp('sign')&&!evDead&&typeof fetch==='function';}
  function evNum(code){var n=0;try{n=+(typeof O.evId==='function'?O.evId(code):O.evId&&O.evId[code])||0;}catch(e){}return n>=3?n:0;}
  function evStat(a,r,k){try{if(typeof STAT!=='undefined'&&STAT.ev){var p={a:a,r:String(r).slice(0,8)};if(k)p.k=k;STAT.ev('vkev',p);}}catch(e){}}
  function evInit(){if(!evKeep())return;evSt();
    try{document.addEventListener('visibilitychange',function(){if(document.hidden)evFlush(true);});}catch(e){}}
  function evMerge(b){if(!b||typeof b!=='object')return;var e=evSt(),k,i,ks=['l','ls','p','ps'];
    for(i=0;i<ks.length;i++){k=ks[i];if(+b[k]>(+e[k]||0))e[k]=+b[k];}
    if(b.m&&typeof b.m==='object')for(k in b.m)if(e.m[k]==null||+b.m[k]>+e.m[k])e.m[k]=+b.m[k]===1?1:0;
    if(b.f&&typeof b.f==='object'){if(!e.f)e.f={};for(k in b.f)if(+b.f[k]>(+e.f[k]||0))e.f[k]=+b.f[k];}}
  function evSet(k,n){if(!evKeep())return;n=Math.floor(+n||0);var e=evSt();if(!(n>(+e[k]||0)))return;e[k]=n;saveFn();evPlan(5000);}
  function level(n){evSet('l',n);}
  function score(n){evSet('p',n);}
  function missionKnown(code){return !evKeep()||evSt().m[code]!=null;}
  function mission(code){if(!evKeep()||!code)return false;var e=evSt();if(e.m[code]!=null)return false;e.m[code]=0;saveFn();evPlan(5000);return true;}
  function evPick(force){var e=evSt(),out=[],k,n=0,gap=+O.evGap||180000,now=Date.now();
    for(k in e.m){if(e.m[k]!==0||evHold(k)||!evNum(k))continue;if(n>=2||evSes+n>=4)break;out.push({m:k,id:evNum(k)});n++;}
    if(out.length||!evLast||now-evLast>=(force?30000:gap)){
      if((+e.l||0)>(+e.ls||0))out.push({a:1,v:+e.l});
      if((+e.p||0)>(+e.ps||0))out.push({a:2,v:+e.p});}
    return out;}
  function evPlan(ms){if(evT||!evOn())return;var e=evSt(),gap=+O.evGap||180000,left=evLast?evLast+gap-Date.now():0,k,mis=false;
    for(k in e.m)if(e.m[k]===0&&!evHold(k)&&evNum(k)&&evSes<4){mis=true;break;}
    if(!mis&&!((+e.l||0)>(+e.ls||0)||(+e.p||0)>(+e.ps||0)))return;
    evT=setTimeout(function(){evT=0;evFlush();},Math.max(ms||5000,mis?0:left,evWait-Date.now()));}
  function evFlush(force){if(evBusy||!evOn()||Date.now()<evWait)return;
    try{if(navigator.onLine===false)return;}catch(e){}
    var list=evPick(force);if(!list.length)return;evBusy=true;evLast=Date.now();
    var fin=false,guard=setTimeout(function(){end(null);},15000);
    function end(d){if(fin)return;fin=true;clearTimeout(guard);evBusy=false;evDone(list,d);}
    try{fetch(O.evUrl,{method:'POST',mode:'cors',keepalive:true,headers:{'Content-Type':'text/plain'},body:JSON.stringify({app:String(APP),q:location.search,ev:list})})
      .then(function(r){return r.json();}).then(function(d){end(d&&typeof d==='object'?d:null);},function(){end(null);});}catch(e){end(null);}}
  function evDone(list,d){var e=evSt(),i,x,r,again=false;
    if(!d){evFails++;evWait=Date.now()+Math.min(3600000,60000*Math.pow(2,evFails));evStat('req','net');evPlan(5000);return;} // сеть/сервер: позже, в этом же сеансе реже
    if(!d.ok||!d.r){evDead=true;evStat('req',d.why||'bad');return;} // подпись устарела, игра не включена на сервере и т. п. — до следующего запуска молчим
    evFails=0;
    for(i=0;i<list.length;i++){x=list[i];r=String(d.r[i]||'net');
      if(x.m){evStat('mis',r,x.m);
        if(r==='ok'||r==='dup'){e.m[x.m]=1;evSes++;if(e.f)delete e.f[x.m];}
        else if(r==='off')evSkip[x.m]=1; // на сервере миссии ещё нет — до следующего запуска не спрашиваем
        else if(r==='busy'||r==='net')again=true;
        else{if(!e.f)e.f={};e.f[x.m]=nowFn();evSkip[x.m]=1;}} // VK отказал (на проверке / отклонена / сбой): миссия ждёт дальше, повтор — не раньше чем через сутки
      else{evStat(x.a===1?'lvl':'pts',r);
        if(r==='busy'||r==='net')again=true;
        else if(x.a===1)e.ls=x.v;else e.ps=x.v;}} // ok — принято; off/bad/e… — это значение больше не шлём, следующее (больше) попробуем
    saveFn();if(again)evWait=Date.now()+120000;evPlan(20000);}

  return {v:VER,ok:ok,isOk:OKP,can:can,init:init,ready:ready,merge:merge,fav:fav,home:home,invite:invite,share:share,group:group,msg:msg,grpN:grpN,open:open,list:list,
    settingsHtml:settingsHtml,bind:bind,showMore:showMore,offer:offer,games:GAMES,
    ntf:ntf,ntfOn:ntfOn,ntfDue:ntfDue,ntfDay:ntfDay,level:level,score:score,mission:mission,missionKnown:missionKnown,evOn:evOn,evFlush:evFlush};
})();
/*/SOC*/
/* vkm (10.10): лента друзей, таблица и миссии VK — игра только сообщает модулю SOC «уровень / очки / миссия» (vkmCheck в js/vkm-chk.js),
   а он молча шлёт их в нашу функцию (hobby-pay, ?op=vkev), та — в VK. Только ВКонтакте с мостом и подписью; в ОК, Яндексе и на маке без vk_app_id — ни запроса.
   Номера миссий — VKM_ID (js/vkm.js, пишет tools/missions.py из data/vk-missions-ids.json). На маке адрес можно подменить: ?evurl=http://localhost:порт/ */
const EV_URL=(()=>{const m=/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&/[?&]evurl=([^&#]*)/.exec(location.search);return m?decodeURIComponent(m[1]):'https://functions.yandexcloud.net/d4e7egf62asn7suf30m0?op=vkev';})();
/* VK хранит значение до 4096 байт: режем на куски по 1800 символов. Два набора кусков (sa… и sb…) по очереди:
   пишем новый набор ПОСЛЕДОВАТЕЛЬНО, «оглавление» svn = набор:кусков:длина — строго последним. Пока новый набор не дописан,
   старый цел. Старый формат (sv*, svn = число кусков) читается. Битое облако ≠ пустое: не пишем, читаем ещё раз. */
const VK_CHUNK=1800,VK_MAXCH=60;let vkAgain=0,vkLast='',vkBuf='sv',vkSvn=null,vkTry=CB0&&CB0.y||null; // vkSvn — оглавление, которое это устройство прочло или записало последним
/* v27.7: МЕТКИ ЦЕЛОСТИ (описание — hobby-analytics/prokachka-2512/plany/OBLAKO-VSE/METKA-OGLAVLENIE.md). Куски двух телефонов, писавших разом, складываются в целый на вид текст: золото от одного, отметка о заказе от другого.
   1) первым полем записи — второй «ts» с суммой остального текста: {"ts":<сумма>,…,"ts":<время>,…} (разбор берёт последний); 2) в каждом куске — пробел после «":»: JSON.stringify его не ставит, после разбора старой версией он исчезает;
   3) в оглавлении после точки — 18 нулей, 1, длина прошлого набора (6 знаков), случайные 4: как число это та же длина, старые версии читают.
   Есть такой пробел или метка в оглавлении, а суммы нет или не сходится, — запись не целая. Нет ничего — писала прежняя версия, верим */
function vkHash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function vkMark(j){return '{"ts":'+vkHash(j.replace(/([^\\])": /g,'$1":'))+','+j.slice(1);}
function vkTab(c){let i=c.indexOf('":',c.length>>1);const ok=()=>i>0&&c[i-1]!=='\\'&&i<c.length-3;while(i>=0&&!ok())i=c.indexOf('":',i+1);if(i<0){i=c.lastIndexOf('":',c.length>>1);while(i>0&&!ok())i=c.lastIndexOf('":',i-1);}return i>0?c.slice(0,i+2)+' '+c.slice(i+2):c;}
const vkPack=(j,lim)=>vkCut(vkMark(j),lim).map(vkTab);
const vkSign=h=>/\.0{18}1(\d{6})\d{4}$/.exec(h||''); // [1] — длина прошлого набора, 0 — не знаем
const vkSv=(p,n,len)=>p+':'+n+':'+len+'.'+'0'.repeat(18)+(1e6+(vkLen<1e6?vkLen:0))+String(Math.floor(Math.random()*1e4)).padStart(4,'0');
function vkMix(t,h){const u=t.replace(/([^\\])": /g,'$1":'),m=/^\{"ts":(\d{1,10}),/.exec(u);return m?vkHash('{'+u.slice(m[0].length))!==+m[1]:u.length!==t.length||!!vkSign(h);}
// последние 7 суток в облако писала прежняя версия (оглавление без метки)
function vkOldNear(){try{return Date.now()-(+localStorage.getItem('bogatyr-old'+AK.s)||0)<6048e5;}catch(e){return false;}}
let vkLen=0; // длина набора, на который указывает оглавление
// сколько мс назад это устройство впервые увидело битой запись с таким оглавлением (помнит и после закрытия: заходы бывают короче 3 минут)
function vkBadAge(h){const K='bogatyr-wait'+AK.s,n=Date.now();try{const w=JSON.parse(localStorage.getItem(K)||'0');if(w&&w[0]===h&&n>=w[1])return n-w[1];localStorage.setItem(K,JSON.stringify([h,n]));return 0;}catch(e){return 1e9;}}
const vkRaw=o=>JSON.stringify(Object.assign({},o,{ts:0,gz:o.gz?{L:o.gz.L}:0}));
function vkKV(r){const m={};(r&&r.keys||[]).forEach(k=>m[k.key]=k.value);return m;}
// 27.12: ждём ответа до 10 с (было 4 — на медленной связи облако не читалось вовсе); нет ключа в ответе — это не «пусто», читаем ещё раз;
// набор, на который указывает svn, битый (запись оборвалась) — на последней попытке берём прошлый целый набор
const VK_RD=10000;
// своя запись без ответа (vkTry): оглавление то же, что ДО неё (o) — не дошла, остаток прежний; любое другое — дошла (своё или поверх уже писало второе устройство, прочтя наше)
async function vkLoadCloud(last){const r0=vkKV(await vkSend('VKWebAppStorageGet',{keys:['svn']},VK_RD));let h=r0.svn;
  if(h===undefined)h=vkKV(await vkSend('VKWebAppStorageGet',{keys:['svn']},VK_RD)).svn;
  if(h===undefined){let cl='';try{cl=localStorage.getItem('bogatyr-cl'+AK.s);}catch(e){}if(!last||cl)throw new Error('nokey');} // ответ без ключа — не «пусто»
  h=h||'';vkSvn=h;vkLast='';vkOldSet=false;if(vkTry){if(h===vkTry.sv)cloudBase=vkTry.g;else if(h!==vkTry.o)LDG.hz(vkTry.g);vkTry=null;}if(!h)return {empty:true};
  const q=h.split(':');let p='sv',n=+h,len=-1;if(q.length===3){p=q[0];n=+q[1];len=+q[2];}
  try{if(!(n>0&&n<=VK_MAXCH))throw new Error('bad');const keys=[];for(let i=0;i<n;i++)keys.push(p+i);
    const m=vkKV(await vkSend('VKWebAppStorageGet',{keys},VK_RD));let str='';for(const k of keys){if(!m[k])throw new Error('bad');str+=m[k];}
    if(len>=0&&str.length!==len||vkMix(str,h))throw new Error('bad');let d;try{d=JSON.parse(str);}catch(e){throw new Error('bad');}
    if(!d||typeof d!=='object')throw new Error('bad');vkBuf=p;vkLen=str.length;if(!vkSign(h))try{localStorage.setItem('bogatyr-old'+AK.s,String(Date.now()));}catch(x){}return {d};}
  catch(e){if(!last||e.message!=='bad'||p==='sv')throw e;const sg=vkSign(h);
    /* запись прежней версии испорчена нашими опоздавшими кусками. Её телефон считает своё сданным: вернёмся к прошлому набору — его покупки пропадут. Ждём до 3 минут: при следующем сохранении он запишет всё заново в другой набор */
    if(!sg&&vkBadAge(h)<18e4)throw new Error('wait');
    const o=p==='sa'?'sb':'sa',d=await vkLoadPrev(o,Math.min(VK_MAXCH,(n>0?n:10)+4),sg?+sg[1]:0);if(!d)throw e;STAT.ev('b3',{a:'obl',k:'prev'});vkBuf=o;vkOldSet=true;return {d};}}
async function vkLoadPrev(p,n,len){const keys=[];for(let i=0;i<n;i++)keys.push(p+i);const m=vkKV(await vkSend('VKWebAppStorageGet',{keys},VK_RD));let str='';
  for(const k of keys){if(!m[k])return null;str+=m[k];if(str.charAt(str.length-1)==='}'&&(!len||str.length===len)&&!vkMix(str))try{const d=JSON.parse(str);if(d&&typeof d==='object'&&d.ts){vkLen=str.length;return d;}}catch(e){}}return null;}
/* 27.12 (два устройства): перед записью сверяем оглавление. Стало другим — писало второе устройство: сначала прочесть и слить (вернёт 2), иначе своё легло бы поверх его прогресса или куски перемешались.
   Длина в оглавлении — с незначащими нулями (число то же, старая версия читает), чтобы две разные записи одной длины отличались */
/* 27.12: ОК не принимает кусок длиннее ~2500 знаков в адресной записи (кириллица и скобки там втрое-вшестеро длиннее) — в ОК режем ещё и по ней; пару-значок не рвём. Старая версия читает: число кусков в оглавлении */
function vkCut(s,lim){const L=[];let a=0,w=0;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i),hi=c>=0xD800&&c<0xDC00,k=c<128?(/[\w.!~*'()-]/.test(s[i])?1:3):c<2048?6:hi?12:c>=0xDC00&&c<0xE000?0:9;
    if(i>a&&(w+k>lim||i-a+(hi?2:1)>VK_CHUNK)&&!(c>=0xDC00&&c<0xE000)){L.push(s.slice(a,i));a=i;w=0;}w+=k;}if(a<s.length)L.push(s.slice(a));return L.length>VK_MAXCH&&lim<1e9?vkCut(s,1e9):L;}
/* одна запись. 1 — легло; 2 — писало другое устройство: прочесть и слить; 0 — не поместилось или куски никак не лягут.
   v27.7: не изменилось — не пишем; первое чтение берёт и набор, куда пишем (такие же куски не пишем), второе — прямо перед оглавлением: всё ли легло и не писал ли другой; третье — vkCheck через 2,5 с */
async function vkPut(t){LDG.mark();const raw=vkRaw(S);if(raw===vkLast)return 1;const g=S.gold,L=vkPack(JSON.stringify(S),OK?2400:1e9),str=L.join(''),n=L.length;if(!n||n>VK_MAXCH)return 0;
  const look=async ks=>{const m=vkKV(await vkSend('VKWebAppStorageGet',{keys:['svn'].concat(ks)},6000));if(m.svn===undefined&&vkSvn)throw new Error('nokey');m.svn=m.svn||'';return m;};
  if(vkTry){const h=(await look([])).svn;if(h===vkTry.sv){vkSvn=h;vkBuf=vkTry.p;vkLen=vkTry.l||0;cloudBase=vkTry.g;}vkTry=null;} // своя прошлая запись дошла, а ответ потерялся
  const p=vkBuf==='sa'?'sb':'sa',ks=L.map((x,i)=>p+i);let h=await look(ks);if(h.svn!==(vkSvn||''))return 2;
  for(let i=0;i<n;i++)if(h[ks[i]]!==L[i])await vkSend('VKWebAppStorageSet',{key:ks[i],value:L[i]},6000);
  h=await look(ks);if(h.svn!==(vkSvn||''))return 2;
  if(ks.map(k=>h[k]||'').join('')!==str){if(t>2)return ++vkFix>5?0:2;await new Promise(r=>setTimeout(r,300+Math.random()*1500));return vkPut((t|0)+1);} // перемешались с чужими или не легли — ещё раз
  const sv=vkSv(p,n,str.length);vkTry={sv,p,g,o:h.svn,l:str.length};cbSave();await vkSend('VKWebAppStorageSet',{key:'svn',value:sv},6000);
  vkSvn=sv;vkBuf=p;vkLen=str.length;vkTry=null;vkLast=raw;cloudBase=g;cbSave();
  clearTimeout(vkChkT);vkChkT=setTimeout(()=>vkCheck(sv,ks,str),2500*(1+vkFix)+Math.random()*1000);return 1;}
/* второй телефон глядел в оглавление раньше нашей записи и положил своё поверх, или его опоздавшие куски легли в наш набор: через 2,5 с смотрим. Наш набор испорчен — пишем заново; оглавление чужое и нашего счёта там нет — читаем, сливаем, пишем.
   Подряд — не больше 5 раз и всё реже */
let vkChkT=0,vkFix=0;
async function vkCheck(sv,ks,str,k){const own=()=>!cloudBusy&&vkSvn===sv&&cloudReady&&!cloudPending;try{if(!own())return;let m=vkKV(await vkSend('VKWebAppStorageGet',{keys:['svn'].concat(ks)},6000));if(!own()||!m.svn)return;
    if(m.svn===sv){if(ks.map(k=>m[k]||'').join('')===str){vkFix=0;return;}if(++vkFix>5)return;vkLast='';cloudSave(true);return;}
    vkTwo=Date.now();const h=m.svn,q=h.split(':'),k2=[];for(let i=0;i<Math.min(+q[1]||0,VK_MAXCH);i++)k2.push(q[0]+i);m=vkKV(await vkSend('VKWebAppStorageGet',{keys:['svn'].concat(k2)},6000));if(!own())return;
    const t=k2.map(k=>m[k]||'').join(''),me=JSON.parse(str);let d=null;try{if(m.svn===h&&t.length===+q[2]&&!vkMix(t,h))d=JSON.parse(t);}catch(x){}
    if(d&&LDG.keeps(me.stats,d.stats||{})&&!(me.gz&&d.gz&&d.gz.s===d.ts&&(+d.gz.L[1]||0)<(+me.gz.L[1]||0))&&(+d.runs||0)>=(+me.runs||0)&&(+d.kills||0)>=(+me.kills||0)){vkFix=0;if(!(k>1)&&vkUsed()<(vkPair()?250:600)){clearTimeout(vkChkT);vkChkT=setTimeout(()=>vkCheck(sv,ks,str,(k|0)+1),6000);}return;} // другой мог ещё дописывать — посмотрим ещё дважды
    if(++vkFix>5)return;cloudReady=false;STAT.ev('b3',{a:'obl',k:'dva'});vkCloudInit(2);}catch(e){}}
async function vkRun(){cloudBusy=true;if(vkTot0)vkCost=Math.max(5,Math.min(40,(vkCost+vkTot-vkTot0)/2));vkTot0=vkTot; /* цена записи — со всеми проверками и перечитываниями после прошлой */ let r=0,n=0,ak0=0;try{do{vkAgain=0;n=++cloudSeq;ak0=Date.now();r=await vkPut();}while(vkAgain&&r===1);vkErrN=0;vkTill=0;}
  catch(e){r=-1;vkErrT=Date.now();const w=Math.min(6e5,30000*Math.pow(2,vkErrN++))*(.9+Math.random()*.2);vkTill=vkErrT+w;cloudLater(w);} // паузы 30 с, 1, 2, 4, 8, 10 мин
  cloudBusy=false;if(r===1)cloudOk(n,ak0);else if(r===2){vkTwo=Date.now();cloudReady=false;STAT.ev('b3',{a:'obl',k:'dva'});setTimeout(()=>vkCloudInit(2),200+Math.random()*1300);}}
// битое облако: ещё 2 попытки через 10 с; не помогло — если на устройстве есть прогресс, пишем своё (битое облако всё равно не прочесть).
// Чистое устройство поверх битого не пишет: там прогресс ветерана, его вернёт старое устройство. Не вернуло за 3 суток — пишем, чтобы игрок не остался без облака
let vkRdN=0;
async function vkCloudInit(tries,again){try{const r=await vkLoadCloud(!(tries>0));vkRdN=0;cloudIn(r.empty?null:r.d);}
  catch(e){const bad=e.message==='bad';if(e.message==='wait')setTimeout(()=>vkCloudInit(0),15000+Math.random()*5000);
    else if(tries>0)setTimeout(()=>vkCloudInit(tries-1),bad||e.message==='nokey'?2000:10000);
    else if(bad&&S.runs>0&&(!BOOT.fresh||vkBadOld())){if(!again)setTimeout(()=>vkCloudInit(0,1),2000);else cloudIn(null);} // прежде чем писать поверх — ещё раз оба набора
    else setTimeout(()=>vkCloudInit(1),Math.min(3e5,60000*Math.pow(2,vkRdN++)));}}
function vkBadOld(){try{const t=+localStorage.getItem('bogatyr-bad'+AK.s)||0;if(!t){localStorage.setItem('bogatyr-bad'+AK.s,String(Date.now()));return false;}return Date.now()-t>2592e5;}catch(e){return false;}}
// VK web: высота окна под экран браузера (модерация VK 29.09: VKWebAppResizeWindow)
var VK_FIT={top:130,min:560,max:900,last:0,t:0};
function vkFit(vh){if(!vh||!window.vkBridge)return;
  var h=Math.round(Math.max(VK_FIT.min,Math.min(VK_FIT.max,vh-VK_FIT.top)));
  if(Math.abs(h-VK_FIT.last)<8)return;VK_FIT.last=h;
  var w=Math.max(600,Math.min(1000,window.innerWidth||911));
  window.vkBridge.send('VKWebAppResizeWindow',{width:w,height:h}).catch(function(){VK_FIT.last=0;});}
function vkFitInit(){try{
  window.vkBridge.subscribe(function(e){var d=e&&e.detail;
    if(d&&d.type==='VKWebAppUpdateConfig'&&d.data&&d.data.viewport_height){clearTimeout(VK_FIT.t);
      VK_FIT.t=setTimeout(function(){vkFit(d.data.viewport_height);},200);}});
  if(!OK)window.vkBridge.send('VKWebAppGetConfig').then(function(c){if(c&&c.viewport_height)vkFit(c.viewport_height);}).catch(function(){});
}catch(e){}}
async function initSDK(){
  if(PLAT==='vk'){
    // меню уже показано, мост VK и облако догружаем следом (VKWebAppInit может отвечать секунды)
    let cl=null;
    try{if(!window.vkBridge)await loadScript('js/vk-bridge.min.js').catch(function(){return new Promise(function(r){setTimeout(r,1500);}).then(function(){return window.vkBridge||loadScript('js/vk-bridge.min.js?r=2');});});
      await vkSend('VKWebAppInit',{},20000);VK=window.vkBridge;
      if(typeof SOC!=='undefined'){SOC.ready();updMore();} // «Друзья и игры» (только VK с мостом)
      adPreload('boot'); // pre: подгрузка ролика за награду сразу после моста (облако не ждём); «нет» — переспрашиваем в фоне
      adRedraw();vkFitInit(); // VK web: подогнать высоту окна под экран (без ожидания)
      VK.subscribe(e=>{const t=e.detail&&e.detail.type;
        if(t==='VKWebAppViewHide'){adHid=true;paused=true;setMuted(true);cloudFlush();}
        else if(t==='VKWebAppViewRestore'){adHid=false;if(!adShowing){paused=false;setMuted(false);}adBack();setTimeout(adBackChk,300);}});
      cl=vkCloudInit(2);
      vkSend('VKWebAppCheckNativeAds',{ad_format:'interstitial'}).then(r=>STAT.adChk('int',r&&r.result?1:0),()=>STAT.adChk('int',0));
    }catch(e){VK=null;}
    try{await cl;}catch(e){}
    if(typeof PAY!=='undefined'&&(!OK||okPayOn()))PAY.init(); // покупки VK (js/pay.js): после моста и облака (на маке без моста — только ?vk=1&paytest=1). BG-SHOP 29.10: в ОК — тоже, за ОКи (флаг okpay; ?bb2=-okpay — как раньше, в ОК покупок нет)
    return;
  }
  // Яндекс: меню тоже уже показано — SDK и облако догружаем следом
  if(window.YaGames){
    try{ysdk=await YaGames.init();
      try{langFromSDK(ysdk.environment.i18n.lang);}catch(e){} // язык Яндекса (js/i18n.js): главнее догадки, но не выбора игрока
      ysdk.on&&ysdk.on('game_api_pause',()=>{paused=true;setMuted(true);});
      ysdk.on&&ysdk.on('game_api_resume',()=>{if(adShowing)return;paused=false;setMuted(false);});
    }catch(e){ysdk=null;}
    if(ysdk&&typeof G!=='undefined'&&G&&!G.over&&!G.paused)YG.start(); // первый поход начался раньше, чем пришёл SDK
    try{ysdk&&ysdk.getFlags&&ysdk.getFlags().then(applyFlags).catch(()=>{});}catch(e){} // флаги из консоли Яндекса (межэкранная)
  }
  try{ysdk&&ysdk.features.LoadingAPI&&ysdk.features.LoadingAPI.ready();}catch(e){}
  sdkDone=true;if(!ysdk)adRedraw();if(ysdk)yCloud(3);else if(LOCAL)cloudReady=true; // на маке без SDK облака нет — только localStorage
  if(typeof PAY!=='undefined')PAY.init(); // покупки Яндекса (js/pay.js): постоянные — флаги, облако их объединит
}
let sdkDone=false;
/* Реклама (решение владельца 27.09): за награду — по желанию игрока; межэкранная — мягко, только между походами (interAfterRun).
   Межэкранная: после экрана итогов, со 2-го похода за всё время (решение 02.10; было с 4-го), не после первого похода захода, не чаще раза в 4 мин от ЛЮБОЙ рекламы,
   поход не короче 45 с; под флагами Яндекса (ADV). Никогда — посреди похода, при запуске, в первом походе. */
const VK_REAL=/[?&]vk_app_id=/.test(location.search);
const ADV={on:true,gap:4,from:2,sess:0,last:0,t0:Date.now(),early:180000}; // rules2510: t0/early — не в первые 3 мин захода (п. 5.1.5 VK) // from: решение владельца 02.10 — со 2-го похода за всё время (было 4)
try{ADV.last=+localStorage.getItem('bogatyr-ad')||0;}catch(e){}
// флаги: inter = 0/off — выключить; inter_gap — минут между рекламой (2–30); inter_from — с какого похода (2–30). Чужие значения не берём
function applyFlags(f){if(!f||typeof f!=='object')return;const num=(k,a,b)=>{const n=parseInt(f[k],10);return isFinite(n)&&n>=a&&n<=b?n:null;};let n;
  if(f.inter==='0'||f.inter==='off')ADV.on=false;else if(f.inter==='1'||f.inter==='on')ADV.on=true;
  if((n=num('inter_gap',2,30))!==null)ADV.gap=n;if((n=num('inter_from',2,30))!==null)ADV.from=n;}
function adMark(){ADV.last=Date.now();try{localStorage.setItem('bogatyr-ad',String(ADV.last));}catch(e){}}
// поход закончен и итоги забраны: показать межэкранную? (runT — длина похода, с). Считает походы захода — звать ровно раз за поход
function interReady(runT){ADV.sess++;const now=Date.now();if(ADV.last>now)adMark(); // часы перевели назад — отсчёт заново
  if(typeof PAY!=='undefined'&&PAY.own('no_ads'))return false;if(typeof BB2!=='undefined'&&BB2.grm&&BB2.grm.on())return false; /* BG-SHOP: «Дружинная грамота» */ // куплено «Без рекламы между походами»
  if(!ADV.on||S.runs<ADV.from||ADV.sess<2||!(runT>=45)||adBusy||adShowing||now-ADV.t0<ADV.early)return false;
  // STAT v1.2: положена, но не показана — ad int none: gap — рано после прошлой межэкранной, cap — рано после ролика за награду, nosdk — нет SDK/моста
  if(now-ADV.last<ADV.gap*60000){STAT.ad('int','none',now-lastIntT<ADV.gap*60000?'gap':'cap');return false;}
  const ok=PLAT==='vk'?!!VK||(!VK_REAL&&LOCAL):!!ysdk||LOCAL; // в настоящем VK без моста — нет; ?vk=1 на маке — заглушка
  if(!ok)STAT.ad('int','none','nosdk');return ok;}
let lastIntT=0; // когда была последняя межэкранная (в этом заходе) — отличить gap от cap
// STAT v1.2: adReq('int') перед показом (→ ms); итоги: show | none nofill (площадка не дала) | none nosdk (нет SDK/моста) | err (код/причина)
// rules2510 (п. 5.1.5 VK «явная загрузка»): перед межэкранной — короткая надпись «Загрузка…» (0,4 с) поверх перехода
function adLoading(fn){let d=null;try{d=document.createElement('div');d.id='adLoad';d.style.cssText='position:fixed;inset:0;z-index:9998;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.55);color:#fff;font:600 20px/1.2 sans-serif';d.textContent=L('Загрузка…','Loading…');document.body.appendChild(d);}catch(e){}
  setTimeout(()=>{try{if(d)d.remove();}catch(e){}fn();},400);}
function showInterstitial(cb0){adLoading(()=>showInter0(cb0));}
function showInter0(cb0){let done=false;const cb=()=>{if(done)return;done=true;adMark();if(cb0)cb0();};lastIntT=Date.now();
  if(PLAT==='vk'&&!VK){if(!VK_REAL&&LOCAL){STAT.adReq('int');STAT.ad('int','show','stub');stubAd(cb);}else{STAT.ad('int','none','nosdk');cb();}return;}
  if(VK){adOpen();STAT.adReq('int');vkSend('VKWebAppShowNativeAds',{ad_format:'interstitial'},60000).then(r=>{if(r&&r.result)STAT.ad('int','show');else STAT.ad('int','none','nofill');},e=>{if(adNoFill(e))STAT.ad('int','none','nofill');else STAT.ad('int','err',adErrCode(e));}).then(()=>{adClose();cb();vkSend('VKWebAppCheckNativeAds',{ad_format:'interstitial'}).then(r=>STAT.adChk('int',r&&r.result?1:0),()=>STAT.adChk('int',0));});return;}
  if(!ysdk){if(LOCAL){STAT.adReq('int');STAT.ad('int','show','stub');stubAd(cb);}else{STAT.ad('int','none','nosdk');cb();}return;}
  STAT.adReq('int');
  try{ysdk.adv.showFullscreenAdv({callbacks:{onOpen:adOpen,onClose:w=>{adClose();if(w!==false)STAT.ad('int','show');else STAT.ad('int','none','nofill');cb();},onError:()=>{adClose();STAT.ad('int','err','sdk');cb();},onOffline:()=>{adClose();STAT.ad('int','err','offline');cb();}}});}catch(e){adClose();STAT.ad('int','err','ex');cb();}}
// будет ли межэкранная после этих итогов (как interReady, но без счёта походов) — чтобы не предлагать «Друзья и игры» перед роликом
function interPeek(runT){const now=Date.now();if(typeof PAY!=='undefined'&&PAY.own('no_ads'))return false;if(typeof BB2!=='undefined'&&BB2.grm&&BB2.grm.on())return false; /* BG-SHOP: «Дружинная грамота» */
  if(!ADV.on||S.runs<ADV.from||ADV.sess+1<2||!(runT>=45)||now-ADV.last<ADV.gap*60000||now-ADV.t0<ADV.early)return false;return PLAT==='vk'?!!VK||(!VK_REAL&&LOCAL):!!ysdk||LOCAL;}
function stubAd(cb){const ad=$('ad'),tEl=$('adT');ad.classList.add('on');adOpen();let n=3;tEl.textContent=n;
  const it=setInterval(()=>{n--;tEl.textContent=n;if(n<=0){clearInterval(it);ad.classList.remove('on');adClose();cb();}},600);}
// можно ли показать рекламу: без SDK/моста кнопок «за рекламу» не рисуем (иначе нажатие даёт только «недоступна»); пока SDK Яндекса грузится — кнопки есть
function adOk(){if(PLAT==='vk')return (!!VK||(!VK_REAL&&LOCAL))&&adHave();return (!!ysdk||LOCAL||!sdkDone)&&adHave();}
/* ok2 (17.10, уроки Зины в ОК): кнопку «за рекламу» показываем, только когда ролик есть — без серых «⏳»-обманок. VK/ОК: есть = VK ответил на Check «готов» (adSt>0);
   «нет», «неизвестно» (ещё не спросили, ролик только что потрачен) и 30 с после отказа (adCoolT) — кнопок нет; Check у площадки не работает (2 ошибки подряд, adChkE) — как раньше: кнопка есть.
   Яндекс и мак (?vk=1, заглушка) — есть всегда, кроме 30 с после отказа; ?noad на маке — «ролика нет». Стало «есть»/«нет» — класс html.adno (CSS прячет уже нарисованные .btn.ad / [data-g] / .adx)
   и, если окна нет, вкладка перерисовывается (adVis). Флаг ok2ad (BB2) выключен → как v25.1. Награда — по-прежнему только за досмотр. */
let adChkE=0,adVisK=null;const AD_NOQ=/[?&]noad\b/.test(location.search);
function adHave(){if(typeof BB2==='object'&&BB2&&BB2.on&&!BB2.on('ok2ad'))return true;if(Date.now()<adCoolT)return false;if(!VK)return !AD_NOQ;return adSt>0||adSt===0&&adChkE>=2;}
function adVis(){let k;try{k=adOk();}catch(e){return;}const d=document.documentElement;if(d)d.classList.toggle('adno',!k);if(adVisK===k)return;const was=adVisK;adVisK=k;
  if(was===false&&k)setTimeout(adRe,0);} /* «нет»→«есть»: дорисовать кнопки во вкладке (без openTab — не пишем лишний STAT.screen), прокрутку сохраняем; «есть»→«нет» прячет CSS */
function adRe(){try{if((typeof G!=='undefined'&&G)||$('modal').classList.contains('on')||document.body.classList.contains('run')||typeof curTab==='undefined')return;
  const rT=({Village:renderVillage,Forge:renderForge,Map:renderMap,Heroes:renderHeroes,Quests:renderQuests})[curTab];if(!rT)return;const el=$('tab'+curTab),y=el?el.scrollTop:0;
  rT();try{BB2.hk('tab',curTab,el);}catch(e){}if(el&&y)el.scrollTop=y;}catch(e){}}
// SDK/мост пришёл или не пришёл — перерисовать открытую вкладку (кнопки рекламы)
function adRedraw(){setTimeout(()=>{try{if(typeof langRedraw==='function'&&!$('modal').classList.contains('on'))langRedraw();}catch(e){}},0);}
function adOpen(){adShowing=true;paused=true;setMuted(true);YG.stop();}
function adClose(noMark){adShowing=false;if(!noMark)adMark(); // noMark: ролик за награду НЕ показан (нет рекламы/ошибка) — паузу межэкранной не сдвигаем (fix-v23)
  paused=document.hidden;setMuted(document.hidden);if(G&&!G.over&&!G.paused&&!G.pauseOpen&&!$('modal').classList.contains('on'))YG.start();} // окно или пауза открыты — start() вызовет их закрытие
function adFail(){return L('Реклама сейчас недоступна, попробуй позже','Ad unavailable right now, try again later');}
function adShutTxt(){return L('Ролик закрыт до конца — награды нет','The video was closed early — no reward');} // код VK 4 / Яндекс onClose без onRewarded
/* adfix (03.10): «ролика нет» — VK отвечает ошибкой 20 ('No ads'), чаще всего на компьютере: ролик ещё не подгрузился, готов он бывает через 10–60 с.
   Раньше игрок видел «недоступна» и жал кнопку по 5–10 раз. Теперь:
   1) отказ «ролика нет» → один тихий автоповтор через AD_RETRY_MS под надписью «Ролик загружается…» (игра на паузе, нажать ничего нельзя);
   2) снова нет → не ошибка, а «Ролик будет через несколько секунд…»; кнопки «за рекламу» (AD_BTN_SEL) гаснут, игра в фоне раз в AD_POLL_MS спрашивает VK (Check);
      VK ответил «готов» (но не раньше AD_COOL_MIN) → кнопки загораются и «Ролик готов»; ответа нет — загораются сами через AD_COOL_MS.
      Нажатие по погасшей кнопке VK не дёргает — только «ещё загружается».
   3) заранее: Check при запуске и после каждого показа; если VK сказал «не готов» — переспрашиваем в фоне, пока не станет «готов» (см. pre ниже).
   Ответу Check «не готов» как запрету не верим (бывает ложным) — кнопку из-за него не гасим. Автоповтор — только на «ролика нет», не на закрытый ролик.
   Награда — по-прежнему только за досмотр (result:true / onRewarded) и один раз. Статистика: ok+c='retry' — спас автоповтор; none — ролика не было и после повтора.
   Тот же приём — во всех играх (журнал hobby-analytics/release-f/ads-fail.md, раздел «ОБРАЗЕЦ»). */
const AD_RETRY_MS=3000,AD_COOL_MS=30000,AD_COOL_MIN=8000,AD_POLL_MS=5000,AD_BTN_SEL='.btn.ad,[data-g]';let adCoolT=0,adCoolS=0,adDimT=0,adChkT=0,adRdyT=0;
function adErrCode(e){const d=e&&e.error_data||{};return d.error_code||d.error_reason||(e&&(e.error_type||e.message))||'';} // код VK, иначе причина словами — в статистику
function adShut(e){const d=e&&e.error_data||{};return +d.error_code===4;} // код VK 4 — игрок сам закрыл ролик раньше конца
function adNoFill(e){const d=e&&e.error_data||{};return +d.error_code===20||/no ads?\b/i.test(String(d.error_reason||''));}
function adSoon(){return adHave.ok2()?L('Ролика сейчас нет — кнопка вернётся, когда он будет','No video right now — the button will return when one is ready'):L('Ролик будет через несколько секунд — кнопка загорится, когда он загрузится','The video will be ready in a few seconds — the button will light up');}
/* pre (05.10, пачка 2): ролик за награду подгружаем ЗАРАНЕЕ и помним ответ. VKWebAppCheckNativeAds не только отвечает «есть/нет», но и просит VK загрузить ролик,
   поэтому «нет» переспрашиваем, пока не станет «есть» (раньше — 6 раз за 30 с и тишина): шаги AD_STEP (6 раз по 5 с, 4 раза по 15 с), дальше раз в AD_STEP_MAX (45 с).
   По таймеру не чаще раза в AD_ASK_MIN; в свёрнутой игре (adHid / document.hidden) и пока ролик на экране (adW) не спрашиваем — вернулись / ролик кончился → спросили сразу.
   Ответ «есть» перепроверяем, только если он старше AD_FRESH и на экране есть кнопка ролика.
   adSt: 1 — ролик готов, −1 — VK ответил «нет», 0 — неизвестно (не спрашивали / ролик только что показан / мост молчит). Два «нет» подряд → на кнопках ролика (AD_BTN_SEL) значок ⏳
   (data-adwait; нажать всё равно можно: «нет» — не запрет, показ сам попробует загрузить). Стало «есть» → значок уходит, «Ролик готов».
   Статистика: в событии ad поле pr — 1 «был готов к нажатию», 0 «VK говорил нет», нет поля — неизвестно (нужен STAT с 4-м параметром ad); при переходе «нет»→«есть» — adchk {f:'rew',w:секунд ждали,k:сколько «нет»,s:повод}.
   Имя adMark в Богатыре занято (время последней рекламы) — значок ставит adWaitMark. Образец: hobby-analytics/release-h/preload/preload-sample.md, раздел «ОБРАЗЕЦ». */
let AD_STEP=[5000,5000,5000,5000,5000,5000,15000,15000,15000,15000],AD_STEP_MAX=45000,AD_ASK_MIN=3000,AD_FRESH=120000,AD_LOOK_MS=20000;
let adSt=0,adStT=0,adAskT=0,adAsking=0,adAskN=0,adNoN=0,adNoT0=0,adStepN=0,adAskWhy='boot',adMarkT=0,adRdyToastT=0,adHid=false;
function adBtns(){const a=[];try{const q=document.querySelectorAll(AD_BTN_SEL);for(let i=0;i<q.length;i++)a.push(q[i]);}catch(e){}return a;}
function adLikely(){return !(VK&&adSt<0&&adNoN>=2);} // false — VK уже дважды подряд ответил «ролика нет»
function adPreload(why){if(!VK)return;clearTimeout(adChkT);if(typeof why==='string'){adAskWhy=why;adStepN=0;}
  if(document.hidden||adHid||adW)return; // свёрнуты или ролик на экране — молчим; вернёмся / ролик закончится — спросим (adBackChk, итог показа)
  const now=typeof why==='string'&&why!=='back'&&why!=='look'; // итог показа и запуск — спрашиваем сразу (ролик потрачен, прежний ответ устарел); опрос по таймеру — не чаще AD_ASK_MIN
  if(!now){const wait=adAsking?AD_ASK_MIN:adAskT+AD_ASK_MIN-Date.now();if(wait>0){adChkT=setTimeout(adPreload,wait);return;}}
  adAskT=Date.now();const id=adAsking=++adAskN; // ответ на прежний, уже устаревший вопрос не слушаем
  vkSend('VKWebAppCheckNativeAds',{ad_format:'reward'}).then(r=>{if(id!==adAskN)return;adAsking=0;adChkE=0;const ok=!!(r&&r.result);STAT.adChk('rew',ok?1:0);adAns(ok);},()=>{if(id!==adAskN)return;adAsking=0;adChkE++;STAT.adChk('rew',0);adAns(null);});}
function adAns(ok){const t=Date.now();if(ok==null)adVis();
  if(ok){if(adNoN)STAT.ev('adchk',{f:'rew',w:Math.round((t-adNoT0)/1000),k:adNoN,s:adAskWhy});
    const was=adSt<0&&adNoN>=2;adSt=1;adStT=t;adNoN=0;adStepN=0;adReady();
    adWaitMark();
    return;}
  if(ok===false){if(!adNoN)adNoT0=t;adNoN++;adSt=-1;adStT=t;adWaitMark();} // null — мост не ответил: состояние не трогаем, но спрашивать продолжаем
  adChkT=setTimeout(adPreload,AD_STEP[adStepN++]||AD_STEP_MAX);}
// ⏳ на кнопках ролика, пока VK говорит «нет» (окна перерисовываются — поэтому раз в секунду, только пока «нет»); вернёт true, если значок был на видимой кнопке и снят
function adWaitMark(){adVis();if(typeof BB2!=='object'||!BB2||!BB2.on||BB2.on('ok2ad'))return false;clearTimeout(adMarkT);const on=!adLikely(),q=on?adBtns():[];let seen=false,old=[];try{old=document.querySelectorAll('[data-adwait]');}catch(e){}
  for(let i=0;i<q.length;i++)if(!q[i].hasAttribute('data-adwait'))q[i].setAttribute('data-adwait','1');
  for(let i=0;i<old.length;i++){const b=old[i];if(q.indexOf(b)<0){b.removeAttribute('data-adwait');if(!on&&b.offsetParent)seen=true;}}
  if(on)adMarkT=setTimeout(adWaitMark,1000);return seen;}
// вернулись в игру или давно не спрашивали, а кнопка ролика на экране — спросить ещё раз
function adBackChk(tick){if(!VK||adBusy||document.hidden||adHid)return;
  if(adSt<1){if(tick!==1)adPreload('back');else if(Date.now()-adAskT>AD_STEP_MAX+2*AD_ASK_MIN)adPreload();return;} // по таймеру — только страховка, шаги не сбрасываем
  if(Date.now()-adStT<AD_FRESH)return;const q=adBtns();for(let i=0;i<q.length;i++)if(q[i].offsetParent){adPreload('look');return;}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)clearTimeout(adChkT);else setTimeout(adBackChk,300);});
setInterval(()=>adBackChk(1),AD_LOOK_MS);
function adReady(){if(Date.now()>=adCoolT)return;clearTimeout(adRdyT);adRdyT=setTimeout(()=>{if(Date.now()>=adCoolT)return;adCoolT=0;adDim();let vis=false;try{const q=document.querySelectorAll(AD_BTN_SEL);for(let i=0;i<q.length;i++)if(q[i].offsetParent)vis=true;}catch(e){}if(vis&&!adBusy&&!adHave.ok2())toast(L('Ролик готов — можно смотреть','The video is ready to watch'));},Math.max(0,adCoolS+AD_COOL_MIN-Date.now()));}
function adWait(on,txt,exit){let w=document.getElementById('adWait');if(!on){if(w)w.style.display='none';return;}
  if(!w){w=document.createElement('div');w.id='adWait';w.style.cssText='position:fixed;top:0;right:0;bottom:0;left:0;z-index:9999;background:rgba(0,0,0,.74);color:#fff;display:none;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;font-weight:800;font-size:20px;line-height:1.35';document.body.appendChild(w);}
  w.textContent=txt||L('Ролик загружается…','Loading the video…');
  if(exit){const n=document.createElement('div');n.style.cssText='margin-top:14px;font-weight:600;font-size:16px;max-width:340px';n.textContent=L('Ролик уже закрыт, а награды нет? Можно не ждать: подтвердится просмотр — награду отдам.','Video closed but no reward? No need to wait: once the view is confirmed, the reward is yours.');w.appendChild(n);
    const b=document.createElement('button');b.id='adExit';b.className='noenter';b.textContent=L('Продолжить без награды','Continue without the reward');b.style.cssText='margin-top:18px;min-height:52px;padding:12px 22px;border:0;border-radius:14px;background:#fff;color:#222;font:inherit;font-size:18px;cursor:pointer';b.onclick=exit;w.appendChild(b);}
  w.style.display='flex';}
// кнопки «за рекламу» гаснут, пока идёт пауза (окна перерисовываются — поэтому раз в секунду)
function adDim(){clearTimeout(adDimT);const off=Date.now()<adCoolT,o2=adHave.ok2();try{const q=document.querySelectorAll(AD_BTN_SEL);for(let i=0;i<q.length;i++)q[i].style.opacity=off&&!o2?'.45':'';}catch(e){}adVis();if(off)adDimT=setTimeout(adDim,1000);}
adHave.ok2=function(){return !(typeof BB2==='object'&&BB2&&BB2.on&&!BB2.on('ok2ad'));};
function adCool(){adCoolS=Date.now();adCoolT=adCoolS+AD_COOL_MS;adDim();adPreload('none');}
// пока ролик идёт, повторные нажатия не запускают второй (и не дают двойную награду)
/* adt (04.10): обрыв ролика через 60 с — перенос из «Зины» (образец: hobby-analytics/release-g/ads-timeout.md, раздел «ОБРАЗЕЦ»).
   Раньше показ ждал ответа VK 60 с (vkSend(…,60000)), потом писал «недоступна», а поздний «досмотрел» никто не слушал. Теперь:
   1) ответа ждём AD_WAIT_MS (180 с), игра на паузе рекламы;
   2) ролик закрылся, а ответа нет: по знаку «игрок вернулся» (adBack: вкладка видна, фокус, VK вернул игру, нажатие позже AD_TAP_MS; запасной знак — 60-я секунда)
      через AD_CHK_MS — «Проверяем просмотр ролика…», через AD_EXIT_MS — кнопка «Продолжить без награды»;
   3) вышли без ответа (кнопка или 180 с) — пауза снята, onFail, но ответ слушаем дальше. Поздний «досмотрел» — награда один раз (флаг paid) по правилу места:
      третий параметр showRewarded(cb,onFail,late). late() сам выдаёт награду, если она ещё уместна, иначе замену adLateGold(n) — золото по полной цене обещанного
      (цены в золоте нет — ECO.gift[0], как «Дар Жар-птицы»), и возвращает слова для надписи; вернул '' — выдавать нечего. Идёт другой ролик или игра свёрнута — награда ждёт;
   4) статистика (ms — мс от нажатия; STAT v1.2, раньше секунды w): ok c=slow / late / latec / late0; err c=timeout / exit (через AD_LATE_MS или при сворачивании; ответ ещё позже — dup:1); fail|skip c=late; err c=late:код.
   Числа — let (стенд их укорачивает). НОВАЯ КНОПКА РЕКЛАМЫ — ОБЯЗАТЕЛЬНО С late. */
let AD_WAIT_MS=180000,AD_SLOW_MS=60000,AD_CHK_MS=1500,AD_EXIT_MS=15000,AD_TAP_MS=5000,AD_LATE_MS=600000;
function adChk(){return L('Проверяем просмотр ролика…','Checking that the video was watched…');}
let adW=null,adPl='',adLateC=0;const adLateQ=[];
{const sp=STAT.place;STAT.place=function(p){adPl=String(p||'');return sp.apply(STAT,arguments);};} // место рекламы запоминаем сами: позднее событие пишется после следующих нажатий
// позднее событие ролика (после выхода игрока): ms — от нажатия (STAT v1.2; раньше — секунды w); x.p — место, x.dup — «ответ не пришёл» уже записано
function adStat(r,c,ms,x){const p={f:'rew',r:r,p:x&&x.p||adPl||'?',ms:ms};if(c!==''&&c!=null)p.c=String(c).slice(0,24);if(x&&x.dup)p.dup=1;if(x&&x.pr!=null)p.pr=x.pr;STAT.ev('ad',p);}
function adWatch(rel){adUnwatch();const w=adW={t0:Date.now(),back:0,rel:rel};w.tS=setTimeout(adBack,AD_SLOW_MS);w.tW=setTimeout(()=>{if(adW===w)rel('timeout');},AD_WAIT_MS);}
function adUnwatch(){const w=adW;if(!w)return;adW=null;clearTimeout(w.tS);clearTimeout(w.tW);clearTimeout(w.tC);clearTimeout(w.tE);adWait(0);}
function adBack(){const w=adW;if(!w||w.back)return;w.back=Date.now();
  w.tC=setTimeout(()=>{if(adW===w)adWait(1,adChk());},AD_CHK_MS);
  w.tE=setTimeout(()=>{if(adW===w)adWait(1,adChk(),()=>w.rel('exit'));},AD_EXIT_MS);}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)adBack();else adLateFlush();});
window.addEventListener('focus',adBack);window.addEventListener('pagehide',adLateFlush);
['pointerdown','touchstart','keydown'].forEach(n=>document.addEventListener(n,()=>{if(adW&&Date.now()-adW.t0>=AD_TAP_MS)adBack();},true));
function adLatePend(rec){adLateQ.push(rec);rec.tF=setTimeout(()=>adLateFin(rec),AD_LATE_MS);}
function adLateFin(rec){if(rec.fin||rec.hold)return;rec.fin=1;clearTimeout(rec.tF);const i=adLateQ.indexOf(rec);if(i>=0)adLateQ.splice(i,1);adStat('err',rec.exit?'exit':'timeout',rec.ms,{p:rec.p,pr:rec.pr});}
function adLateFlush(){adLateQ.slice().forEach(adLateFin);}
function adLateEnd(rec,r,c){const dup=rec.fin;rec.fin=1;clearTimeout(rec.tF);const i=adLateQ.indexOf(rec);if(i>=0)adLateQ.splice(i,1);if(dup&&r!=='ok')return;
  adStat(r,c,Date.now()-rec.t0,{p:rec.p,dup:dup,pr:rec.pr});}
// замена поздней награды, которая уже неуместна (поход кончился, окно закрыто): золото по ПОЛНОЙ цене обещанного; цены в золоте нет — ECO.gift[0]
function adLateGold(n){n=n>0?Math.round(n):ECO.gift[0];adLateC=1;S.gold+=n;ern('ad',n);save();try{setGold();}catch(e){}SND.coin();return L('держи золото: +','here’s gold: +')+fmtNum(n);}
let adBusy=false;
function showRewarded(cb0,onFail0,late0){
  if(adBusy)return;
  if(Date.now()<adCoolT){STAT.ad('rew','hold');toast(L('Ролик ещё загружается — подожди несколько секунд','The video is still loading — wait a few seconds'));if(onFail0)onFail0();adDim();return;} // пауза кнопок: площадку не дёргаем; STAT — «нажал по погасшей» (не чаще раза в 20 с, n)
  STAT.adReq('rew'); // STAT v1.2: нажатие → ms в итоговом ad
  adBusy=true;clearTimeout(showRewarded._t);showRewarded._t=setTimeout(()=>{adBusy=false;adWait(0);},AD_WAIT_MS*2+AD_RETRY_MS+15000);
  const t0=Date.now(),rec={p:adPl,t0:t0,fin:0};adPl='';if(VK&&adSt)rec.pr=adSt>0?1:0; // pre: был ли ролик готов к нажатию
  let paid=false,st=0; // st: 0 — ждём ответ, 1 — ответ получен, 2 — игрока отпустили без ответа (слушаем поздний)
  const cb=()=>{if(paid)return;paid=true;adBusy=false;cb0();},onFail=()=>{adBusy=false;onFail0&&onFail0();};
  const stat=(r,c)=>STAT.ad('rew',r,Date.now()-t0>=AD_SLOW_MS?c||'slow':c,{pr:rec.pr}); // pre: pr — был ли ролик готов к нажатию (нужен STAT с 4-м параметром); ms ставит модуль; место живёт до итога
  const rel=why=>{if(st)return;st=2;rec.ms=Date.now()-t0;rec.exit=why==='exit';adUnwatch();adClose();adPreload('exit');
    toast(rec.exit?L('Хорошо. Подтвердится просмотр — награду отдам','All right. Once the view is confirmed, the reward is yours'):L('Не дождались ответа о просмотре. Придёт — награду отдам','No answer about the view yet. When it comes, the reward is yours'));onFail();adDim();adLatePend(rec);};
  const lateOk=()=>{if(paid)return;rec.hold=1;if(adBusy||adShowing||document.hidden){setTimeout(lateOk,1000);return;} // другой ролик или игра свёрнута — подождём
    paid=true;adLateC=0;let m='';try{m=late0&&late0()||'';}catch(e){}
    adLateEnd(rec,'ok',m?(adLateC?'latec':'late'):'late0');if(m)toast(L('Просмотр подтвердился — ','View confirmed — ')+m);};
  if(PLAT==='vk'&&!VK){if(VK_REAL){STAT.ad('rew','fail','nobridge');toast(adFail());onFail();}else{STAT.ad('rew','ok','stub');stubAd(cb);}return;} // в VK мост не ответил — не даём награду даром; ?vk=1 на маке — заглушка
  if(VK){
    let tries=0;
    const go=()=>{clearTimeout(adChkT);if(adSt>0){adSt=0;adWaitMark();}adOpen();adWatch(rel);window.vkBridge.send('VKWebAppShowNativeAds',{ad_format:'reward'}).then(r=>{
        if(st===2){if(r&&r.result)lateOk();else adLateEnd(rec,'fail','late');return;}
        if(st)return;st=1;adUnwatch();adClose(!(r&&r.result));
        if(r&&r.result){stat('ok',tries?'retry':'');adPreload('shown');cb();}else{stat('fail','noresult');toast(adFail());adPreload('fail');onFail();}
      },e=>{
        if(st===2){adLateEnd(rec,'err','late:'+adErrCode(e));return;}
        if(st)return;adUnwatch();
        if(adNoFill(e)&&!tries){tries=1;adWait(1);adPreload('retry');setTimeout(()=>{adWait(0);go();},AD_RETRY_MS);return;} // ролика нет — один тихий повтор; игра остаётся на паузе (adClose — после него)
        st=1;adClose(1);if(adNoFill(e)){stat('none',adErrCode(e));toast(adSoon());adCool();}else{stat('err',adErrCode(e));toast(adShut(e)?adShutTxt():adFail());adPreload('err');}
        onFail();adDim();});}; // adDim: колбэк мог заново открыть окно с кнопкой — гасим её сразу
    go();return;}
  if(!ysdk){if(LOCAL){STAT.ad('rew','ok','stub');stubAd(cb);}else{STAT.ad('rew','fail',sdkDone?'nosdk':'loading');toast(sdkDone?adFail():L('Реклама ещё загружается, попробуй через пару секунд','Ads are still loading, try again in a few seconds'));onFail();}return;}
  let got=false;adWatch(rel);
  const lateY=f=>{if(!adBusy)adClose();f();}; // поздние колбэки Яндекса: ролик мог поставить паузу — снимаем, если не идёт другой
  ysdk.adv.showRewardedVideo({callbacks:{onOpen:adOpen,onRewarded:()=>{got=true;},
    onClose:()=>{if(st===2){lateY(()=>{if(got)lateOk();else adLateEnd(rec,'skip','late');});return;}if(st)return;st=1;adUnwatch();
      adClose();stat(got?'ok':'skip','');if(got)cb();else{toast(adShutTxt());onFail();}},
    onError:()=>{if(st===2){lateY(()=>adLateEnd(rec,'err','late'));return;}if(st)return;st=1;adUnwatch();
      adClose(1);stat('err','');toast(adFail());adCool();onFail();adDim();}}});
}

/* ================= звук: эффекты — синтез, музыка — записанные треки (ниже) =================
   Шины: звуки (S.vs) и музыка (S.vm) → компрессор → выход. S.sound — общий выключатель.
   При сворачивании и рекламе весь звук ставится на паузу (setMuted → AC.suspend). */
let AC=null,BUS=null;
function acResume(){if(AC&&AC.state!=='running'&&!muted){try{const p=AC.resume();if(p&&p.catch)p.catch(()=>{});}catch(e){}}}
// iOS после звонка/Siri ставит состояние «interrupted» — будим всё, что не «running»
function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();const cmp=AC.createDynamicsCompressor();cmp.threshold.value=-12;cmp.ratio.value=4;cmp.connect(AC.destination);
    BUS={sfx:AC.createGain(),mus:AC.createGain()};BUS.sfx.connect(cmp);BUS.mus.connect(cmp);volApply();}catch(e){}}
  acResume();return AC;}
function volS(){return S.vs==null?.8:S.vs;}
function volM(){return S.vm==null?.6:S.vm;}
let MDUCK=1; // приглушение музыки (пауза)
function musicDuck(v){MDUCK=v;volApply();}
function volApply(){if(!BUS)return;const on=S.sound?1:0,t=AC.currentTime;BUS.sfx.gain.setTargetAtTime(on*volS(),t,.05);BUS.mus.gain.setTargetAtTime(on*volM()*MDUCK,t,.15);}
function setMuted(m){muted=m;if(AC){try{const p=m?AC.suspend():AC.resume();if(p&&p.catch)p.catch(()=>{});}catch(e){}}}
// не больше 12 звуков одновременно (в толпе лишние пропускаем)
const VOX=[];function voice(d){const n=AC.currentTime;let j=0;for(let i=0;i<VOX.length;i++)if(VOX[i]>n)VOX[j++]=VOX[i];VOX.length=j;if(j>=12)return false;VOX.push(n+d);return true;}
// det — случайная расстройка ±5% (массовые звуки не «пилят»); атака 5 мс — без щелчка в начале
function tone(f,d,type,v,f2,delay,det){if(!S.sound||muted||!volS())return;const a=ac();if(!a||(det&&!voice(d)))return;const t=a.currentTime+(delay||0),k=det?rand(.95,1.05):1;
  const o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f*k,t);
  if(f2)o.frequency.exponentialRampToValueAtTime(f2*k,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v||.12,t+.005);g.gain.exponentialRampToValueAtTime(.001,t+d);
  o.connect(g).connect(BUS.sfx);o.start(t);o.stop(t+d+.02);}
let NB=null;
function noiseBuf(a){if(!NB){NB=a.createBuffer(1,a.sampleRate*.5,a.sampleRate);const ch=NB.getChannelData(0);for(let i=0;i<ch.length;i++)ch[i]=Math.random()*2-1;}return NB;}
function noise(d,v,freq,q,det){if(!S.sound||muted||!volS())return;const a=ac();if(!a||(det&&!voice(d)))return;
  const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain(),t=a.currentTime;s.buffer=noiseBuf(a);f.type='bandpass';f.frequency.value=(freq||1000)*(det?rand(.95,1.05):1);f.Q.value=q||1;
  g.gain.setValueAtTime(v||.2,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f).connect(g).connect(BUS.sfx);s.start(t);s.stop(t+d);}

/* ---------- музыка: записанные треки (audio/*.m4a, моно), авторы — в «Благодарностях» (ui.js, openCredits) ----------
   musicPlay('menu'|'run'|'boss'|null): меню и деревня — «Market Day», поход — «Zombies also love to play the fool», босс — «Brave Soldiers».
   Поток <audio loop> → Web Audio (см. upd0910 ниже) → шина BUS.mus (громкость S.vm, S.sound, musicDuck). До 09.10 был decodeAudioData (12–32 МБ в памяти).
   musTick() сам включает, меняет (кроссфейд ~1 с) и глушит (реклама/сворачивание → AC.suspend); после паузы трек продолжается с того же места.
   Поменять трек — MUSF (файл) и MUSK (какой экран какой трек); общий уровень — MUS_LVL, по трекам — MUS_TRK. */
const MUSF={market:'audio/market.m4a',battle:'audio/battle.m4a',boss:'audio/boss.m4a'},MUSK={menu:'market',run:'battle',boss:'boss'},MUS_LVL=.5;
const MUS_TRK={market:.45,battle:1,boss:.85}; // Market Day записан громче на ~7 дБ
/* upd0910: поток вместо decodeAudioData (образец — Гастроном/Покер): <audio loop> → createMediaElementSource → GainNode трека → BUS.mus.
   Браузер декодирует понемногу — в памяти не 12–32 МБ раскодированного трека, а только буфер потока. Пауза (реклама, сворачивание, AC.suspend) —
   элемент на паузе, потом продолжает с того же места. iOS: каждый <audio> надо один раз запустить в жесте — musPrime() из обработчика касаний (ui.js).
   NO_MUSIC (архив для хостинга VK без audio/) — элементы не создаём, запросов нет. Ошибка загрузки (404 и т. п.) — больше не просим ни один трек. */
function musicPlay(name){MUS.want=name;}
const MUS={want:null,el:{},g:{},ok:{},bad:{},tm:{},cur:null};
function musEl(n){if(window.NO_MUSIC||!AC||!BUS||!MUSF[n])return null;if(MUS.el[n]||MUS.bad[n])return MUS.el[n]||null;
  try{const a=new Audio();a.loop=true;a.preload='auto';a.setAttribute('playsinline','');a.addEventListener('error',()=>{for(const k in MUSF)MUS.bad[k]=1;if(MUS.cur===n)MUS.cur=null;});a.src=MUSF[n];
    const src=AC.createMediaElementSource(a),g=AC.createGain();g.gain.value=0;src.connect(g).connect(BUS.mus);MUS.el[n]=a;MUS.g[n]=g;}catch(e){MUS.bad[n]=1;}
  return MUS.el[n]||null;}
function musFade(n,to,dur){const g=MUS.g[n];if(!g||!AC)return;try{const t=AC.currentTime;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(to,t+dur);}catch(e){}}
function musGo(n){const a=musEl(n);if(!a)return;try{const p=a.play();if(p&&p.then)p.then(()=>{MUS.ok[n]=1;},()=>{});else MUS.ok[n]=1;}catch(e){}}
// в жесте (касание/клик): «разрешить» все треки на iOS — запустить беззвучно (громкость трека 0) и сразу остановить ненужные
function musPrime(){if(!AC||!BUS||!S.sound||!volM()||muted)return;for(const n in MUSF){const a=musEl(n);if(!a||MUS.ok[n])continue;
  try{const p=a.play();if(p&&p.then)p.then(()=>{MUS.ok[n]=1;if(MUS.cur!==n)a.pause();},()=>{});}catch(e){}}}
function musTick(){if(!AC||!BUS)return;const on=!!(S.sound&&volM())&&!muted&&!document.hidden,n=on?MUSK[MUS.want]||null:null;
  if(!n||AC.state!=='running'){for(const k in MUS.el){const a=MUS.el[k];if(!a.paused){musFade(k,0,.05);a.pause();}}MUS.cur=null;return;} // пауза — место трека сохраняется само
  if(MUS.cur===n){const a=MUS.el[n];if(a&&a.paused)musGo(n);return;}
  const old=MUS.cur;if(old&&MUS.el[old]){musFade(old,0,1);const a=MUS.el[old];clearTimeout(MUS.tm[old]);MUS.tm[old]=setTimeout(()=>{if(MUS.cur!==old){a.pause();try{a.currentTime=0;}catch(e){}}},1100);} // смена трека — старый с начала
  if(!musEl(n)){MUS.cur=null;return;}
  MUS.cur=n;clearTimeout(MUS.tm[n]);musGo(n);musFade(n,MUS_LVL*(MUS_TRK[n]||1),1);}
setInterval(musTick,200);
const SNDT={};
function thr(k,ms){const n=performance.now();if(SNDT[k]&&n-SNDT[k]<ms)return false;SNDT[k]=n;return true;}
let gemPitch=0,gemT=0;
const SND={
  hit(){if(thr('hit',70))noise(.06,.09,1800,2,1);},
  kill(){if(thr('kill',90))tone(rand(380,460),.08,'triangle',.07,160,0,1);},
  swing(){if(thr('sw',80))noise(.12,.08,2600,.7,1);},
  shoot(){if(thr('sh',70))tone(900,.06,'triangle',.04,500,0,1);},
  boom(){if(thr('bm',80)){noise(.25,.2,300,.8,1);tone(120,.2,'sine',.15,50,0,1);}},
  zap(){if(thr('zp',80)){noise(.18,.15,3500,.6,1);tone(1400,.12,'sawtooth',.05,200,0,1);}},
  gem(){const n=performance.now();if(n-gemT>600)gemPitch=0;gemT=n;if(thr('gem',60)){tone(700+gemPitch*40,.07,'sine',.07,0,0,1);gemPitch=Math.min(gemPitch+1,12);}},
  coin(){if(thr('coin',70)){tone(1200,.06,'square',.04,0,0,1);tone(1600,.1,'square',.04,0,.05);}},
  heal(){tone(500,.15,'sine',.1,900);},
  level(){[523,659,784,1047].forEach((f,i)=>tone(f,.18,'triangle',.1,0,i*.08));},
  hurt(){if(thr('hu',150)){tone(220,.15,'sawtooth',.1,90);noise(.1,.1,600);}},
  chest(){[392,523,659,784,1047].forEach((f,i)=>tone(f,.25,'triangle',.09,0,i*.1));},
  boss(){tone(110,.9,'sawtooth',.12,55);noise(.8,.15,200,.5);},
  whistle(){tone(1500,.6,'sine',.06,2400);tone(2000,.5,'sine',.035,1300,.15);},
  click(){tone(660,.05,'triangle',.07);},
  win(){[523,659,784,659,784,1047].forEach((f,i)=>tone(f,.3,'triangle',.1,0,i*.13));},
  lose(){[392,349,311,262].forEach((f,i)=>tone(f,.35,'triangle',.1,0,i*.18));},
  crit(){if(thr('cr',110))tone(1250,.08,'square',.045,1900,0,1);},
  tick(){if(thr('tk',60))tone(rand(1150,1350),.035,'triangle',.05);},          // рулетка сундука: «звон монет»
  reel(){tone(880,.12,'triangle',.09,1320);},                                   // ячейка рулетки остановилась
  combo(){[659,880,1175].forEach((f,i)=>tone(f,.14,'triangle',.08,0,i*.06));},  // «Раззудись плечо!»
  crack(){if(thr('ck',120)){noise(.14,.2,520,1.1);tone(160,.1,'triangle',.08,90);}} // пенёк/колода трещит
};

/* ================= вибрация: крит по вожаку/боссу, убит вожак, пришёл/повержен босс, эволюция, находки =================
   Выключатель — S.vib (по умолчанию вкл, в ⚙). Не чаще раза в 250 мс. VK — тактильный отклик моста (работает и на iPhone),
   иначе navigator.vibrate (в Safari на iPhone его нет — тогда тихо ничего). До первого касания браузер вибрацию не даёт — не зовём. */
let vibT=0;
function canVib(){return (PLAT==='vk'&&!!VK&&!OK)||typeof navigator.vibrate==='function';}
function vib(ms,strong){if(S.vib===0||muted||document.hidden||adShowing)return;const n=performance.now();if(n-vibT<250)return;vibT=n;
  try{if(PLAT==='vk'&&VK&&!OK){vkSend('VKWebAppTapticImpactOccurred',{style:strong?'heavy':'light'},2000).catch(()=>{});return;}
    const ua=navigator.userActivation;if(ua&&!ua.hasBeenActive)return;if(typeof navigator.vibrate==='function')navigator.vibrate(ms);}catch(e){}}

/* ================= качество эффектов: авто / много / мало =================
   Хранится только на этом устройстве (localStorage 'bogatyr-q'), в облако не идёт: у телефона и ПК разное железо.
   Авто: если в походе 3 секунды подряд меньше 40 кадров в секунду — «мало» (и так остаётся на этом устройстве).
   «Мало»: плотность экрана ≤1,5, частиц и цифр урона меньше, свечения у мелочи нет, потолок нечисти ×0,8 (а она на 25% крепче — сложность та же). */
const QL={mode:0,auto:0,n:0,sum:0,bad:0,last:0};
try{const q=JSON.parse(localStorage.getItem('bogatyr-q')||'{}');QL.mode=+q.mode||0;QL.auto=+q.auto||0;}catch(e){}
function qSave(){try{localStorage.setItem('bogatyr-q',JSON.stringify({mode:QL.mode,auto:QL.auto}));}catch(e){}}
function qLow(){return QL.mode===2||(QL.mode===0&&!!QL.auto);}
function qLowF(){return !QL.nf&&qLow();} // bb2 SPEED (флаг ql3 ставит QL.nf): «мало» больше не меняет число и крепость нечисти
// кадр похода: t — время кадра (мс). Считаем среднее за секунду; паузы, окна и первые секунды не считаем
function qFrame(t){if(QL.mode!==0||QL.auto)return;const gap=t-QL.last;QL.last=t;if(!(gap>0&&gap<250))return;QL.n++;QL.sum+=gap;
  if(QL.sum<1000)return;const fps=QL.n*1000/QL.sum;QL.n=0;QL.sum=0;QL.bad=fps<40?QL.bad+1:0;
  if(QL.bad>=3){QL.auto=1;qSave();if(typeof layout==='function')layout();}}

/* ================= тост ================= */
let toastT=0;
// тосты общего модуля покупок (js/pay.js пишет по-русски, модуль не меняем) — английский здесь
const TOAST_EN={'Покупка зачислена':'Purchase credited','Готово! Спасибо за покупку':'Done! Thanks for your purchase','Покупка не состоялась':'Purchase not completed','Покупки проверены — всё на месте':'Purchases checked — everything’s in place'}; // i18n:ru — ключи на русском
function toast(s){if(LANG==='en'&&TOAST_EN[s])s=TOAST_EN[s];const t=$('toast');t.textContent=s;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),String(s).length<=12?2500:Math.min(20000,5000+120*String(s).length));}   /* шутки-28.10: тост 5 с + 0,12 с/букву (до 20 с), короткий 2,5 с */

/* ================= день (для заданий) ================= */
function dayKey(t){const d=new Date(t||dayMs());return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function dayPrev(k){const [y,m,d]=k.split('-').map(Number);return dayKey(new Date(y,m-1,d-1).getTime());}

/* ================= таблицы рекордов: Яндекс (endless, kills, weekly) и VK (таблица друзей) =================
   В консоли Яндекс Игр нужно создать лидерборды с техническими именами 'endless', 'kills', 'weekly' и 'daily' (тип «число»). */
const LB={
  ok(){return !!(ysdk&&(ysdk.leaderboards||ysdk.getLeaderboards));},
  // setScore у Яндекса — не чаще раза в секунду: очередь, для каждой таблицы — только последнее значение, между вызовами 1,1 с
  q:{},busy:false,
  set(name,score){if(!ysdk)return;LB.q[name]=score;LB.pump();},
  async pump(){if(LB.busy)return;LB.busy=true;
    try{for(let k=Object.keys(LB.q)[0];k;k=Object.keys(LB.q)[0]){const score=LB.q[k];delete LB.q[k];
      try{if(YP&&YP.isAuthorized&&!YP.isAuthorized())continue;
        if(ysdk.leaderboards&&ysdk.leaderboards.setScore)await ysdk.leaderboards.setScore(k,Math.floor(score));
        else{const lb=await ysdk.getLeaderboards();await lb.setLeaderboardScore(k,Math.floor(score));}}catch(e){}
        await new Promise(r=>setTimeout(r,1100));}}
    finally{LB.busy=false;}},
  async get(name){if(!ysdk)return null;try{const o={quantityTop:10,includeUser:true,quantityAround:2};
    if(ysdk.leaderboards&&ysdk.leaderboards.getEntries)return await ysdk.leaderboards.getEntries(name,o);
    const lb=await ysdk.getLeaderboards();return await lb.getLeaderboardEntries(name,o);}catch(e){return null;}},
  authed(){return !YP||!YP.isAuthorized||YP.isAuthorized();},
  // после входа — другой игрок Яндекса: его облако читаем заново и сливаем с тем, что на устройстве (до этого в облако не пишем)
  async login(){try{await ysdk.auth.openAuthDialog();loginMerge=true;clearTimeout(cloudT);cloudT=0;cloudReady=false;cloudPending=null;YP=await ysdk.getPlayer({scopes:false});yCloud(3);return true;}catch(e){return false;}},
  // VK: таблица друзей (окно VK). Счёт — сколько нечисти одолено всего (в настройках приложения VK — турнирная таблица «по очкам»)
  vkFriends(){if(OK)return;if(!VK){toast('Таблица друзей откроется в игре ВКонтакте');return;} // i18n:ru — только VK (там всегда русский)
    vkSend('VKWebAppShowLeaderBoardBox',{user_result:typeof BB2!=='undefined'&&BB2.lbKills?BB2.lbKills():Math.floor(S.kills||0)},60000).catch(()=>toast('Таблица друзей сейчас недоступна'));} // i18n:ru — только VK (там всегда русский)
};

/* ================= возврат игрока: ярлык и оценка (Яндекс), избранное, экран «Домой», друзья (VK) =================
   Предлагаем по одному за сессию — после победы, не раньше 3-го похода; что показали или от чего отказались — помним в S.ask. */
const ASK={session:false,
  async next(){const A=S.ask;
    if(PLAT==='vk')return null; // VK: избранное/экран/друзья — модуль SOC (предложение в итогах, со 2-й сессии)
    if(!ysdk)return null;
    if(!A.short){try{const r=await ysdk.shortcut.canShowPrompt();if(r&&r.canShow)return {k:'short',t:L('Добавь ярлык игры на рабочий стол — возвращаться в один клик.','Add a desktop shortcut — come back in one click.'),b:L('📌 Добавить ярлык','📌 Add shortcut'),run:()=>ysdk.shortcut.showPrompt()};}catch(e){}A.short=1;}
    if(!A.rev){try{const r=await ysdk.feedback.canReview();if(r&&r.value)return {k:'rev',t:L('Нравится игра? Поставь оценку — так богатыря найдут другие.','Enjoying the game? Rate it — help others find the bogatyr.'),b:L('⭐ Оценить игру','⭐ Rate the game'),run:()=>ysdk.feedback.requestReview()};}catch(e){}}
    return null;}
};
