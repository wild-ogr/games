'use strict';
(function(){
var P=window.PL;if(!P||P.X.dar)return;
var esc=P.esc,F=P.F;
var T=['С любовью — просто так, без повода.','С днём рождения! Пусть каждый день приносит что-то приятное.','С Новым годом! Чая, тепла и хороших слов.','Это тебе для хорошего настроения.','Скучаю. Вот тебе история на вечер.','Спасибо тебе за всё!','Выздоравливай! А пока — уроки у бабы Зины.','Ты у меня умница. Разгадывай на здоровье!'];
var W=['','Твоя семья','Мама','Папа','Дочка','Сын','Внуки','Сестра','Подруга','Соседка'];
var X=P.X.dar={T:T,W:W},L=null,ph=0,sg=0;
(function(){var m=/^(\d)\.(\d)$/.exec(F().d.o||'');if(m&&T[+m[1]]){ph=+m[1];sg=+m[2];}})();
function me(){return(/[?&]vk_user_id=(\d+)/.exec(location.search)||[])[1]||'';}
function card(a,b){return'<div class="pl-dk"><i>'+(P.IC?P.IC[0]:'🎁')+'</i><b>Глава «Бабушкин сундук»</b><p class="pl-hand">'+esc(T[a]||T[0])+'</p>'+(W[b]?'<small>'+esc(W[b])+'</small>':'')+'</div>';}
P.dedic=function(){var r=F().d.r|0;return r?'<p class="pl-lb" style="margin-top:0">Это подарок</p>'+card(Math.floor((r-1)/10),(r-1)%10):'';};
function load(){if(!window.vkBridge||typeof vkSend!=='function')return Promise.resolve(L=[]);
return vkSend('VKWebAppStorageGetKeys',{count:1000,offset:0},8000).then(function(r){var k=((r&&r.keys)||[]).filter(function(x){return/^(darm|gift)_\d+$/.test(x);});if(!k.length)return[];
return vkSend('VKWebAppStorageGet',{keys:k},8000).then(function(g){var o={};((g&&g.keys)||[]).forEach(function(x){if(x.value)o[x.key]=x.value;});return Object.keys(o).filter(function(x){return x.slice(0,5)==='darm_';}).map(function(x){var id=x.slice(5);return{id:id,m:o[x],got:!!o['gift_'+id]};});});})
.then(function(a){L=a;return a;});}
X.load=load;
function free(){return(L||[]).filter(function(x){return!x.got;})[0];}
function got(){return(L||[]).filter(function(x){return x.got;}).length;}
function url(x){return SHR.link('#dar='+[me(),x.id,ph,sg,x.m].join('.'));}
var MSG='Тебе подарок: глава «Бабушкин сундук» от бабы Зины — десять уроков и одна добрая история. Открой ссылку, и глава твоя навсегда.';
X.foot=function(){return!free()&&!(L===null&&F().d.p);};
X.html=function(){var g=free(),n=got(),h='';
if(g)h+='<p><b>Подарок оплачен.</b> Выбери пожелание и отправь ссылку близкому человеку.</p>';else h+='<p>Подари близкому главу «Бабушкин сундук»: десять уроков, одна история и твоё пожелание.</p>';
if(L===null&&F().d.p)h+='<p class="pl-note">Проверяю подарки…</p>';
h+='<div id="plDk">'+card(ph,sg)+'</div>';
if(g)h+='<button type="button" class="btn green pl-go" id="plSend">Отправить подарок</button><button type="button" class="btn ghost pl-go" id="plCopy">Скопировать ссылку</button><p class="pl-note">Подарок достанется тому, кто первым откроет ссылку и нажмёт «Принять». Пока его не забрали, ссылку можно отправить ещё раз.</p>';
h+='<span class="pl-lb">Пожелание</span><div class="pl-ch pl-col">'+T.map(function(t,i){return'<button type="button" data-p="'+i+'" class="'+(i===ph?'on':'')+'">'+esc(t)+'</button>';}).join('')+'</div><span class="pl-lb">Подпись</span><div class="pl-ch">'+W.map(function(t,i){return'<button type="button" data-g="'+i+'" class="'+(i===sg?'on':'')+'">'+(t||'Без подписи')+'</button>';}).join('')+'</div>';
if(!g)h+='<ul class="pl-list"><li>После оплаты ты получишь ссылку</li><li>Отправляешь её ты — игра никому не пишет</li><li>Глава останется у человека навсегда</li><li>Один подарок — для одного человека</li></ul>';
if(n)h+='<p class="pl-note">Уже приняли подарков: '+n+'</p>';return h;};
X.mount=function(w){if(L===null)load().then(function(){P.re('dar');},function(){L=[];P.re('dar');});
[].forEach.call(w.querySelectorAll('[data-p],[data-g]'),function(b){b.onclick=function(){P.tap();var p=b.getAttribute('data-p');if(p!=null)ph=+p;else sg=+b.getAttribute('data-g');F().d.o=ph+'.'+sg;P.save();[].forEach.call(b.parentNode.children,function(x){x.classList.toggle('on',x===b);});w.querySelector('#plDk').innerHTML=card(ph,sg);};});
var s=w.querySelector('#plSend'),c=w.querySelector('#plCopy');
if(s)s.onclick=function(){P.tap();var g=free();if(!g)return;st('send');SHR.post(MSG,{k:'dar',link:url(g)});};
if(c)c.onclick=function(){P.tap();var g=free();if(!g)return;SHR.copy(MSG+'\n'+url(g)).then(function(ok){try{toast(ok?'Ссылка скопирована — вставь её в сообщение':'Не скопировалось — нажми «Отправить подарок»',2800);}catch(e){}});};};
X.bought=function(){var n=0;L=null;(function go(){load().then(function(){if(!free()&&n++<4){L=null;setTimeout(go,1500);return;}P.re('dar',1);},function(){if(n++<4)setTimeout(go,1500);else{L=[];P.re('dar',1);}});})();};
function st(r){try{STAT.ev('pl',{a:'dar',r:r});}catch(e){}}
P.X['dar!']={t:'Тебе подарок!',html:function(){var a=P.gift;return a?card(a.p,a.g)+'<p>Десять уроков от бабы Зины и одна добрая история. Глава останется у тебя навсегда, платить не нужно.</p><button type="button" class="btn green pl-go" id="plTake">Принять подарок</button><p class="pl-note" id="plTk"></p>':'<p>Подарок уже открыт.</p>';},
foot:function(){return false;},mount:function(w){var b=w.querySelector('#plTake'),t=w.querySelector('#plTk'),a=P.gift;if(!b)return;
function say(x,end){t.textContent=x;b.disabled=!end&&!0;if(end){b.disabled=false;b.textContent='Хорошо';b.onclick=function(){P.tap();if(end<2)P.giftOff();P.shut();};}}
b.onclick=function(){P.tap();b.disabled=true;t.textContent='Открываю…';
fetch(P.url+'?op=dar_claim',{method:'POST',body:JSON.stringify({app:(/[?&]vk_app_id=(\d+)/.exec(location.search)||[])[1]||'',q:location.search,from:a.u,oid:a.o,mac:a.m})}).then(function(r){return r.json();}).then(function(r){
st(r&&r.ok?'ok':String(r&&r.why||'err').slice(0,8));
if(r&&r.ok){F().d.r=1+a.p*10+a.g;P.giftOff();if(!P.own('gl_sunduk'))PAY.give('gl_sunduk');save();try{payFlush();}catch(e){}payAfter('gl_sunduk');P.need('gl_sunduk').then(function(){P.page('gl_sunduk','dar');});return;}
var y=r&&r.why;if(y==='used')say('Этот подарок уже принял кто-то другой.',1);else if(y==='own')say('Такая глава у тебя уже есть. Подарок цел — ссылку можно передать другому.',1);else if(y==='self')say('Это твой подарок. Отправь ссылку близкому человеку.',1);
else if(y==='bad'||y==='off')say('Подарок не открылся: ссылка неполная или подарок отменён. Попроси прислать её ещё раз.',1);else if(y==='config')say('Сейчас забрать подарок нельзя — неполадка у нас, не у тебя. Подарок не пропадёт: ссылка останется рабочей. Открой её позже.',2);else{b.disabled=false;t.textContent='Не получилось. Подожди минутку и нажми ещё раз.';}
},function(){b.disabled=false;t.textContent='Нет связи. Проверь интернет и нажми ещё раз.';});};}};
})();
