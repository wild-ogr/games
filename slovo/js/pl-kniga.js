'use strict';
(function(){
var P=window.PL;if(!P||P.X.kniga)return;
var esc=P.esc,F=P.F;
var T=['Сто уроков — это уже не «попробовать», это характер.','Помню твой первый урок. Буквы те же, а рука другая — уверенная.','Столько слов! Мне бы такой словарь в молодости.','Три сотни… Ой, со счёта сбилась. В общем, много!','Листаю и улыбаюсь. Хорошие были уроки.','Завуч спросила, чем гордимся. Показала эту страницу.','За такое раньше давали значок. Я даю пирожок.','Чай остыл, а я всё читаю. Интересная книга!','Усидчивость — редкая вещь. А у тебя её целый чемодан.','Тут и добавить нечего. Разве что варенья.',
'Слова любят тех, кто к ним возвращается.','Кот Ять уснул на этой странице. Говорит, самая тёплая.','Знаешь, что у нас общего? Мы оба не бросаем на половине.','Ещё сотня! Полка прогибается, а я довольна.','Если сложить все эти слова, выйдет дорога до самой дачи.','Соседки спрашивают, кто это такой умный. А я загадочно молчу.','Сегодня поставила чайник пораньше: есть что отметить.','Хорошая страница. Перечитаю зимой.','Не слово — а золото. И так целую сотню раз.','Горжусь. Просто горжусь, без шуток.'];
T[3]='Перечитала дважды. Второй раз — с удовольствием.';T[12]='Знаешь, что у нас общего? Начатое не бросаем.';
function day(n){var k=P.b36(n,2),h=F().h;for(var i=0;i+5<=h.length;i+=5)if(h.substr(i,2)===k)return parseInt(h.substr(i+2,3),36);return-1;}
function rec(n){if(day(n)>=0)return;F().h=(F().h+P.b36(n,2)+P.b36(P.day(),3)).slice(-265);P.save();}
function lvl(i){try{var l=LEVELS[i];return l&&l.w?l:null;}catch(e){return null;}}
var SAD=/^(бед|бол[ье]|стар|смерт|глуп|трус|жадн|слаб|устал|ненав|тюр|тоск|груст|преступ|наказ|убий|похор|клад[бв]|могил|вой[нс]|пьян|нищ|горе)/;
function long(n){var b='';for(var i=(n-1)*100;i<n*100;i++){var l=lvl(i);if(!l)return'';l.w.forEach(function(w){if(w[0].length>b.length&&!SAD.test(w[0]))b=w[0];});}return b;}
function yo(w){return(typeof DEFS_YO!=='undefined'&&DEFS_YO[w])||(typeof GLOSS_YO!=='undefined'&&GLOSS_YO[w])||w;}
function page(n,d,no){var w=long(n);return'<div class="pl-kp"><b>Урок '+n*100+'</b><small>'+(d>=0?P.date(d):no)+'</small>'+(w?'<p>Самое длинное слово сотни: <b>'+esc(yo(w))+'</b></p>':'')+'<p class="pl-hand">'+esc(T[(n-1)%T.length])+'</p></div>';}
var OLD='Дату тогда не записывали — книги ещё не было';
P.X.kniga={T:T,html:function(own){var f=F(),lv=+S.lv||0,c=Math.floor(lv/100),h='',i,st=day(0);
if(!own)return'<p>Книга о твоих уроках. Каждый сотый урок — новая страница: дата, самое длинное слово и пара строк от Зины.</p><h3>Так выглядит страница</h3>'+page(c+1,P.day(),'').replace(/<p>Самое[^]*?<\/p>/,'<p>Самое длинное слово сотни: <b>узнаем, когда дойдёшь</b></p>')+
'<p class="pl-note">Это образец. Твой ближайший сотый урок — '+(c+1)*100+'-й, до него осталось '+((c+1)*100-lv)+'.</p>'+P.nameHtml()+'<ul class="pl-list"><li>Даты ведём с сегодняшнего дня'+(c?', прошлые сотни впишем без даты':'')+'</li><li>Страницу можно сохранить картинкой</li><li>Книга продолжается, пока идут уроки</li></ul>';
h='<div class="pl-kt2"><b>Мои уроки</b>'+(f.n?'<span class="pl-hand">'+esc(f.n)+'</span>':'')+'<small>'+(st>=0?'Книгу завели '+P.date(st):'')+'</small><p>Пройдено уроков: <b>'+lv+'</b></p></div>';
h+='<p class="pl-note">Следующая страница — на уроке '+(c+1)*100+'. Осталось '+((c+1)*100-lv)+'.</p>';
if(c)h+='<button type="button" class="btn blue pl-go" id="plPic">Сохранить картинкой</button>';
for(i=c;i>0;i--)h+=page(i,day(i),OLD);return h+P.nameHtml();},
mount:function(w,own){var p=w.querySelector('#plPic');P.nameMount(w,function(){});if(p)p.onclick=function(){P.tap();pic();};
var c=Math.floor((+S.lv||0)/100);if(own&&c>5&&!long(c)&&!P.kl&&typeof ZBCH!=='undefined'&&ZBCH.load){P.kl=1;ZB.safe('pl:lv',function(){ZBCH.load().then(function(){P.re('kniga');},function(){});});}},
bought:function(){rec(0);P.dress();}};
function pic(){var c=Math.floor((+S.lv||0)/100),t=[],i;for(i=c;i>0&&t.length<8;i--){var d=day(i),w=long(i);t.push('Урок '+i*100+(d>=0?' — '+P.date(d):'')+(w?'. Слово: '+yo(w):''));}t.push(T[(c-1)%T.length]);P.sheet({h:'Мои уроки',sub:(F().n?F().n+' · ':'')+'пройдено уроков: '+(+S.lv||0),svg:[],text:t,file:'moi-uroki'});}
var f0=window.finishLevel;if(typeof f0==='function')window.finishLevel=function(g){var r=f0.apply(this,arguments);
ZB.safe('pl:kn',function(){if(r&&r.first&&g&&!g.daily&&!g.pl&&!g.fest&&P.own('kniga')&&S.lv>0&&S.lv%100===0&&S.lv===g.idx+1){rec(S.lv/100);var n=S.lv;setTimeout(function(){try{toast('Урок '+n+'! Зина записала его в книгу «Мои уроки»',3600);}catch(e){}},1800);}});return r;};
})();
