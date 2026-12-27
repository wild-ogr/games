'use strict';
(function(){
var P=window.PL;if(!P||P.X.skam)return;
var esc=P.esc,F=P.F;
var T=[['Любимое место:',''],['Место занято:',''],['Лучшее место двора —',''],['Тише! Здесь думает',''],['','и баба Зина — друзья'],['','скоро придёт'],['Скамейка почёта:',''],['Садись, посидим!','']];
function txt(b){return T[(b||1)-1]||T[0];}
function plate(b,n){var t=txt(b);return(t[0]?'<small>'+esc(t[0])+'</small>':'')+'<b class="'+(n.length>9?'lg':'')+'">'+esc(n)+'</b>'+(t[1]?'<small>'+esc(t[1])+'</small>':'');}
function bench(){var s='',i;
for(i=0;i<3;i++)s+='<rect x="24" y="'+(62+i*17)+'" width="272" height="13" rx="4" fill="#4fae62"/><rect x="24" y="'+(71+i*17)+'" width="272" height="4" rx="2" fill="#37874a"/>';
return'<svg viewBox="0 0 320 210" aria-hidden="true"><rect width="320" height="210" rx="16" fill="#cfe9f7"/><path d="M0 120Q60 96 120 116T240 108T320 118V210H0z" fill="#a9d68a"/><path d="M0 168Q160 150 320 168V210H0z" fill="#e6d3a6"/>'+
'<g fill="#5b9a54"><circle cx="30" cy="70" r="30"/><circle cx="62" cy="52" r="32"/><circle cx="292" cy="64" r="34"/><circle cx="256" cy="50" r="26"/></g><g fill="#b58ad6"><circle cx="24" cy="52" r="7"/><circle cx="50" cy="34" r="8"/><circle cx="76" cy="40" r="7"/><circle cx="60" cy="58" r="6"/><circle cx="262" cy="36" r="7"/><circle cx="290" cy="44" r="8"/><circle cx="306" cy="62" r="6"/></g>'+
'<path d="M46 56V188M274 56V188" stroke="#3b3f52" stroke-width="8" stroke-linecap="round"/>'+s+'<rect x="14" y="134" width="292" height="16" rx="6" fill="#63c274"/><rect x="14" y="146" width="292" height="7" rx="3" fill="#37874a"/></svg>';}
function pic(b,n){return'<div class="pl-bn">'+bench()+'<span class="pl-pl">'+plate(b,n)+'</span></div>';}
var X=P.X.skam={T:T,pic:pic};
X.html=function(own){var f=F(),n=f.n||'Твоё имя';
return(own?'':'<p>Табличка на скамейке у дома. Напиши имя и выбери надпись.</p>')+'<div id="plSk">'+pic(f.b,n)+'</div>'+P.nameHtml()+
'<span class="pl-lb">Что написать?</span><div class="pl-ch pl-col">'+T.map(function(t,i){return'<button type="button" data-b="'+(i+1)+'" class="'+((f.b||1)===i+1?'on':'')+'">'+esc((t[0]+' '+n+' '+t[1]).trim())+'</button>';}).join('')+'</div>'+
(own?'<p class="pl-note">Табличка висит во дворе, под скамейкой.</p>':'<ul class="pl-list"><li>Табличка висит во дворе всегда</li><li>Надпись и имя можно менять сколько угодно</li></ul><p class="pl-note">Уроки и подсказки она не меняет.</p>');};
X.mount=function(w){function live(){var f=F(),n=f.n||'Твоё имя';w.querySelector('#plSk').innerHTML=pic(f.b,n);
[].forEach.call(w.querySelectorAll('[data-b]'),function(b,i){b.textContent=(T[i][0]+' '+n+' '+T[i][1]).trim();b.classList.toggle('on',(f.b||1)===i+1);});}
P.nameMount(w,live);[].forEach.call(w.querySelectorAll('[data-b]'),function(b){b.onclick=function(){P.tap();P.set({b:+b.getAttribute('data-b')});live();P.dress();};});};
X.ready=P.nameReady;X.bought=function(){if(!F().b)P.set({b:1});P.dress();};
function dress(){var o=P.own('skam')&&F().n,sc=document.getElementById('zbScene'),b=document.getElementById('plYardS');if(!o||!sc||!document.getElementById('z3yArt')){if(b)b.remove();return;}
if(!b){b=document.createElement('button');b.type='button';b.id='plYardS';b.className='pl-pl';b.onclick=function(){P.tap();P.open('skam','dvor');};sc.appendChild(b);}
var h=plate(F().b,F().n);if(b.__h!==h){b.__h=h;b.innerHTML=h;}
var q=P.yardAt([13.3,10.75,0]);if(!q){b.style.display='none';return;}b.style.display='';
b.style.left=Math.round(Math.max(6,Math.min(sc.clientWidth-b.offsetWidth-6,q[0]-b.offsetWidth/2)))+'px';b.style.top=Math.round(q[1])+'px';}
var d0=P.dress;P.dress=function(){if(d0)d0();ZB.safe('pl:skam',dress);};P.dress();
})();
