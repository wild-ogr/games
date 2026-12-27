(function(){'use strict';
var W=window,D=document;if(!W.UNIQ||!UNIQ.play||!W.UQDETLV)return;var Q=UNIQ,ok=Q.ok,LV=UQDETLV,N=LV.length,FREE=2,SN=[14,15],PIC='lgbpdrvhqkxzcmseyyaw';
var ST=[
['morning','Помнишь наш подъезд? Лавочка слева, лавочка справа — и все на месте.','Дверь хлопнула — значит, лето началось. Все во двор!'],
['day','Голубятня дяди Гриши. Пока машины не уедут, голубей не выпустит.','Стая поднялась выше крыш. Мы задрали головы — и забыли про обед.'],
['day','Бельё на верёвках пахнет ветром. Заденешь простыню — будет разговор.','Простыни целы! Мы бегали между ними, как в лабиринте.'],
['day','Песочница — это порт, крепость и пекарня. Освободи подъезд для самосвала.','Куличик вышел ровный. Его съел понарошку весь двор.'],
['evening','«Рыба!» — и стол подпрыгнул. Доминошники просят не гудеть.','Дед выиграл пиджак, проиграл пиджак и ушёл в пиджаке.'],
['day','За гаражами — целая страна. Туда нельзя, поэтому все там.','Прыгали с крыши в сугроб. Мама не узнала. До сегодняшнего дня.'],
['day','Первый велосипед. Один на весь двор, кататься по очереди — круг.','Сзади бежали и держали. А потом, оказалось, уже не держали.'],
['day','Два ящика — ворота. Счёт семь — семь, играем до гола.','Гол! Окно цело, шапка потерялась, а нам хорошо.'],
['day','Приехала жёлтая бочка. Беги за бидоном, я место займу!','Бидон донесли. Почти полный. Кто пил — тот молчит.'],
['evening','Кто выше на качелях — тот космонавт. Очередь до вечера.','Казалось, ещё чуть-чуть — и достанешь до антенны.'],
['evening','Телевизор один на подъезд. Стулья несут из всех квартир.','Мультфильм кончился, а расходиться никто не захотел.'],
['day','Дядя Витя чинит «Запорожец». Весь двор подаёт ключи.','Завёлся! С третьего года, но завёлся.'],
['day','Август. Во дворе пахнет вишнёвым вареньем.','Пенку дали каждому. Самую вкусную — кто косточки вынимал.'],
['morning','Привезли картошку на зиму. Мешков — на весь подъезд.','Несли вдвоём один мешок и чувствовали себя взрослыми.'],
['day','Ночью навалило снега. К обеду — крепость с бойницами.','Крепость взяли дважды. Потом вместе грели варежки на батарее.'],
['evening','Ёлка посреди двора, гирлянда от третьего этажа. Скоро полночь!','Мандарины, снег и «С Новым годом!» с каждого балкона.'],
['day','Свадьба! Столы прямо во дворе. Жениха не пускают без выкупа.','Выкуп — шоколадка и песня. Танцевали до первых звёзд.'],
['evening','Проводы. Гармонь, пироги, и мама улыбается изо всех сил.','«Пиши!» — крикнули хором. Он писал. А потом вернулся.'],
['morning','Переезд. Шкаф, телевизор и кот в корзинке. Грузовик ждёт.','Обернулись — а двор машет. Всеми окнами сразу.'],
['evening','Памятный двор. Здесь всё, что помним: голубятня, качели, лавочка.','Двор вырос, мы выросли. А выйдешь — и снова зовут гулять.']];
function own(){return Q.own('detstvo');}
function stars(i){return+(Q.U().d||'').charAt(i)||0;}
function put(i,st){var d=Q.U().d||'';while(d.length<=i)d+='0';if(+d.charAt(i)<st){Q.U().d=d.slice(0,i)+st+d.slice(i+1);Q.save();}}
function count(){var n=0;for(var i=0;i<N;i++)if(stars(i))n++;return n;}
function next(){for(var i=0;i<N;i++)if(!stars(i))return i;return-1;}
function openL(i){return i<FREE||own();}
function go(i){if(!openL(i)){menu('lock');return;}
Q.play({k:'det',n:i+1,lv:LV[i],tod:ST[i][0],snow:SN.indexOf(i)>=0,title:'🕊 '+(i+1)+' из '+N,sub:'',tip:ST[i][1],line:ST[i][2],win:function(g,st){win(i,st);}});}
function win(i,st){var first=!stars(i);put(i,st);if(first&&count()===N){final(st);return;}
var nx=i+1<N?i+1:-1,lock=nx>=0&&!openL(nx),buy=lock&&Q.can('detstvo');
var m=VY.modal('<h2>'+Q.esc(LV[i][0])+'</h2><div class="big-stars">'+starsHtml(st)+'</div><div class="uqStory">'+ST[i][2]+'</div>'
+(buy?'<p class="uqNote">Дальше — ещё '+(N-FREE)+' дворов той же истории: хоккей, бочка кваса, Новый год, проводы…</p>':'')
+'<div class="row">'+(nx>=0&&!lock?'<button class="btn green" id="uqNx">Дальше: '+Q.esc(LV[nx][0])+' →</button>':buy?Q.buyBtn('detstvo','Открыть все'):'')+'<button class="btn" id="mCancel">Ко всем дворам</button></div>');m.classList.add('uqCard');
if(buy)payShown(['detstvo'],'det');
var b=D.getElementById('uqNx');if(b)b.onclick=function(){go(nx);};Q.bindBuy(m,null,function(){if(own())go(FREE);});D.getElementById('mCancel').onclick=leave;}
function leave(){VY.hide();G=null;goHome();setTimeout(function(){menu('back');},60);}
function mem(){var W1=400,h='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 230" role="img" aria-label="Памятный двор"><rect width="400" height="230" fill="#f7d9a8"/><circle cx="330" cy="46" r="22" fill="#ffefc2"/><rect y="34" width="280" height="86" fill="#d9825d"/><rect y="28" width="284" height="8" fill="#7a4a35"/>';
for(var i=0;i<6;i++)for(var j=0;j<2;j++)h+='<rect x="'+(14+i*45)+'" y="'+(46+j*36)+'" width="26" height="23" fill="'+((i+j)%3?'#ffe18a':'#8fc2e3')+'" stroke="#fff6e6" stroke-width="3"/>';
h+='<rect y="118" width="'+W1+'" height="112" fill="#8cc56a"/><path d="M0 230q190-70 400-60v60z" fill="#e2d3b0"/>';
[['t',330,66,70],['g',262,92,58],['b',14,112,58],['h',84,116,46],['q',142,112,50],['k',204,120,54],['l',24,170,50],['d',92,168,52],['v',154,176,44],['p',212,176,48],['c',270,164,50],['e',336,132,60],['x',334,186,40]].forEach(function(q){h+=Q.sprite(q[0],q[1],q[2],q[3]);});
return h+'<rect x="112" y="4" width="176" height="26" rx="8" fill="#fff"/><text x="200" y="22" text-anchor="middle" font-family="Rubik,Arial" font-weight="800" font-size="15" fill="#5a3f2b">Двор нашего детства</text></svg>';}
function memo(){var m=VY.modal('<h2>🕊 Памятный двор</h2><div class="uqPic">'+mem()+'</div><div class="uqStory">'+ST[N-1][2]+'</div><div class="row"><button class="btn green" id="uqAll">Все дворы</button><button class="btn" id="mCancel">Закрыть</button></div>');m.classList.add('uqCard');D.getElementById('uqAll').onclick=function(){menu('back');};D.getElementById('mCancel').onclick=function(){VY.hide();};}
function final(st){var m=VY.modal('<h2>Все 20 дворов! 🕊</h2><div class="big-stars">'+starsHtml(st)+'</div><div class="uqPic">'+mem()+'</div><div class="uqStory">'+ST[N-1][2]+'</div><p class="uqNote">Памятный двор теперь всегда в «Моём дворе». Любой двор можно пройти ещё раз.</p><div class="row"><button class="btn green" id="mCancel">Спасибо!</button></div>');m.classList.add('uqCard');D.getElementById('mCancel').onclick=leave;}
function menu(w){var o=own(),nx=next(),c=count(),h='<h2>🕊 Двор нашего детства</h2><div class="uqStory">20 дворов — одна история: от первого велосипеда до проводов.</div>'
+'<div class="row uqSt">'+(!o&&Q.can('detstvo')?Q.buyBtn('detstvo','Открыть все 20'):'')+(nx>=0&&openL(nx)?'<button class="btn green noenter" id="uqGo">Играть: '+Q.esc(LV[nx][0])+'</button>':'')+(c===N?'<button class="btn green noenter" id="uqMem">🕊 Памятный двор</button>':'')+'<button class="btn" id="mCancel">Закрыть</button></div>'
+'<div class="uqGrid">'+LV.map(function(a,i){var s=stars(i),op=openL(i);
return'<button class="uqD noenter'+(op?'':' lock')+(i===nx&&op?' nx':'')+'" data-i="'+i+'"><span><svg viewBox="0 0 60 60">'+Q.SP[PIC.charAt(i)]+'</svg></span><b>'+(i+1)+'. '+Q.esc(a[0])+'</b><small>'+(s?'★★★'.slice(0,s):op?(i<FREE&&!o?'бесплатно':'играть'):'🔒')+'</small></button>';}).join('')+'</div>'
+(o?'':'<p class="uqNote">Первые '+FREE+' двора — бесплатно, остальные '+(N-FREE)+' открываются одной покупкой и остаются навсегда. Обычные дворы как были, так и бесплатны.</p>');
var m=VY.modal(h);m.classList.add('uqCard','uqWide');
[].forEach.call(m.querySelectorAll('[data-i]'),function(b){b.onclick=function(){var i=+b.getAttribute('data-i');if(openL(i)){ok(function(){SND.tap();});go(i);}else{var q=m.querySelector('.uqSt');ok(function(){q.scrollIntoView({block:'center'});});VY.toast(Q.can('detstvo')?'Этот двор — после покупки':'Этот двор пока закрыт',1800);}};});
var g=D.getElementById('uqGo');if(g)g.onclick=function(){go(nx);};g=D.getElementById('uqMem');if(g)g.onclick=memo;
Q.bindBuy(m,null,function(){if(own())menu('buy');});
D.getElementById('mCancel').onclick=function(){if(!o&&w==='offer')Q.no('detstvo','detstvo');VY.hide();ok(function(){if(UI.cur==='lavka')UI.lavka.render();else if(MY.isOpen())MY.render();});};}
Q.reg('detstvo',{votes:21,ru:1,min:50,open:menu,icon:function(){return'<span class="uqWinS" style="background:#cfe8b8">'+'<svg viewBox="0 0 60 60">'+Q.SP.g+'</svg></span>';},item:{perm:1,ic:'🕊',name:'Двор нашего детства',desc:'20 дворов одной истории: голубятня, гаражи, Новый год. Первые 2 — бесплатно',done:'Все 20 дворов открыты!'}});
Q.det={go:go,menu:menu,memo:memo,ST:ST,FREE:FREE,count:count};
Q.onYard(function(st){if(!own()&&!count())return;var c=count(),e=D.createElement('div');e.className='uqLine';e.innerHTML='<button class="noenter" data-a="d">🕊 Двор детства: '+c+' из '+N+'</button>'+(c===N?'<button class="noenter" data-a="m">Памятный двор</button>':'');
var pane=D.getElementById('myPane'),l=pane.querySelectorAll('.uqLine'),r=l.length?l[l.length-1]:pane.querySelector('.uqSos')||pane.querySelector('.uqRoad')||st;r.parentNode.insertBefore(e,r.nextSibling);
e.querySelector('[data-a=d]').onclick=function(){menu('yard');};var m=e.querySelector('[data-a=m]');if(m)m.onclick=memo;});
})();