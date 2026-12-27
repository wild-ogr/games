'use strict';
(function(){
var P=window.PL;if(!P||P.X.kot)return;
var esc=P.esc,F=P.F;
var C=[{t:'Чёрный',b:'#3b3a45',d:'#26252e',w:'#3b3a45',e:'#f2c335'},{t:'Белый',b:'#fbf7f0',d:'#d9d0c4',w:'#ffffff',e:'#4c9ad6'},{t:'Серый поло\u00ADсатый',b:'#a3a5ab',d:'#686b75',w:'#eceaea',e:'#79b04a',p:'s'},{t:'Трёх\u00ADцветный',b:'#fbf4ea',d:'#d8c7b2',w:'#ffffff',e:'#79b04a',p:'c'},
{t:'Сиам\u00ADский',b:'#f0dfc6',d:'#6b4c3c',w:'#f7ecda',e:'#4c9ad6',p:'m'},{t:'Дым\u00ADчатый',b:'#7d8ba0',d:'#5b687c',w:'#7d8ba0',e:'#e9a53a'},{t:'Чёрно-белый',b:'#3b3a45',d:'#26252e',w:'#ffffff',e:'#79b04a',p:'t'},{t:'Кремо\u00ADвый',b:'#f3cf9d',d:'#d9a766',w:'#fff4e2',e:'#5a9a6a',p:'s'}];
var N=['Барсик','Мурка','Пушок','Дымка','Маркиз','Снежок','Уголёк','Тимоша','Буся','Симка','Кузя','Муся','Тишка','Боня','Плюша','Пломбир','Изюм','Ватрушка','Кнопка','Клякса','Запятая','Ириска','Батон','Пончик','Зефир','Соня','Умка','Филя','Ночка','Василёк'];
var R=['{k}: мррр-мяу!','{k} мурлычет и щурится.','{k} просит почесать за ушком.','{k} слышит холодильник за два подъезда.','{k} караулит голубей. Голуби в курсе.','{k} делает вид, что занят делом.','{k} трётся о ногу. Это «здравствуй».','{k} греет место. Можно присесть рядом.','{k} считает снежинки. Дальше трёх не выходит.','{k} и Ять договорились: миска общая, диван по очереди.','{k} смотрит так, будто знает ответ.','{k} зевает. Зевай и ты — это полезно.','{k} ловит солнечный зайчик. Зайчик пока ведёт.','{k} мнёт лапками плед. Важная работа!','{k} мурлычет громче чайника.'];
R[5]='{k} сидит с важным видом.';
function eye(x,c){return'<ellipse cx="'+x+'" cy="40" rx="6" ry="7" fill="'+c.e+'"/><ellipse cx="'+x+'" cy="40" rx="2.4" ry="5.6" fill="#1d1b22"/><circle cx="'+(x+1.8)+'" cy="37.5" r="1.6" fill="#fff"/>';}
function sit(o){var c=C[o]||C[0],m=c.p==='m',ear=m?c.d:c.b,s='<svg viewBox="0 0 120 124" role="img" aria-label="Кот, '+c.t.toLowerCase()+'"><ellipse cx="60" cy="117" rx="42" ry="6" fill="#000" opacity=".16"/>';
s+='<g class="pl-tail"><path d="M88 106C112 106 114 82 104 70" fill="none" stroke="'+(m||c.p==='s'?c.d:c.b)+'" stroke-width="13" stroke-linecap="round"/>'+(c.p==='t'?'<path d="M105 74L104 70" stroke="#fff" stroke-width="13" stroke-linecap="round"/>':'')+'</g>';
s+='<path d="M60 52C88 52 94 86 93 104C92 116 84 117 60 117S28 116 27 104C26 86 32 52 60 52Z" fill="'+c.b+'" stroke="'+c.d+'" stroke-width="2"/>';
if(c.p==='s')s+='<path d="M31 84q9 3 13 1M29 96q9 3 14 1M89 84q-9 3-13 1M91 96q-9 3-14 1" stroke="'+c.d+'" stroke-width="4.5" fill="none" stroke-linecap="round"/>';
if(c.p==='c')s+='<path d="M76 58C92 66 94 88 92 98C80 98 72 84 76 58Z" fill="#e08a35"/><path d="M29 88C38 84 44 94 40 106C34 110 27 104 29 88Z" fill="#3b3a45"/>';
s+='<path d="M60 66C72 66 76 84 74 102Q60 110 46 102C44 84 48 66 60 66Z" fill="'+c.w+'"/><ellipse cx="46" cy="112" rx="13" ry="7.5" fill="'+(m?c.d:c.w)+'" stroke="'+c.d+'" stroke-width="1.6"/><ellipse cx="74" cy="112" rx="13" ry="7.5" fill="'+(m?c.d:c.w)+'" stroke="'+c.d+'" stroke-width="1.6"/>';
s+='<path d="M31 30L30 5L52 17Z" fill="'+(c.p==='c'?'#3b3a45':ear)+'" stroke="'+c.d+'" stroke-width="2" stroke-linejoin="round"/><path d="M89 30L90 5L68 17Z" fill="'+(c.p==='c'?'#e08a35':ear)+'" stroke="'+c.d+'" stroke-width="2" stroke-linejoin="round"/><path d="M35 23L35 12L45 18ZM85 23L85 12L75 18Z" fill="#f0a6a0"/>';
s+='<ellipse cx="60" cy="40" rx="34" ry="28" fill="'+c.b+'" stroke="'+c.d+'" stroke-width="2"/>';
if(c.p==='s')s+='<path d="M60 14v10M51 15l2 8M69 15l-2 8M27 42h8M28 49l7-2M93 42h-8M92 49l-7-2" stroke="'+c.d+'" stroke-width="4" stroke-linecap="round"/>';
if(c.p==='c')s+='<path d="M29 28Q38 14 54 13Q54 30 42 36Q32 38 27 40Q26 34 29 28Z" fill="#3b3a45"/><path d="M91 28Q82 14 68 13Q68 28 78 34Q88 38 93 40Q94 34 91 28Z" fill="#e08a35"/>';
if(m)s+='<ellipse cx="60" cy="46" rx="22" ry="17" fill="'+c.d+'" opacity=".88"/>';
s+=eye(47,c)+eye(73,c)+(m?'':'<ellipse cx="53" cy="53" rx="9" ry="6.5" fill="'+c.w+'"/><ellipse cx="67" cy="53" rx="9" ry="6.5" fill="'+c.w+'"/>')+'<path d="M56 47h8l-4 5z" fill="#e58a86"/><path d="M60 52v3M60 55q-4 5-9 1M60 55q4 5 9 1" stroke="'+(m?'#2a1c16':o===0||o===5?'#15141a':'#5d4a3c')+'" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
return s+'<path d="M40 52L20 49M40 56L22 59M80 52L100 49M80 56L98 59" stroke="'+(o===0||o===5||o===6?'#cfcfd6':'#8a7a6a')+'" stroke-width="1.3" stroke-linecap="round"/></svg>';}
function nap(o){var c=C[o]||C[0],m=c.p==='m',ear=m?c.d:c.b,s='<svg viewBox="0 0 140 84" role="img" aria-label="Кот спит"><ellipse cx="70" cy="77" rx="62" ry="6" fill="#000" opacity=".2"/><rect x="6" y="62" width="128" height="16" rx="8" fill="#c8483a"/><path d="M14 70h112" stroke="#f0c46a" stroke-width="3" stroke-dasharray="6 6"/>';
s+='<path class="pl-br" d="M22 62C16 34 46 14 82 16C116 18 128 44 122 62C118 72 28 72 22 62Z" fill="'+c.b+'" stroke="'+c.d+'" stroke-width="2"/>';
if(c.p==='s')s+='<path d="M76 17q4 10 1 18M92 19q5 9 3 18M107 27q4 8 2 15" stroke="'+c.d+'" stroke-width="5" fill="none" stroke-linecap="round"/>';
if(c.p==='c')s+='<path d="M76 17C100 16 112 28 108 40C94 46 78 38 76 17Z" fill="#e08a35"/><path d="M112 46C122 46 122 62 116 66C106 66 102 50 112 46Z" fill="#3b3a45"/>';
s+='<path d="M122 54C126 76 84 74 58 70" fill="none" stroke="'+(m||c.p==='s'?c.d:c.b)+'" stroke-width="11" stroke-linecap="round"/>'+(c.p==='t'?'<path d="M64 71L58 70" stroke="#fff" stroke-width="11" stroke-linecap="round"/>':'');
s+='<path d="M20 38L16 18L34 27ZM56 34L62 15L44 25Z" fill="'+ear+'" stroke="'+c.d+'" stroke-width="2" stroke-linejoin="round"/><ellipse cx="38" cy="48" rx="25" ry="20" fill="'+c.b+'" stroke="'+c.d+'" stroke-width="2"/>';
if(c.p==='c')s+='<path d="M15 42Q20 29 34 28Q34 40 24 45Z" fill="#3b3a45"/><path d="M61 42Q56 29 44 28Q44 40 54 45Z" fill="#e08a35"/>';if(m)s+='<ellipse cx="38" cy="53" rx="16" ry="12" fill="'+c.d+'" opacity=".88"/>';
var k=o===0||o===5||o===6?'#e8e6ee':m?'#f7ecda':'#4a3a30';return s+(m?'':'<ellipse cx="38" cy="57" rx="11" ry="7" fill="'+c.w+'"/>')+'<path d="M23 48q5 5 10 0M43 48q5 5 10 0" stroke="'+k+'" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M35 53h6l-3 4z" fill="#e58a86"/></svg>';}
var X=P.X.kot={C:C,N:N,R:R,sit:sit,nap:nap};
X.html=function(own){var f=F();
return(own?'':'<p>Свой кот во дворе у Зины. Выбери, какой он, и дай кличку.</p>')+'<div class="pl-kt"><div id="plK1">'+sit(f.o)+'</div><div id="plK2">'+nap(f.o)+'</div></div><p class="pl-kn" id="plKn">'+esc(N[f.w])+'</p>'+
'<span class="pl-lb">Окрас</span><div class="pl-kc">'+C.map(function(c,i){return'<button type="button" data-o="'+i+'" class="'+(f.o===i?'on':'')+'">'+sit(i)+'<small>'+c.t+'</small></button>';}).join('')+'</div>'+
'<span class="pl-lb">Кличка</span><div class="pl-ch">'+N.map(function(n,i){return'<button type="button" data-w="'+i+'" class="'+(f.w===i?'on':'')+'">'+n+'</button>';}).join('')+'</div>'+
(own?'<p class="pl-note">Окрас и кличку можно менять сколько угодно.</p>':'<ul class="pl-list"><li>Сидит во дворе, а на главном экране спит у окна</li><li>Мурлычет, если его погладить</li><li>Кормить не нужно, никуда не убежит</li><li>Окрас и кличку можно менять</li></ul><p class="pl-note">Кот Ять остаётся на месте. Подсказок свой кот не даёт — он для души.</p>');};
X.mount=function(w){[].forEach.call(w.querySelectorAll('[data-o],[data-w]'),function(b){b.onclick=function(){P.tap();var o=b.getAttribute('data-o'),f;P.set(o!=null?{o:+o}:{w:+b.getAttribute('data-w')});f=F();
[].forEach.call(b.parentNode.children,function(x){x.classList.toggle('on',x===b);});w.querySelector('#plK1').innerHTML=sit(f.o);w.querySelector('#plK2').innerHTML=nap(f.o);w.querySelector('#plKn').textContent=N[f.w];P.dress();};});};
X.bought=function(){P.dress();};
var last=-1;
function pet(b){try{SND.meow();}catch(e){P.tap();}var i;do i=Math.floor(Math.random()*R.length);while(i===last);last=i;b.classList.remove('pl-hop');void b.offsetWidth;b.classList.add('pl-hop');
var t=b.querySelector('.pl-kb');if(t)t.remove();t=document.createElement('span');t.className='pl-kb';t.textContent=R[i].replace('{k}',N[F().w]);b.appendChild(t);
var r=t.getBoundingClientRect(),k=P.zoom(),q=b.parentNode.getBoundingClientRect(),l=q.left+8,g=q.right-8;if(r.left<l)t.style.marginLeft=Math.round((l-r.left)/k)+'px';else if(r.right>g)t.style.marginLeft=-Math.round((r.right-g)/k)+'px';
clearTimeout(b.__t);b.__t=setTimeout(function(){t.remove();},3200);}
function mk(id,par){var b=document.getElementById(id);if(b)return b;b=document.createElement('button');b.type='button';b.id=id;b.className='pl-kotb';b.onclick=function(e){e.stopPropagation();pet(b);};par.appendChild(b);return b;}
function draw(b,h){if(b.__h===h)return;b.__h=h;b.innerHTML=h;b.setAttribute('aria-label',N[F().w]+', погладить');}
function dress(){var o=P.own('kot'),f=F(),w=document.getElementById('rsWin'),sc=document.getElementById('zbScene'),b;
if(!o){['plHomeK','plYardK'].forEach(function(i){var e=document.getElementById(i);if(e)e.remove();});return;}
if(w)draw(mk('plHomeK',w),nap(f.o));
if(sc&&document.getElementById('z3yArt')){b=mk('plYardK',sc);draw(b,sit(f.o));var q=P.yardAt([10.9,12.3,0]);if(!q){b.style.display='none';return;}b.style.display='';var W=b.offsetWidth;b.style.left=Math.round(Math.max(4,q[0]-W/2))+'px';b.style.top=Math.round(q[1]-W)+'px';}}
var d0=P.dress;P.dress=function(){if(d0)d0();ZB.safe('pl:kot',dress);};P.dress();
})();
