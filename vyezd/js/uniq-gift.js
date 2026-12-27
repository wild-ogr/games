(function(){'use strict';
var W=window,D=document;if(!W.UNIQ||!UNIQ.play||!W.UQGIFTLV)return;var Q=UNIQ,ok=Q.ok,LV=UQGIFTLV;
var A='0123456789ABCDEFGHJKLMNPQRSTUVWXYZ';
var IC=['❤️','🌷','🎄','🎂','⭐','🏡'],TX=['С днём рождения! Пусть все дороги будут свободны.','С праздником! Пусть дома всегда ждут.','С Новым годом! Мандаринов, снега и чудес.','С 8 Марта! Цвети и улыбайся.','С 23 Февраля! Крепкого здоровья и ровной дороги.','Просто так — потому что ты есть.','Спасибо тебе! За всё сразу.','Скучаю. Приезжай — двор свободен.','Мир? Я первый машину отгоню.','С новосельем! Пусть место у подъезда всегда найдётся.'];
var FR=['Без подписи','От мамы','От папы','От бабушки','От дедушки','От внуков','От сына','От дочки','От мужа','От жены','От брата','От сестры','От друга','От подруги','От соседей'];
var dr=[0,0,0],busy=0;
function sum(s){var n=11;for(var i=0;i<s.length;i++)n=(n*17+A.indexOf(s.charAt(i))*(i+3)+5)%997;return A.charAt(n%A.length);}
function mk(a){var s=A.charAt(a[0])+A.charAt(a[1])+A.charAt(a[2])+A.charAt(Math.floor(Math.random()*A.length))+A.charAt(Math.floor(Math.random()*A.length));return s+sum(s);}
function rd(c){c=String(c||'').toUpperCase().replace(/O/g,'0').replace(/I/g,'1').replace(/[^0-9A-Z]/g,'');if(c.length!==6)return null;for(var i=0;i<6;i++)if(A.indexOf(c.charAt(i))<0)return null;if(sum(c.slice(0,5))!==c.charAt(5))return null;
var a=[A.indexOf(c.charAt(0)),A.indexOf(c.charAt(1)),A.indexOf(c.charAt(2))];return a[0]<LV.length&&a[1]<TX.length&&a[2]<FR.length?{a:a,c:c}:null;}
function gg(){var u=Q.U();if(!u.g)u.g={h:[],u:[],r:[]};return u.g;}
var tmp='';
function give(){var g=gg();tmp='T'+Math.random().toString(36).slice(2,10);g.h.push(tmp);}
function real(t){t=String(t||'').replace(/[^0-9A-Za-z]/g,'').slice(-24);var g=gg(),i=g.h.indexOf(tmp);if(!tmp||i<0||!t)return;tmp='';g.h.splice(i,1);if(g.h.indexOf(t)<0&&!g.u.some(function(x){return x[0]===t;}))g.h.push(t);}
var pm0=W.payMark;W.payMark=function(v){var r=pm0.apply(this,arguments);if(tmp&&!/^x:/.test(v))ok(function(){real(v);});tmp='';return r;};
var cr0=PAY.credit;PAY.credit=function(x){var n=gg().h.length,p=cr0.call(PAY,x);if(x&&x.productID==='podarok'&&gg().h.length>n)ok(function(){real(x.purchaseToken);Q.save();});return p;};
function pic(a){var L=LV[a[0]];return'<div class="uqGift">'+Q.mini(L)+'</div><div class="uqPost"><b>'+TX[a[1]]+'</b>'+(a[2]?'<small>'+FR[a[2]]+'</small>':'')+'</div>';}
function opts(l,s){return l.map(function(x,i){return'<option value="'+i+'"'+(i===s?' selected':'')+'>'+x+'</option>';}).join('');}
function open(w){var g=gg(),has=g.h.length,h='<h2>🎁 Двор в подарок</h2><div id="uqS"></div>'
+'<div class="uqChips uqK">'+LV.map(function(l,i){return'<button class="noenter'+(i===dr[0]?' on':'')+'" data-l="'+i+'">'+IC[i]+' '+l[0]+'</button>';}).join('')+'</div>'
+'<label class="uqF"><span>Слова</span><select id="uqTx">'+opts(TX,dr[1])+'</select></label><label class="uqF"><span>От кого</span><select id="uqFr">'+opts(FR,dr[2])+'</select></label>'
+'<div class="row">'+(has?'<button class="btn green noenter" id="uqMk">🎁 Подарить'+(has>1?' (есть '+has+')':'')+'</button>':Q.can('podarok')?Q.buyBtn('podarok','Подарить'):'')+'<div class="row2"><button class="btn noenter" id="uqTry">Попробовать</button><button class="btn" id="mCancel">'+(has?'Закрыть':'Не сейчас')+'</button></div></div>'
+'<p class="uqNote">Близкий откроет двор бесплатно, а в конце увидит салют и твоё поздравление. Отправляешь ты сам: ссылкой или кодом. Одна покупка — один подарок, срока у него нет.</p>'
+(g.u.length?'<div class="uqSent"><b>Уже подарено</b>'+g.u.slice(-4).reverse().map(function(x){var r=rd(x[1]);return r?'<button class="noenter" data-u="'+x[1]+'">'+IC[r.a[0]]+' '+x[1]+' · '+FR[r.a[2]]+' ›</button>':'';}).join('')+'</div>':'')+'<button class="uqX noenter" id="uqCode">Мне прислали код</button>';
var m=VY.modal(h);m.classList.add('uqCard');function re(){D.getElementById('uqS').innerHTML=pic(dr);}re();
function each(s,f){[].forEach.call(m.querySelectorAll(s),f);}
each('[data-l]',function(b){b.onclick=function(){dr[0]=+b.getAttribute('data-l');each('[data-l]',function(x){x.classList.toggle('on',x===b);});re();};});
each('select',function(s){s.addEventListener('keydown',function(e){if(e.key!=='Escape')e.stopPropagation();});});
D.getElementById('uqTx').onchange=function(){dr[1]=+this.value;re();};D.getElementById('uqFr').onchange=function(){dr[2]=+this.value;re();};
each('[data-u]',function(b){b.onclick=function(){sent(b.getAttribute('data-u'));};});
var k=D.getElementById('uqMk');if(k)k.onclick=make;D.getElementById('uqTry').onclick=function(){run(dr.slice(),1);};D.getElementById('uqCode').onclick=enter;
Q.bindBuy(m,null,function(){if(gg().h.length)make();});
D.getElementById('mCancel').onclick=function(){if(!has&&w==='offer')Q.no('podarok','podarok');VY.hide();ok(function(){if(UI.cur==='lavka')UI.lavka.render();else if(MY.isOpen())MY.render();});};}
function make(){if(busy)return;busy=1;setTimeout(function(){busy=0;},600);var g=gg(),t=g.h.shift();if(!t)return;var c=mk(dr);g.u.push([t,c]);g.u=g.u.slice(-20);Q.save();ok(payFlush);Q.ev('podarok','gift');sent(c);}
function link(c){return ok(function(){if(PLAT==='vk'&&!OK){var m=/[?&]vk_app_id=(\d+)/.exec(location.search);return'https://vk.com/app'+(m?m[1]:'54791564')+'#uqg='+c;}if(OK)return OK_LINK||'';return location.origin+location.pathname+'#uqg='+c;},'');}
function copy(t){var bad=function(){VY.toast('Не вышло скопировать — запиши код',2600);},good=function(){VY.toast('Скопировано — вставь в сообщение близкому',2600);};
if(PLAT==='vk'&&VK){vkSend('VKWebAppCopyText',{text:t}).then(good,bad);return;}if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(good,bad);else bad();}
function sent(c){var r=rd(c);if(!r)return;var u=link(c),how='Тебе двор в подарок! Открой игру «Выезд»'+(OK||!/#/.test(u)?', там «Лавка» → «Ввести код подарка»: '+c:'')+'\n'+u;
var m=VY.modal('<h2>🎁 Подарок готов</h2>'+pic(r.a)+'<div class="uqCodeB">Код: <b>'+c+'</b></div><div class="row">'+(PLAT==='vk'&&VK&&!OK?'<button class="btn green noenter" id="uqSh">Отправить близкому</button>':'')+'<button class="btn noenter" id="uqCp">Скопировать '+(OK?'приглашение с кодом':'ссылку')+'</button><button class="btn" id="mCancel">Закрыть</button></div><p class="uqNote">Подарок сохранён: он останется в «Двор в подарок», отправить можно и завтра.</p>');m.classList.add('uqCard');
var s=D.getElementById('uqSh');if(s)s.onclick=function(){vkSend('VKWebAppShare',{link:u}).then(function(){},function(e){if(+((e&&e.error_data||{}).error_code)!==4)copy(how);});};
D.getElementById('uqCp').onclick=function(){copy(how);};D.getElementById('mCancel').onclick=function(){VY.hide();};}
function run(a,tst){Q.play({k:'gift',n:a[0]+1,lv:LV[a[0]],tod:'day',title:IC[a[0]]+' Подарок',sub:'',tip:'Нажимай на машину, у которой путь по стрелке свободен',line:TX[a[1]],
win:function(){ok(confetti);setTimeout(function(){ok(confetti);},700);setTimeout(function(){var m=VY.modal('<h2>🎆 '+(tst?'Так увидит близкий':'Это тебе!')+'</h2><div class="uqPost big"><b>'+TX[a[1]]+'</b>'+(a[2]?'<small>'+FR[a[2]]+'</small>':'')+'</div><div class="uqGift">'+Q.mini(LV[a[0]],{empty:1})+'</div><div class="row"><button class="btn green" id="mCancel">'+(tst?'Назад к подарку':'Спасибо!')+'</button></div>');m.classList.add('uqCard');
D.getElementById('mCancel').onclick=function(){VY.hide();G=null;goHome();if(tst)setTimeout(function(){open('back');},60);};},900);}});}
function got(c,w){var r=rd(c);if(!r)return false;var g=gg();if(g.r.indexOf(r.c)<0){g.r.push(r.c);g.r=g.r.slice(-10);Q.save();}ok(function(){STAT.ev('buy',{i:'podarok',r:'got',w:w});});
var m=VY.modal('<h2>🎁 Тебе подарили двор!</h2><div class="uqGift">'+Q.mini(LV[r.a[0]])+'</div>'+(r.a[2]?'<p class="uqPost"><small>'+FR[r.a[2]]+'</small></p>':'')+'<p class="uqNote">Освободи двор — внутри поздравление. Это бесплатно.</p><div class="row"><button class="btn green" id="uqGo">Открыть подарок</button><button class="btn" id="mCancel">Потом</button></div>');m.classList.add('uqCard');
D.getElementById('uqGo').onclick=function(){run(r.a,0);};D.getElementById('mCancel').onclick=function(){VY.hide();VY.toast('Подарок ждёт в Лавке: «Подарки мне»',2600);};return true;}
function enter(){var g=gg(),m=VY.modal('<h2>🎁 Подарки мне</h2><label class="uqF"><span>Код</span><input id="uqC" maxlength="8" autocomplete="off" autocapitalize="characters" spellcheck="false" enterkeyhint="done" placeholder="6 знаков"></label><div class="row"><button class="btn green noenter" id="uqGo">Открыть</button><button class="btn" id="mCancel">Закрыть</button></div>'
+(g.r.length?'<div class="uqSent"><b>Уже получено</b>'+g.r.slice(-4).reverse().map(function(c){var r=rd(c);return r?'<button class="noenter" data-u="'+c+'">'+IC[r.a[0]]+' '+LV[r.a[0]][0]+' · '+FR[r.a[2]]+' ›</button>':'';}).join('')+'</div>':''));m.classList.add('uqCard');
var i=D.getElementById('uqC');Q.bindInput(i,8,true,function(){});D.getElementById('uqGo').onclick=function(){if(!got(i.value,'code'))VY.toast('Такого кода нет — проверь буквы',2400);};
[].forEach.call(m.querySelectorAll('[data-u]'),function(b){b.onclick=function(){run(rd(b.getAttribute('data-u')).a,0);};});D.getElementById('mCancel').onclick=function(){VY.hide();};}
Q.reg('podarok',{votes:7,ru:1,open:open,item:{ic:'🎁',name:'Двор в подарок',desc:'Двор-поздравление для близкого. Он откроет его бесплатно',done:'Подарок твой — осталось отправить!',give:give}});
Q.gift={rd:rd,mk:mk,got:got,enter:enter,sent:sent,TX:TX,FR:FR,A:A};
shopSlots.push({id:'uqgift',order:6,render:function(){return Q.L(1,0)&&Q.part('podarok')&&(Q.can('podarok')||gg().r.length||gg().u.length)?'<button class="uqX noenter" id="uqEnt">🎁 Ввести код подарка</button>':null;},mount:function(e){var b=e.querySelector('#uqEnt');if(b)b.onclick=enter;}});
var hm=Q.link;
if(hm&&rd(hm)&&Q.part('podarok')){var nn=0,iv=setInterval(function(){if(++nn>400){clearInterval(iv);return;}var play=G&&!G.over&&(S.levelsDone||0)>0;if(VY.modalOn||play||!W.__sdkDone)return;clearInterval(iv);got(hm,'link');},700);}
})();