(function(){'use strict';
var W=window,D=document;if(!W.UNIQ||!W.UQCAR)return;var Q=UNIQ,L=Q.L,ok=Q.ok,C=UQCAR;
var DEF=[0,0,0,'ДЕД 001','Дедова'],CH=[['Дедова','Grandpa’s'],['Папина','Dad’s'],['Мамина','Mum’s'],['Первая','My first'],['Наша','Ours']];
var HI=[['Наша приехала! Я её по мотору узнаю.','Ours is here! I know that engine.'],['Ставь под окном — я пригляжу.','Park under my window — I’ll watch it.'],['Номер красивый. Я записала.','Lovely number. I wrote it down.'],['На такой мы с дедом на дачу ездили!','We drove one like this to the country house!'],
['Колёса чистые — значит, свой человек.','Clean wheels — a decent driver.'],['Сигналь тише, Мурка спит.','Honk quietly, the cat’s asleep.'],['Хорошая машина. С историей.','A good car. With a story.'],['Двор без неё — не двор.','The yard isn’t the same without it.']];
var dr=null;
function cur(){return Q.U().c||null;}
function draft(){if(!dr)dr=(cur()||[0,0,0,L(DEF[3],'GRAN 001'),L(DEF[4],'Grandpa’s').replace(/[^\w ]/g,function(x){return/[А-Яа-яЁё]/.test(x)?x:'';})]).slice();return dr;}
function obj(a){return{m:C.MOD[a[1]].id,c:C.COL[a[2]][0],n:a[3],t:a[4]};}
function svg(a,o){return C.svg(obj(a),o);}
function name(a){return a[4]||L(C.MOD[a[1]].n,C.MOD[a[1]].en);}
function keep(){var a=draft().slice();a[0]=Q.min();a[3]=Q.trim(a[3]);a[4]=Q.trim(a[4]);Q.U().c=a;Q.save();}
function open(w){var own=Q.own('nasha'),a=draft(),h='<h2>🚗 '+L('Наша машина','Our car')+'</h2><div class="uqStage" id="uqS">'+svg(a,{title:L('Наша машина','Our car')})+'</div>'
+'<div class="uqMods">'+C.MOD.map(function(m,i){return'<button class="uqM noenter'+(i===a[1]?' on':'')+'" data-m="'+i+'">'+C.svg({m:m.id,c:C.COL[a[2]][0]})+'<b>'+L(m.n,m.en)+'</b></button>';}).join('')+'</div>'
+'<div class="uqCols">'+C.COL.map(function(c,i){return'<button class="sw noenter'+(i===a[2]?' on':'')+'" data-c="'+i+'" style="background:'+c[0]+'" aria-label="'+L(c[1],c[2])+'">'+(i===a[2]?'✓':'')+'</button>';}).join('')+'</div>'
+'<label class="uqF"><span>'+L('Номер','Plate')+'</span><input id="uqN" maxlength="8" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done" value="'+Q.esc(a[3])+'"></label>'
+'<label class="uqF"><span>'+L('Подпись','Name')+'</span><input id="uqT" maxlength="12" autocomplete="off" spellcheck="false" enterkeyhint="done" value="'+Q.esc(a[4])+'"></label>'
+'<div class="uqChips">'+CH.map(function(c){var t=L(c[0],c[1]).replace('’','');return'<button class="noenter" data-t="'+t+'">'+t+'</button>';}).join('')+'</div>'
+'<div class="row">'+(own?'<button class="btn green noenter" id="uqOk">'+L('Готово','Done')+'</button>':Q.can('nasha')?Q.buyBtn('nasha',L('Забрать','Get it')):'')+'<button class="btn" id="mCancel">'+(own?L('Отмена','Cancel'):L('Не сейчас','Not now'))+'</button></div>'
+'<p class="uqNote">'+L('Номер игровой, видишь его только ты. Машина ездит в «Моём дворе», в дворы-головоломки не заезжает.','The plate is a toy one, only you can see it. The car lives in “My yard” and never enters the puzzles.')+(own?'':' '+L('Останется навсегда, менять можно сколько хочешь.','Yours forever, change it any time.'))+'</p>';
var m=VY.modal(h);m.classList.add('uqCard');
function re(){D.getElementById('uqS').innerHTML=svg(a);}
function each(s,f){[].forEach.call(m.querySelectorAll(s),f);}
each('[data-m]',function(b){b.onclick=function(){a[1]=+b.getAttribute('data-m');each('[data-m]',function(x){x.classList.toggle('on',x===b);});re();};});
each('[data-c]',function(b){b.onclick=function(){a[2]=+b.getAttribute('data-c');each('[data-c]',function(x){x.classList.toggle('on',x===b);x.textContent=x===b?'✓':'';});each('[data-m]',function(x,i){x.querySelector('svg').outerHTML=C.svg({m:C.MOD[i].id,c:C.COL[a[2]][0]});});re();};});
var n=D.getElementById('uqN'),t=D.getElementById('uqT');Q.bindInput(n,8,true,function(v){a[3]=v;re();});Q.bindInput(t,12,false,function(v){a[4]=v;re();});
each('[data-t]',function(b){b.onclick=function(){a[4]=t.value=b.getAttribute('data-t');re();};});
Q.bindBuy(m,keep,function(){if(Q.own('nasha')){keep();done();}});
var o=D.getElementById('uqOk');if(o)o.onclick=function(){keep();VY.hide();back();VY.toast(L('Готово: «'+name(cur())+'» во дворе','Done: “'+name(cur())+'” is in the yard'),2400);};
D.getElementById('mCancel').onclick=function(){if(!own&&w==='offer')Q.no('nasha','car');dr=null;VY.hide();back();};}
function back(){ok(function(){if(UI.cur==='lavka')UI.lavka.render();else if(MY.isOpen())MY.render();});}
function done(){var m=VY.modal('<h2>🎉 '+L('Машина твоя!','The car is yours!')+'</h2><div class="uqStage">'+svg(cur()||draft())+'</div>'+ok(function(){return shura(L(HI[0][0],HI[0][1]),'happy');},'')+'<p>'+L('Она ездит в «Моём дворе». Нажми на неё там — перекрасить или сменить номер.','It drives around “My yard”. Tap it there to repaint it or change the plate.')+'</p><div class="row"><button class="btn green" id="uqGo">'+L('Во двор','To the yard')+'</button><button class="btn" id="mCancel">'+L('Закрыть','Close')+'</button></div>');
m.classList.add('uqCard');D.getElementById('uqGo').onclick=function(){VY.hide();MY.open('yard');};D.getElementById('mCancel').onclick=function(){VY.hide();back();};}
Q.no=Q.no||function(){};
Q.reg('nasha',{votes:11,open:open,icon:function(){return svg(cur()||draft());},item:{perm:1,ic:'🚗',name:'Наша машина',desc:'Модель, цвет, свой номер и подпись. Ездит в «Моём дворе» всегда',done:'Машина твоя!',
en:{name:'Our car',desc:'Model, colour, your own plate and name. Drives around “My yard” forever',done:'The car is yours!'}}});
Q.car=function(){return Q.own('nasha')?cur()||draft():null;};Q.carSvg=svg;
Q.onYard(function(st){var a=Q.car();if(!a)return;var e=D.createElement('button');e.className='uqRoad noenter'+(ok(calm,false)?' calm':'');e.setAttribute('aria-label',L('Наша машина: перекрасить или сменить номер','Our car: repaint or change the plate'));
var h=HI[Q.day()%HI.length];e.innerHTML='<span class="uqSay">'+L(h[0],h[1])+'</span><span class="uqRide">'+svg(a)+'</span>';st.parentNode.insertBefore(e,st.nextSibling);e.onclick=function(){ok(function(){SND.horn();});dr=null;open('yard');};});
Q.onAlbum=function(g){if(!g||!Q.car()||D.getElementById('uqGar'))return;var b=D.createElement('button');b.id='uqGar';b.className='uqRow noenter';
b.innerHTML='<span class="uqRi">'+svg(Q.car())+'</span><span class="uqRt"><b>'+L('Наша машина','Our car')+'</b><small>'+Q.esc(name(Q.car()))+' · '+Q.esc(Q.car()[3])+'</small></span><span class="uqRp">✎</span>';b.onclick=function(){dr=null;open('gar');};g.insertBefore(b,g.firstChild);};
})();