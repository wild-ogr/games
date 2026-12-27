/* uq-promenya.js — «Угадай про меня» (товар promenya, 7 гол.; только ВК — в ОК и Яндексе ссылок между игроками нет, DUEL_ON).
   Игрок отвечает на 10 готовых вопросов о себе (3 — бесплатно) и САМ отправляет ссылку. Близкий угадывает (всегда бесплатно) и сам шлёт ссылку со счётом назад.
   Сервера нет, всё в ссылке: #pm=<зерно>-<код ответов>-<кто я>[-<кто угадывал><счёт><метка>]. Свободного текста и имён нет — только номера готовых вариантов.
   Код ответов: 4^n + ответы, младшие разряды смешаны с зерном (чтобы не читались на глаз). S.uq.p. Выключатель ?off=uq.promenya (гости по старым ссылкам играют) */
(function(){'use strict';
var Q=window.UQ;if(!Q)return;var W=window;
var QS=[['Чай или кофе?',['Чай','Кофе','Какао','Просто вода']],['Какое у меня утро?',['Встаю раньше всех','Сплю до последнего','Строго по будильнику','Как получится']],['Какой отдых мне милее?',['Дача','Море','Диван и кино','Новый город']],
 ['Какое время года я люблю?',['Зиму','Весну','Лето','Осень']],['Что я возьму к чаю?',['Варенье','Конфеты','Пирог','Бутерброд']],['Кто мне милее?',['Кошки','Собаки','Птицы','Рыбки']],['Что я включу вечером?',['Старую комедию','Детектив','Музыку','Ничего, почитаю']],
 ['Какому подарку я обрадуюсь?',['Цветам','Книге','Вещи для дома','Чему-то вкусному']],['Что у меня получается на кухне?',['Суп','Блины','Салат','Только чай']],['Куда бы я на неделю?',['В горы','К морю','В деревню','В большой город']]];
var WHO=['Бабушка','Дедушка','Мама','Папа','Дочь','Сын','Внучка','Внук','Сестра','Брат','Подруга','Друг','Жена','Муж','Соседка','Сосед'];
function mix(seed,n){var x=Math.imul(seed^0x5bd1e995,2654435761)>>>0;x=(x^(x>>>15))>>>0;return x%Math.pow(4,n);}
function enc(seed,a){var n=a.length,v=0;for(var i=0;i<n;i++)v=v*4+a[i];return (Math.pow(4,n)+((v^mix(seed,n))>>>0)).toString(36);}
function dec(seed,s){var x=parseInt(s,36),n=x>=64&&x<128?3:x>=1048576&&x<2097152?10:0;if(!n)return null;var v=((x-Math.pow(4,n))^mix(seed,n))>>>0,a=[];for(var i=0;i<n;i++){a.unshift(v%4);v=Math.floor(v/4);}return a;}
function parse(s){var m=/[#&?]pm=([0-9a-z]{1,7})-([0-9a-z]{1,5})-([0-9a-f])(?:-([0-9a-f])([0-9a])([0-9a-z]{2}))?(?![0-9a-z-])/.exec(s);if(!m)return null;var seed=parseInt(m[1],36);if(!(seed>0&&seed<4e9))return null;
  var a=dec(seed,m[2]);if(!a)return null;var sc=m[5]!=null?parseInt(m[5],36):null;if(sc!=null&&sc>a.length)return null;return {seed:seed,c:m[2],a:a,w:parseInt(m[3],16),g:m[4]!=null?parseInt(m[4],16):null,sc:sc,id:m[4]!=null?m[4]+m[5]+m[6]+(a.length===3?'3':'a'):''};}
function on(){return typeof DUEL_ON!=='undefined'&&!!DUEL_ON;}
function link(seed,c,w,tail){return appLink('pm='+seed.toString(36)+'-'+c+'-'+w.toString(16)+(tail?'-'+tail:''));}
function P(){return S.uq&&S.uq.p||null;}
function whoGrid(id){return '<div class="uqOp" id="'+id+'">'+WHO.map(function(x,i){return '<button class="uqO noenter" data-i="'+i+'">'+x+'</button>';}).join('')+'</div>';}
function pickW(id,v,f){var c=$(id).children;[].forEach.call(c,function(b,i){b.classList.toggle('on',i===v);b.onclick=function(){SND.tap();[].forEach.call(c,function(z){z.classList.remove('on');});b.classList.add('on');f(i);};});}
function rt(x){return parseInt(x[1],36)/(x[4]==='3'?3.01:10);}
function res(p){if(!p||!p.r.length)return '';return '<h3 class="uqH3">Кто как тебя знает</h3><div class="uqRs">'+p.r.slice().sort(function(a,b){return rt(b)-rt(a);}).map(function(x){var n=parseInt(x[1],36),a=x[4]==='3'?3:10;return '<div><b>'+WHO[parseInt(x[0],16)]+'</b><span class="uqBar"><i style="width:'+Math.round(100*n/a)+'%"></i></span><em>'+n+' из '+a+'</em></div>';}).join('')+'</div>';}
var AV='<div class="uqTwo">'+portrait('valya','happy')+portrait('valerka','happy')+'</div>';
function open(bk){var own=Q.own('promenya'),p=P(),h=AV+'<h2 class="uqH">Угадай про меня</h2>'+Q.say('mihalych','happy','Ответь про себя — и отправь близким ссылку. Посмотрим, кто знает тебя лучше всех!');
  h+=res(p);if(p&&p.a)h+='<button class="btn violet noenter" id="uqSd">📨 Отправить мою загадку ещё раз</button>';
  h+=own?'<button class="btn accent" id="uq10">▶ '+(p&&p.a?'Новая загадка: 10 вопросов':'Ответить на 10 вопросов')+'</button>':'<button class="btn accent" id="uq3">▶ 3 вопроса — бесплатно</button>'+Q.buyBtn('promenya','10 вопросов');
  h+='<p class="uqNt">Угадывать может кто угодно, всегда бесплатно. Ответы — только из готовых вариантов. Ссылку отправляешь ты, игра сама никому не пишет.</p>';if(!own)h+='<h3 class="uqH3">Все вопросы</h3><ul class="uqUl">'+QS.map(function(q,i){return '<li>'+q[0]+(i<3?' <small>бесплатно</small>':'')+'</li>';}).join('')+'</ul>';
  var b=Q.page({t:'Угадай про меня',s:'загадка для близких',back:bk,h:h}),me=function(){open(bk);};
  if($('uqSd'))$('uqSd').onclick=function(){send(link(p.s[p.s.length-1],p.a,p.w));};if($('uq10'))$('uq10').onclick=function(){SND.tap();who(10,me);};if($('uq3'))$('uq3').onclick=function(){SND.tap();who(3,me);};
  Q.bindBuy(b,null,function(y){if(y)who(10,me);else me();});}
function send(l){SND.tap();shareLink(l,'promenya');}
function who(n,bk){var w=-1;Q.page({t:'Угадай про меня',s:'сначала — кто ты',back:bk,h:Q.say('mihalych','norm','Кем ты приходишься тем, кому отправишь? Так они поймут, от кого загадка.')+whoGrid('uqWh')+'<button class="btn accent" id="uqGo" disabled>Дальше →</button>'});
  pickW('uqWh',-1,function(i){w=i;$('uqGo').disabled=false;});$('uqGo').onclick=function(){if(w<0)return;SND.tap();mine(n,w,[],bk);};}
function mine(n,w,a,bk){var i=a.length,q=QS[i];
  var b=Q.page({t:'Угадай про меня',s:'вопрос '+(i+1)+' из '+n,cls:'uqQ',back:function(){if(i)mine(n,w,a.slice(0,-1),bk);else bk();},key:function(x){var j=+x.key-1;if(j>=0&&j<4)pick(j);},h:Q.say('mihalych','norm',i?'Отвечай как есть.':'Отвечай про себя, честно!')+'<div class="uqCard"><p class="uqQt">'+q[0]+'</p></div><div class="uqAs">'+q[1].map(function(x,j){return '<button class="ans noenter" data-j="'+j+'"><i>'+'АБВГ'[j]+'</i><span>'+x+'</span></button>';}).join('')+'</div>'});
  function pick(j){SND.tap();var z=a.concat(j);if(z.length<n)return mine(n,w,z,bk);
    var seed=1+Math.floor(Math.random()*2e9),u=Q.U(),c=enc(seed,z);if(!u.p)u.p={s:[],a:'',w:0,r:[]};u.p.s=u.p.s.concat(seed).slice(-5);u.p.a=c;u.p.w=w;Q.save();ready(seed,c,w,bk);}
  [].forEach.call(b.querySelectorAll('.ans'),function(x){x.onclick=function(){pick(+x.getAttribute('data-j'));};});}
function ready(seed,c,w,bk){SND.win();Q.page({t:'Загадка готова',s:'осталось отправить',back:bk,h:AV+Q.say('mihalych','happy','Готово! Отправь ссылку, кому захочешь. Угадают — пришлют счёт, и он появится здесь.')+'<button class="btn violet noenter" id="uqSd">📨 Отправить близким</button><button class="btn" id="uqOk">Готово</button>'});
  $('uqSd').onclick=function(){send(link(seed,c,w));};$('uqOk').onclick=function(){SND.tap();bk();};}
/* ---------- гость ---------- */
function guest(d){Q.page({t:'Угадай про меня',s:'загадка для тебя',back:null,h:AV+'<h2 class="uqH">'+WHO[d.w]+' загадывает!</h2>'+Q.say('mihalych','wow','Тут '+d.a.length+' '+Q.pl(d.a.length,'вопрос','вопроса','вопросов')+' про близкого человека. Проверим, хорошо ли ты его знаешь?')+'<button class="btn accent" id="uqGo">▶ Угадывать</button><button class="btn" id="uqNo">Потом</button>'});
  $('uqGo').onclick=function(){SND.tap();gu(d,0,'');};$('uqNo').onclick=function(){SND.tap();Q.menu();};}
function gu(d,i,bits){if(i>=d.a.length)return total(d,bits.split('1').length-1);var q=QS[i],r=d.a[i],a=[q[1][r]].concat(q[1].filter(function(x,j){return j!==r;}));
  Q.ask4({t:'Угадай про меня',back:Q.menu,say:{who:'mihalych',m:'norm',t:WHO[d.w]+' спрашивает:'},n:i,all:d.a.length,bits:bits,q:{q:q[0],a:a},done:function(ok){return {h:'<div class="uqStory"><b class="'+(ok?'y':'n')+'">'+(ok?'Угадано!':'А вот и нет!')+'</b><p>Ответ: '+q[1][r]+'.</p></div>',btn:i+1===d.a.length?'Итог':'Дальше →',next:function(){gu(d,i+1,bits+(ok?'1':'0'));}};}});}
function total(d,n){var all=d.a.length,g=-1;if(n>=all*.7){SND.win();confetti();}else SND.coin();
  Q.page({t:'Угадай про меня',s:'итог',back:null,h:AV+'<div class="uqAlb"><small>Угадано</small><h2>'+n+' из '+all+'</h2><p>'+(n>=all*.7?'Вот что значит близкий человек!':n>=all*.4?'Неплохо! Есть о чём ещё поговорить.':'Самое время позвонить и расспросить!')+'</p></div><div class="uqLb">А ты кто? Выбери — и отправь счёт обратно.</div>'+whoGrid('uqWh')+'<button class="btn violet noenter" id="uqSd" disabled>📨 Отправить счёт</button><button class="btn" id="uqOk">В игру</button>'});
  var id=('0'+Math.floor(Math.random()*1296).toString(36)).slice(-2);
  pickW('uqWh',-1,function(i){g=i;$('uqSd').disabled=false;});$('uqSd').onclick=function(){if(g>=0)send(link(d.seed,d.c,d.w,g.toString(16)+n.toString(36)+id));};$('uqOk').onclick=function(){SND.tap();Q.menu();};}
// вернулся счёт: своя загадка — записать (одна ссылка — одна строка), чужая — просто показать
function back(d){var p=P(),my=!!p&&p.s.indexOf(d.seed)>=0;if(my&&p.r.indexOf(d.id)<0){p.r=p.r.concat(d.id).slice(-12);Q.save();}
  Q.page({t:'Угадай про меня',s:'пришёл счёт',back:null,h:AV+'<div class="uqAlb"><small>'+WHO[d.g]+'</small><h2>'+d.sc+' из '+d.a.length+'</h2><p>'+(d.sc>=d.a.length*.7?'Знает как облупленного! Точнее — как родного.':'Угадано не всё. Зато есть повод поболтать!')+'</p></div>'+(my?res(p):'')+'<button class="btn accent" id="uqOk">Хорошо</button>'});$('uqOk').onclick=function(){SND.tap();Q.menu();};}
var inc=on()?parse(location.hash+'&'+location.search):null;
{var d0=window.duelIncoming;window.duelIncoming=duelIncoming=function(){if(inc&&!W.__demo){var d=inc;inc=null;try{STAT.ev('mod',{m:'promenya',a:'in',s:d.sc!=null?'back':'new'});}catch(e){}if(d.sc!=null)back(d);else guest(d);return true;}return d0.apply(this,arguments);};}
// мост и облако ответили раньше, чем загрузился этот файл: прежний duelIncoming уже отработал без нас
if(inc&&W.__sdkDone)duelIncoming();
Q.reg('promenya',{open:open,on:on,off:'10 вопросов о тебе — пусть близкие угадывают по ссылке. 3 вопроса бесплатно.'});
window.UQP={enc:enc,dec:dec,parse:parse,link:link,QS:QS,WHO:WHO};
})();
