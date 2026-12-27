(function(){'use strict';
var W=window,D=document;if(!W.UNIQ)return;var Q=UNIQ,ok=Q.ok;
var KIND=[['Дедушка','m'],['Бабушка','f'],['Мужчина','m'],['Женщина','f'],['Паренёк','m'],['Девушка','f']],NAMES=['Дядя Коля','Тётя Люба','Николаич','Светлана','Серёжка','Маришка'];
var COL=['#c9493f','#3d7fc1','#4f9a55','#8b62b5','#d98a2b','#4c5c70','#2f9c9a','#c4608f'];
var JOB=[
['🎣','Рыбак',[['Вчера взял вот такого! Руки шире не разводятся.','Руки у него шире, чем рыба. Записала: хвастовство, статья первая.'],['Кто трогал мою банку с червями?','Никто не трогал. Они сами ушли, от скуки.'],['Тише газуйте — рыбу распугаете!','До реки сорок минут автобусом. Нежная рыба пошла.'],['Встаю в четыре утра. Красота!','Знаю. Весь подъезд встаёт в четыре утра.'],['Окуня кому? Свежий!','Мне двух. И без рассказов.']]],
['🌱','Огородник',[['Рассаду на подоконник — и окно закрылось само.','Днём с огнём сидит. Зато с помидорами.'],['Багажник не для сумок, багажник для навоза!','Проветри двор, потом разговаривай.'],['Кабачки берите. Бесплатно. Пожалуйста.','Уже три под дверью нашла. Признавайся.'],['Огурцы пошли! Кто банки одолжит?','Банки дам. Вернёшь полными.'],['Лопата в машине — это не мусор, это план.','План у тебя третий год в багажнике лежит.']]],
['🎹','Музыкант',[['Гамма до мажор успокаивает двор.','Двор успокоится, когда ты закончишь.'],['Сигнальте в ля — у меня рояль настроен!','Слыхали? Теперь и гудеть надо по нотам.'],['Сегодня концерт. Вход через форточку.','Сижу в первом ряду. Семечки взяла.'],['Кто стучит по батарее — молодец, в ритм!','Это я стучала. Не для ритма.'],['Сыграть вам «Старый клён»?','Вот это сыграй. И погромче.']]],
['🔧','Мастер',[['Табуретку починю, кран починю, настроение — тоже.','Кран починен. Табуретка теперь качается вдвое лучше.'],['Дайте пять минут и отвёртку.','Дала утром. Вечер уже.'],['Лишняя деталь осталась. Значит, стало легче!','Лифт, говоришь, чинили? Пойду пешком.'],['Сверлю в последний раз, честное слово.','Последних раз я насчитала семь.'],['Скрипит — смажем, не скрипит — послушаем.','Меня не смазывай, я по делу скриплю.']]],
['🐈','Любимец котов',[['Мурка пришла завтракать. В третий раз.','А у меня она говорит, что голодная.'],['Осторожно, под «Нивой» кот думает!','Пусть думает. Хоть кто-то во дворе.'],['Кис-кис… Ой, это была шапка.','Шапку тоже покорми, чего уж.'],['Котята в добрые руки! Руки покажите.','Покажу. В одной пирожок, в другой веник.'],['Кот сел на капот — значит, машина тёплая.','Кот сел — значит, никто никуда не едет.']]],
['♟️','Шахматист',[['Выезд — та же партия: сначала думай, потом газуй.','Думает второй час. Водитель уже ужинает.'],['Конём ходи! То есть «Москвичом».','У нас все конём ходят. Через клумбу.'],['Шах! Ой, простите, это я в окно.','Мат в подъезде запрещён. Любой.'],['Партию на лавочке? Доска с собой.','Сажусь за белых. Они чище.'],['Ничья — тоже хороший результат.','Ничья, говоришь, лужа? Убирай пополам.']]],
['✂️','Рукодельник',[['Связано: три шарфа и чехол на зеркало.','Скоро и клумба в носках будет.'],['Кому пуговицу пришить? Недорого — за спасибо.','Мне. И поговорить.'],['Клубок укатился во двор. Кто поймает?','Мурка поймала. Теперь это её клубок.'],['Коврик в машину связать — вечер работы.','Год вяжет. Вечера длинные.'],['Занавески новые! Видно с дороги?','Видно. Водители притормаживают.']]],
['🔭','Мечтатель',[['Сегодня звёзды — хоть ведром собирай.','Ведро верни, оно для картошки.'],['Вот куплю палатку — и на море!','Пятый год едет. Привет морю.'],['Облако похоже на «Запорожец».','А «Запорожец» похож на облако. Дымит.'],['Если долго смотреть на двор, он улыбается.','Это я улыбаюсь. Из окна напротив.'],['Утром во дворе пахнет летом.','Это я пироги пеку. Заходи.']]]];
var SH=['{и} опять (поздоровался|поздоровалась) первым делом. Воспитание!','Свет у {р} до полуночи. Записала, но не осуждаю.','{и} — наш человек. Дверь придерживает.','Хорошо, когда в окне знакомое лицо.','{и} обещает не шуметь. Посмотрим.','С соседями нам повезло. Не всем, но нам — да.'];
var dr=null;
function cur(){return Q.U().n||null;}
function def(){return[0,0,1,NAMES[0],0];}
function draft(){if(!dr)dr=(cur()||def()).slice();return dr;}
function sx(t,a){var f=KIND[a[1]][1]==='f';return t.replace(/\{и\}/g,a[3]||NAMES[a[1]]).replace(/ у \{р\}/g,f?' у соседки':' у соседа').replace(/\(([^|()]*)\|([^|()]*)\)/g,f?'$2':'$1');}
function mix(h,k){var n=parseInt(h.slice(1),16),f=function(v){return Math.max(0,Math.min(255,Math.round(v*k)));};return'rgb('+f(n>>16)+','+f(n>>8&255)+','+f(n&255)+')';}
var HAIR=['#d9dde2','#c9ccd3','#4a3528','#7a4a2c','#c08a3e','#3a2a25'];
function svg(a,mood){var k=a[1],c=COL[a[2]],d=mix(c,.78),h=HAIR[k],f=KIND[k][1]==='f',o='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60" aria-hidden="true">';
if(k===3)o+='<path d="M14 30q-2-20 16-20t16 20q1 12-3 18H17q-4-6-3-18z" fill="'+h+'"/>';
if(k===5)o+='<path d="M42 16q12 4 9 24q-2 6-6 4q4-14-6-24z" fill="'+h+'"/>';
o+='<path d="M5 62q2-16 25-16t25 16z" fill="'+c+'"/><path d="M22 47q8 9 16 0l-2-3H24z" fill="'+(f?'#f3c7a5':'#fff')+'"/><path d="M25 40h10v7q-5 5-10 0z" fill="#e8b590"/><ellipse cx="30" cy="31" rx="12.5" ry="13.5" fill="#f3c7a5"/><circle cx="17.6" cy="32" r="2.6" fill="#e8b590"/><circle cx="42.4" cy="32" r="2.6" fill="#e8b590"/>';
o+=['<path d="M17 30q-1-7 3-10M43 30q1-7-3-10" stroke="'+h+'" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M14 21q2-12 16-12t16 12z" fill="'+d+'"/><path d="M12 21q14-5 30 0l9 2q-3 3-9 2H14z" fill="'+mix(c,.6)+'"/>',
'<path d="M16 29q-2-19 14-19t14 19q-6-9-14-9t-14 9z" fill="'+h+'"/><circle cx="30" cy="9.5" r="6" fill="'+h+'"/>',
'<path d="M17 28q-2-17 13-17t13 17q-3-7-7-8q-9 2-14 0q-4 3-5 8z" fill="'+h+'"/>',
'<path d="M16 30q-1-18 14-18t14 18q-3-9-12-11q-4 7-16 11z" fill="'+h+'"/>',
'<path d="M17 27q-3-16 11-16q3-3 6 0q11 1 9 16q-3-5-6-6l-3 3-4-4-5 4-3-3q-4 2-5 6z" fill="'+h+'"/>',
'<path d="M16 30q-1-19 14-19t14 19q-2-8-8-10q-10 1-14 1q-5 3-6 9z" fill="'+h+'"/><circle cx="43" cy="16" r="3" fill="'+c+'"/>'][k];
if(mood==='happy')o+='<path d="M22 31q2.5-3 5 0M33 31q2.5-3 5 0" stroke="#2c2420" stroke-width="1.8" fill="none" stroke-linecap="round"/>';else o+='<circle cx="24.6" cy="31" r="1.9" fill="#2c2420"/><circle cx="35.4" cy="31" r="1.9" fill="#2c2420"/>';
if(k<2)o+='<g fill="#fff" fill-opacity=".3" stroke="#5a5f6a" stroke-width="1.3"><circle cx="24.6" cy="31" r="4.2"/><circle cx="35.4" cy="31" r="4.2"/><path d="M28.8 31h2.4"/></g>';
o+='<circle cx="21" cy="36.5" r="2.4" fill="#f09a86" opacity=".55"/><circle cx="39" cy="36.5" r="2.4" fill="#f09a86" opacity=".55"/><path d="M29 33q2 2.5 0 3" stroke="#cf936c" stroke-width="1.3" fill="none"/>';
if(k===0)o+='<path d="M22 38.5q4-3 8-1q4-2 8 1q-4 2.500-8 .8q-4 1.700-8-.8z" fill="'+h+'"/>';
o+='<path d="M25 40.500q5 4 10 0" stroke="'+(f?'#c2473f':'#a5574a')+'" stroke-width="1.900" fill="none" stroke-linecap="round"/>';
return o+'</svg>';}
function talk(a,n){var j=JOB[a[4]];return j[2][((n%5)+5)%5];}
function talkHtml(a,n){var t=talk(a,n);return'<div class="uqTalk"><p><b>'+Q.esc(a[3]||NAMES[a[1]])+' '+JOB[a[4]][0]+'</b>'+Q.esc(t[0])+'</p><p class="sh"><b>Баба Шура</b>'+Q.esc(t[1])+'</p></div>';}
function keep(){var a=draft().slice();a[0]=Q.min();a[3]=Q.trim(a[3]);Q.U().n=a;Q.save();}
function open(w){var own=Q.own('sosed'),a=draft(),n=Q.day();
var h='<h2>🏠 Сосед в моём окне</h2><div class="uqWin" id="uqS"></div><div id="uqTk"></div>'
+'<div class="uqChips uqK">'+KIND.map(function(k,i){return'<button class="noenter'+(i===a[1]?' on':'')+'" data-k="'+i+'">'+k[0]+'</button>';}).join('')+'</div>'
+'<div class="uqCols">'+COL.map(function(c,i){return'<button class="sw noenter'+(i===a[2]?' on':'')+'" data-c="'+i+'" style="background:'+c+'" aria-label="Цвет одежды '+(i+1)+'">'+(i===a[2]?'✓':'')+'</button>';}).join('')+'</div>'
+'<label class="uqF"><span>Имя</span><input id="uqN" maxlength="10" autocomplete="off" spellcheck="false" enterkeyhint="done" value="'+Q.esc(a[3])+'"></label>'
+'<label class="uqF"><span>Занятие</span><select id="uqJ">'+JOB.map(function(j,i){return'<option value="'+i+'"'+(i===a[4]?' selected':'')+'>'+j[0]+' '+j[1]+'</option>';}).join('')+'</select></label>'
+'<div class="row">'+(own?'<button class="btn green noenter" id="uqOk">Готово</button>':Q.can('sosed')?Q.buyBtn('sosed','Заселить'):'')+'<button class="btn" id="mCancel">'+(own?'Отмена':'Не сейчас')+'</button></div>'
+'<p class="uqNote">Живёт в доме на главном и в «Моём дворе», каждый день спорит с бабой Шурой. Имя видишь только ты.'+(own?'':' Останется навсегда, менять можно сколько хочешь.')+'</p>';
var m=VY.modal(h);m.classList.add('uqCard');
function re(){D.getElementById('uqS').innerHTML=svg(a,'happy');D.getElementById('uqTk').innerHTML=talkHtml(a,n);}re();
function each(s,f){[].forEach.call(m.querySelectorAll(s),f);}
var inp=D.getElementById('uqN');Q.bindInput(inp,10,false,function(v){a[3]=v;re();});
each('[data-k]',function(b){b.onclick=function(){var k=+b.getAttribute('data-k');if(!a[3]||NAMES.indexOf(a[3])>=0)a[3]=inp.value=NAMES[k];a[1]=k;each('[data-k]',function(x){x.classList.toggle('on',x===b);});re();};});
each('[data-c]',function(b){b.onclick=function(){a[2]=+b.getAttribute('data-c');each('[data-c]',function(x){x.classList.toggle('on',x===b);x.textContent=x===b?'✓':'';});re();};});
var s=D.getElementById('uqJ');s.onchange=function(){a[4]=+s.value;n=Q.day();re();};s.addEventListener('keydown',function(e){if(e.key!=='Escape')e.stopPropagation();});
D.getElementById('uqTk').onclick=function(){n++;re();};
Q.bindBuy(m,keep,function(){if(Q.own('sosed')){keep();done();}});
var o=D.getElementById('uqOk');if(o)o.onclick=function(){keep();VY.hide();back();VY.toast('Сосед дома!',2000);};
D.getElementById('mCancel').onclick=function(){if(!own&&w==='offer')Q.no('sosed','sosed');dr=null;VY.hide();back();};}
function back(){ok(function(){if(UI.cur==='lavka')UI.lavka.render();else if(MY.isOpen())MY.render();else if(UI.cur==='home')UI.refresh();});}
function done(){var a=cur()||draft(),m=VY.modal('<h2>🔑 '+(KIND[a[1]][1]==='f'?'Соседка въехала!':'Сосед въехал!')+'</h2><div class="uqWin">'+svg(a,'happy')+'</div>'+talkHtml(a,Q.day())+'<div class="row"><button class="btn green" id="uqGo">К дому</button><button class="btn" id="mCancel">Закрыть</button></div>');m.classList.add('uqCard');
D.getElementById('uqGo').onclick=function(){VY.hide();goHome();};D.getElementById('mCancel').onclick=function(){VY.hide();back();};}
Q.reg('sosed',{votes:11,ru:1,open:open,icon:function(){return'<span class="uqWinS">'+svg(cur()||draft())+'</span>';},item:{perm:1,ic:'🏠',name:'Сосед в моём окне',desc:'Свой жилец: внешность, имя, занятие. Каждый день спорит с бабой Шурой',done:'Сосед въехал!'}});
function me(){return Q.own('sosed')?cur()||def():null;}Q.sosed=me;Q.sosedSvg=svg;
var w0=UI.who,n0=UI.whoName;UI.who=function(id,m){if(id==='uqs'){var a=me();if(a)return svg(a,m);}return w0.apply(this,arguments);};UI.whoName=function(id){if(id==='uqs'){var a=me();if(a)return a[3];}return n0.apply(this,arguments);};
homeSlots.push({id:'w-uqs',order:35,zone:'win',render:function(){var a=me();return a?{who:'uqs',t:a[3]||KIND[a[1]][0],s:'',mood:'happy'}:null;}});
function card(){var a=me();if(!a)return;var n=Q.day(),m=VY.modal('<h2>🏠 '+Q.esc(a[3]||KIND[a[1]][0])+'</h2><div class="uqWin">'+svg(a,'happy')+'</div><div id="uqTk">'+talkHtml(a,n)+'</div><div class="row"><button class="btn green" id="uqMo">Ещё словечко</button><button class="btn noenter" id="uqEd">✎ Изменить</button><button class="btn" id="mCancel">Закрыть</button></div>');m.classList.add('uqCard');
D.getElementById('uqMo').onclick=function(){n++;D.getElementById('uqTk').innerHTML=talkHtml(a,n);};D.getElementById('uqEd').onclick=function(){dr=null;open('card');};D.getElementById('mCancel').onclick=function(){VY.hide();};}
Q.sosedCard=card;var sd='';
UI.on('home',function(){setTimeout(function(){ok(function(){var a=me();if(!a||UI.cur!=='home')return;var g=null;[].forEach.call(D.querySelectorAll('#hHouse [data-res]'),function(x){if(x.getAttribute('aria-label')===(a[3]||KIND[a[1]][0]))g=x;});
if(g){g.setAttribute('role','button');g.setAttribute('tabindex','0');g.style.cursor='pointer';g.onclick=card;g.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();e.stopPropagation();card();}};}
if(sd!==String(Q.day())){sd=String(Q.day());RSH.say(sx(SH[Q.day()%SH.length],a));}});},160);});
Q.onYard(function(st){var a=me();if(!a)return;var e=D.createElement('button');e.className='uqRow uqSos noenter';e.innerHTML='<span class="uqRi"><span class="uqWinS">'+svg(a)+'</span></span><span class="uqRt">'+talkHtml(a,Q.day())+'</span>';e.onclick=card;var r=st.parentNode.querySelector('.uqRoad')||st;r.parentNode.insertBefore(e,r.nextSibling);});
})();