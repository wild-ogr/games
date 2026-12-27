(function(){'use strict';
var W=window,D=document;if(!W.UNIQ)return;var Q=UNIQ,ok=Q.ok;
var WHY=[['🎂','День рождения','С днём рождения!'],['💍','Годовщина','С годовщиной!'],['🏠','Новоселье','С новосельем!'],['👋','Встреча друзей','За встречу!'],['🎓','Важный день','Поздравляем!'],['🎈','Просто праздник','С праздником!']];
var ALL=[['shura','Пирог на столе, протокол закрыт. Гуляй!'],['tolik','Машины подождут. За тебя — компотом!'],['mihalych','Двор подмёл дважды. Для хорошего человека не жалко.'],['valerka','Я шары надул. Почти все сам!'],['mityai','Помню я праздники… Но этот лучше!']];
var OWN=[[['shura','Свечи я посчитала. Никому не скажу.'],['tolik','Год пробега — а мотор как новый!'],['mityai','Расти большой! То есть радуйся.']],[['shura','Столько лет вместе — и двор вас помнит.'],['mihalych','Клумбу к этому дню сберёг.'],['tolik','Крепкая сцепка — главное в дороге!']],[['shura','Соль у меня, хлеб у Вали. Заходите!'],['tolik','Диван затащим. Он влезет, я мерил.'],['valerka','А балкон у вас самый лучший!']],[['shura','Чайник ставлю самый большой.'],['mityai','Старый друг — как «Победа»: не ржавеет.'],['mihalych','Лавочку протёр. Садитесь все.']],[['shura','Мы всем подъездом кулаки держали!'],['valerka','Я тоже так хочу, когда вырасту!'],['tolik','Знал, что доедешь. На первой передаче, но доедешь!']],[['shura','Повод найдётся, был бы пирог.'],['mityai','Хороший день — уже праздник.'],['valerka','Ура! Можно не делать уроки?']]];
var MON=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'],DIM=[31,29,31,30,31,30,31,31,30,31,30,31];
var dr=null;function two(n){return(n<10?'0':'')+n;}
function now(){return ok(function(){return new Date(nowMs());},new Date());}
function md(d){return two(d.getMonth()+1)+two(d.getDate());}
function cur(){return Q.U().p||null;}
function draft(){if(!dr){var c=cur();dr=c?[c[0],c[1]||md(now()),c[2],c[3].slice()]:[0,md(now()),0,[]];}return dr;}
function nice(m){return+m.slice(2)+' '+MON[+m.slice(0,2)-1];}
function isDay(p,d){return!!p&&Q.isDay(p[1],d);}
function today(){return Q.own('prazd')&&isDay(cur(),now())?cur():null;}
function lines(w,s){var a=OWN[w].concat(ALL),o=[],u={};for(var i=0;i<a.length&&o.length<4;i++){var x=a[(i<3?i:3+(i-3+s)%5)];if(u[x[0]])continue;u[x[0]]=1;o.push(x);}return o;}
function ball(x,y,r,c,l){return'<path d="M'+x+' '+(y+r*1.2)+'q4 '+l/2+' 0 '+l+'" stroke="#7b8794" stroke-width="1" fill="none"/><ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+r*1.2+'" fill="'+c+'"/><ellipse cx="'+(x-r*.35)+'" cy="'+(y-r*.45)+'" rx="'+r*.22+'" ry="'+r*.35+'" fill="#fff" opacity=".65"/>';}
function garl(y){var h='<path d="M0 '+y+'Q100 '+(y+34)+' 200 '+(y+8)+'T400 '+y+'" stroke="#4a5b6c" stroke-width="1.5" fill="none"/>',C=['#e5484d','#ffc233','#3f9b57','#3f86ff','#ff8fc0'];
for(var i=0;i<14;i++){var x=14+i*28.6,t=x/200,b=t<1?t:t-1,yy=t<1?(1-b)*(1-b)*y+2*b*(1-b)*(y+34)+b*b*(y+8):(1-b)*(1-b)*(y+8)+2*b*(1-b)*(y-18)+b*b*y;h+='<path d="M'+(x-9)+' '+yy+'h18l-9 17z" fill="'+C[i%5]+'"/>';}return h;}
function table(x,y){return'<g transform="translate('+x+' '+y+')"><rect x="6" y="22" width="6" height="26" fill="#8a5a3a"/><rect x="128" y="22" width="6" height="26" fill="#8a5a3a"/><path d="M-4 12h148l5 18q-8 6-16 0q-8 6-16 0q-8 6-16 0q-8 6-16 0q-8 6-16 0q-8 6-16 0q-8 6-16 0q-8 6-15 0q-8 6-16 0q-6 5-15 0z" fill="#fff"/><path d="M-4 12h148v5H-4z" fill="#e5484d"/>'
+'<g transform="translate(52 -20)"><rect x="0" y="14" width="38" height="18" rx="3" fill="#f7d9b0"/><path d="M0 18q5 7 9.500 0t9.500 0t9.500 0t9.500 0v-4H0z" fill="#ff8fb0"/><rect x="8" y="4" width="3" height="10" fill="#3f86ff"/><rect x="18" y="4" width="3" height="10" fill="#3f9b57"/><rect x="28" y="4" width="3" height="10" fill="#ffc233"/><g fill="#ffb300"><circle cx="9.500" cy="1.500" r="2.500"/><circle cx="19.500" cy="1.500" r="2.500"/><circle cx="29.500" cy="1.500" r="2.500"/></g></g>'
+'<g transform="translate(104 -16)"><path d="M4 8h18q4 10-2 20H6Q0 18 4 8z" fill="#e0a92e"/><rect x="9" y="1" width="8" height="7" rx="2" fill="#c98f1b"/><path d="M22 18h6v4" stroke="#c98f1b" stroke-width="3" fill="none"/></g><g transform="translate(8 -4)"><path d="M0 6h14l-2 10H2z" fill="#6aa9e0"/><path d="M20 6h14l-2 10h-10z" fill="#e58a6a"/></g></g>';}
function svg(p,over,year){var w=WHY[p[2]],h='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 '+(over?260:210)+'" '+(over?'class="uqFo" aria-hidden="true"':'role="img" aria-label="Праздник во дворе"')+'>';
if(!over){h+='<rect width="400" height="210" fill="#bfe3f7"/><rect y="18" width="400" height="98" fill="#d9825d"/><rect y="12" width="400" height="8" fill="#7a4a35"/>';for(var i=0;i<8;i++)h+='<rect x="'+(16+i*48)+'" y="42" width="32" height="30" fill="'+(i%3?'#ffe18a':'#8fc2e3')+'" stroke="#fff6e6" stroke-width="3"/>';h+='<rect y="112" width="400" height="98" fill="#8cc56a"/><rect y="108" width="400" height="8" fill="#d8cdb4"/>';
[['shura',52],['tolik',112],['mihalych',232],['mityai',292]].forEach(function(q){h+=UI.who(q[0],'happy').replace('<svg','<svg x="'+q[1]+'" y="88" width="62" height="72"');});}
h+=garl(over?86:84)+table(over?128:134,over?196:154);
[[24,over?120:112,13,'#e5484d'],[46,over?106:98,12,'#ffc233'],[354,over?108:100,13,'#3f86ff'],[378,over?122:114,12,'#ff8fc0']].forEach(function(b){h+=ball(b[0],b[1],b[2],b[3],54);});
h+='<g><rect x="96" y="'+(over?4:3)+'" width="208" height="28" rx="8" fill="#fff" stroke="#e5484d" stroke-width="3"/><text x="200" y="'+(over?24:23)+'" text-anchor="middle" font-family="Rubik,Arial" font-weight="800" font-size="17" fill="#b3262b">'+w[2]+'</text></g>';
if(year)h+='<g transform="translate(346 190)"><rect x="-26" y="-13" width="52" height="24" rx="6" fill="#233247"/><text y="5" text-anchor="middle" font-family="Rubik,Arial" font-weight="800" font-size="15" fill="#ffd23f">'+year+'</text></g>';
return h+'</svg>';}
function cong(w,s){return'<div class="uqCong">'+lines(w,s).map(function(x){return'<p><span>'+UI.who(x[0],'happy')+'</span><span><b>'+Q.esc(UI.whoName(x[0]))+'</b>'+Q.esc(x[1])+'</span></p>';}).join('')+'</div>';}
function keep(){var a=draft();Q.U().p=[Q.min(),a[1],a[2],a[3].slice()];Q.save();}
function open(w){if(w!=='edit'&&today()){party();return;}var own=Q.own('prazd'),a=draft();
var mo=+a[1].slice(0,2),da=+a[1].slice(2);
function days(){var h='';for(var i=1;i<=DIM[mo-1];i++)h+='<option'+(i===da?' selected':'')+'>'+i+'</option>';return h;}
var h='<h2>🎈 Праздник во дворе</h2><div class="uqPic" id="uqS"></div>'
+'<div class="uqChips uqK">'+WHY.map(function(x,i){return'<button class="noenter'+(i===a[2]?' on':'')+'" data-w="'+i+'">'+x[0]+' '+x[1]+'</button>';}).join('')+'</div>'
+'<label class="uqF uqW"><span>Когда</span><select id="uqD" aria-label="День" style="flex:0 0 68px"></select><select id="uqMn" aria-label="Месяц">'+MON.map(function(x,i){return'<option value="'+(i+1)+'"'+(i+1===mo?' selected':'')+'>'+x+'</option>';}).join('')+'</select></label>'
+'<div class="row">'+(own?'<button class="btn green noenter" id="uqOk">Назначить</button>':Q.can('prazd')?Q.buyBtn('prazd','Устроить'):'')+'<button class="btn" id="mCancel">'+(own?'Отмена':'Не сейчас')+'</button></div>'
+'<div id="uqCg"></div><p class="uqNote">В этот день во дворе шары и стол, соседи поздравляют.'+(own?' День и повод можно поменять.':' Покупается один раз — отмечать можно каждый год, день и повод можно менять. День видишь только ты.')+'</p>'
+(a[3].length?'<p class="uqNote">📷 В альбоме: '+a[3].join(', ')+'</p>':'');
var m=VY.modal(h),d=D.getElementById('uqD'),mn=D.getElementById('uqMn');m.classList.add('uqCard');d.innerHTML=days();
function re(){D.getElementById('uqS').innerHTML=svg(a);D.getElementById('uqCg').innerHTML=cong(a[2],0);}re();
function set(){mo=+mn.value;da=Math.min(+d.value,DIM[mo-1]);a[1]=two(mo)+two(da);d.innerHTML=days();}
d.onchange=mn.onchange=set;[d,mn].forEach(function(s){s.addEventListener('keydown',function(e){if(e.key!=='Escape')e.stopPropagation();});});
[].forEach.call(m.querySelectorAll('[data-w]'),function(b){b.onclick=function(){a[2]=+b.getAttribute('data-w');[].forEach.call(m.querySelectorAll('[data-w]'),function(x){x.classList.toggle('on',x===b);});re();};});
function fin(){keep();if(today()){party();return;}VY.hide();back();VY.toast('🎈 Праздник назначен: '+nice(cur()[1]),2800);}
Q.bindBuy(m,keep,function(){if(Q.own('prazd'))fin();});
var o=D.getElementById('uqOk');if(o)o.onclick=fin;
D.getElementById('mCancel').onclick=function(){if(!own&&w==='offer')Q.no('prazd','prazd');dr=null;VY.hide();back();};}
function back(){ok(function(){if(UI.cur==='lavka')UI.lavka.render();else if(MY.isOpen())MY.render();else if(UI.cur==='home')UI.refresh();});}
function party(){var p=today();if(!p)return;var y=now().getFullYear(),nw=p[3].indexOf(y)<0;if(nw){p[3].push(y);p[3]=p[3].slice(-5);p[0]=Q.min();Q.save();dr=null;ok(function(){SND.win();});}
var m=VY.modal('<h2>'+WHY[p[2]][0]+' '+WHY[p[2]][2]+'</h2><div class="uqPic">'+svg(p,0,y)+'</div>'+cong(p[2],y%5)+'<p class="uqNote">📷 Снимок '+y+' года — в альбоме праздников.</p><div class="row"><button class="btn green" id="uqGo">Во двор</button><button class="btn noenter" id="uqEd">✎ Изменить</button><button class="btn" id="mCancel">Закрыть</button></div>');m.classList.add('uqCard');
D.getElementById('uqGo').onclick=function(){VY.hide();MY.open('yard');};D.getElementById('uqEd').onclick=function(){dr=null;open('edit');};D.getElementById('mCancel').onclick=function(){VY.hide();back();};}
function album(){var p=cur();if(!p||!p[3].length)return;var m=VY.modal('<h2>📷 Альбом праздников</h2>'+p[3].slice().reverse().map(function(y){return'<div class="uqPic">'+svg(p,0,y)+'</div>';}).join('')+'<div class="row"><button class="btn" id="mCancel">Закрыть</button></div>');m.classList.add('uqCard');D.getElementById('mCancel').onclick=function(){VY.hide();};}
Q.reg('prazd',{votes:7,ru:1,open:open,item:{perm:1,ic:'🎈',name:'Праздник во дворе',desc:'Шары, стол и поздравления соседей в выбранный день. Каждый год',done:'Праздник твой!'}});
Q.party=party;Q.festSvg=svg;Q.festToday=today;Q.festIsDay=isDay;
RSH.event(function(){var p=today();return p?{ic:WHY[p[2]][0],t:WHY[p[2]][2],s:'Соседи накрыли стол во дворе',go:party,cls:'uqfest'}:null;},-10);
Q.onYard(function(st){if(!Q.own('prazd'))return;var p=today(),c=cur(),e;
if(p){var s=st.querySelector('.myscn');if(s){e=D.createElement('div');e.className='uqFoW';e.innerHTML=svg(p,1);st.appendChild(e);}}
e=D.createElement('div');e.className='uqLine';e.innerHTML='<button class="noenter" data-a="o">🎈 '+(p?'Праздник сегодня!':c&&c[1]?'Праздник: '+nice(c[1]):'Назначить праздник')+'</button>'+(c&&c[3].length?'<button class="noenter" data-a="a">📷 Альбом</button>':'');
var pane=D.getElementById('myPane'),r=pane.querySelector('.uqSos')||pane.querySelector('.uqRoad')||st;r.parentNode.insertBefore(e,r.nextSibling);
e.querySelector('[data-a=o]').onclick=function(){dr=null;open('yard');};var al=e.querySelector('[data-a=a]');if(al)al.onclick=album;});
})();