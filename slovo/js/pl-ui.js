'use strict';
(function(){
var P=window.PL;if(!P||P.page)return;
var esc=P.esc,cur=null;
function $(id){return document.getElementById(id);}
function tap(){try{SND.tap();}catch(e){}}
(function(){var l=document.createElement('link');l.rel='stylesheet';l.href='css/pl.css';document.head.appendChild(l);})();
P.tap=tap;
function shut(){var w=$('plWin'),c=cur;cur=null;if(w)w.remove();document.removeEventListener('keydown',key,true);
if(c&&c.back)ZB.safe('pl:back',c.back);ZB.safe('pl:home',function(){if(P.dress)P.dress();});}
P.shut=shut;
function back(){tap();var q=document.querySelector('.pl-sheet');if(q){q.remove();return;}if(cur&&cur.id&&cur.list){cur.id=null;draw();}else shut();}
function key(e){if(e.key==='Escape'){e.preventDefault();e.stopPropagation();back();return;}
if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))e.stopPropagation();else if(!/^(Tab|Enter| |Arrow.*|Page.*|Home|End)$/.test(e.key))e.stopPropagation();}
P.page=function(id,w,bk){var had=cur;cur={id:id||null,w:w||'list',back:bk||(had&&had.back),list:!id||(had&&had.list)};
if(!$('plWin')){var d=document.createElement('div');d.id='plWin';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');document.body.appendChild(d);document.addEventListener('keydown',key,true);
d.addEventListener('click',function(e){if(e.target===d)back();});}
if(id&&P.good(id)&&!P.own(id)&&w!=='chap')P.show(id,cur.w);draw();};
P.re=function(id,up){if(cur&&$('plWin')){if(id&&cur.id!==id)return;draw(!up);}};
P.cur=function(){return cur&&cur.id;};
function shell(t,body,foot){return'<div class="pl-w"><div class="pl-h"><button type="button" class="pl-bk" id="plBk">← Назад</button><b>'+esc(t)+'</b></div><div class="pl-b" id="plB">'+body+'</div>'+(foot?'<div class="pl-f">'+foot+'</div>':'')+'</div>';}
function foot(id){var s=P.sale(id),of=cur.w==='chap',G=P.good(id);if(!s)return'<p class="pl-note">Сейчас купить нельзя.</p>';
return'<button type="button" class="btn green pl-buy" id="plBuy">Купить за '+P.price(id)+'</button>'+
'<p class="pl-note">'+(id==='dar'?'Один подарок для одного человека.':'Платишь один раз, остаётся навсегда.')+'</p>'+
(of?'<button type="button" class="btn ghost pl-no" id="plNo">Не сейчас</button>':'');}
function draw(keep){var w=$('plWin'),id=cur.id,y=keep&&$('plB')?$('plB').scrollTop:0;if(!w)return;
if(!id){w.innerHTML=shell('Памятные вещи',list());rows(w);}
else{var X=P.X[id],own=P.own(id),g=P.good(id)||{};if(!X){P.need(id).then(function(){if(cur&&cur.id===id&&P.X[id])draw();},function(){});w.innerHTML=shell(g.name,'<p class="pl-note">Открываю…</p>');}
else{w.innerHTML=shell(X.t||g.name,X.html(own),own||X.foot&&X.foot()===false?'':foot(id));X.mount(w,own);
var b=$('plBuy');if(b)b.onclick=function(){tap();if(X.ready&&!X.ready())return;PAY.buy(id);};
var n=$('plNo');if(n)n.onclick=function(){tap();P.no(id);var o=$('plOf');if(o)o.remove();shut();};}}
$('plBk').onclick=back;if(y&&$('plB'))$('plB').scrollTop=y;}
function list(){var h='<p class="pl-lead">Вещи с твоим именем. На уроки и подсказки они не влияют — это просто на память. Всё остаётся навсегда.</p>',L=P.GOODS.filter(function(g){return P.sale(g.id)||P.own(g.id)||g.id==='dar'&&(P.F().d.p||P.F().d.o);});
L.sort(function(a,b){return P.own(b.id)-P.own(a.id);});
return h+'<div class="pl-l">'+L.map(function(g){var o=P.own(g.id);return'<button type="button" class="pl-r" data-id="'+g.id+'"><i>'+g.ic+'</i><span><b>'+esc(g.name)+'</b><small>'+esc(g.desc)+'</small></span><em class="'+(o?'ok':'')+'">'+(o?'✓ есть':P.sale(g.id)?P.price(g.id):'открыть')+'</em></button>';}).join('')+'</div>';}
function rows(w){[].forEach.call(w.querySelectorAll('.pl-r'),function(b){b.onclick=function(){tap();P.page(b.getAttribute('data-id'),'list');};});}
P.nameHtml=function(){return'<label class="pl-lb" for="plNm">Чьё имя написать?</label><input class="pl-in" id="plNm" maxlength="'+P.NM+'" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" placeholder="Напиши имя" value="'+esc(P.F().n)+'"><p class="pl-note">Имя видно только тебе. Его всегда можно поменять.</p>';};
P.nameMount=function(w,live){var i=w.querySelector('#plNm'),t=0;function sv(){clearTimeout(t);var v=P.clean(i.value).trim();P.set({n:v});if(P.dress)P.dress();}
i.oninput=function(){var v=P.clean(i.value);if(v!==i.value)i.value=v;clearTimeout(t);P.F().n=v.trim();live();t=setTimeout(sv,500);};i.onkeydown=function(e){if(e.key==='Enter')i.blur();};i.onblur=sv;};
P.nameReady=function(){if(P.F().n)return true;var i=$('plNm');try{toast('Сначала напиши имя',2200);}catch(e){}if(i)i.focus();return false;};
P.zoom=function(){try{return typeof uiZoom==='function'&&uiZoom()||1;}catch(e){return 1;}};
P.yardAt=function(p){var sc=$('zbScene'),v=document.querySelector('#z3yArt svg'),A=window.Z3ART;if(!sc||!v||!A||!A.iso||!sc.offsetParent)return null;var q=A.iso.P(p[0],p[1],p[2]),b=v.viewBox.baseVal,W=sc.clientWidth,H=sc.clientHeight,k=Math.max(W/b.width,H/b.height);
if(!W||!H)return null;return[(W-b.width*k)/2+(q[0]-b.x)*k,(H-b.height*k)/2+(q[1]-b.y)*k,k];};
ZB.on('yard',function(){if(P.dress)setTimeout(P.dress,0);});window.addEventListener('resize',function(){if(P.dress)setTimeout(P.dress,60);});
P.sheet=function(o){var f=document.fonts;return(f&&f.load?Promise.race([Promise.all([f.load('700 46px '+hand()),f.load('800 64px '+head())]),new Promise(function(r){setTimeout(r,1500);})]).then(null,function(){}):Promise.resolve()).then(function(){return sheet(o);});};
function cssv(n,d){try{return getComputedStyle(document.documentElement).getPropertyValue(n).trim()||d;}catch(e){return d;}}
function hand(){return cssv('--z3-font-hand','Caveat,"Segoe Print",cursive');}function head(){return cssv('--z3-font','"Trebuchet MS",Arial,sans-serif');}
function sheet(o){var W=1000,M=70,c=document.createElement('canvas'),x=c.getContext('2d'),fn=head(),hd=hand();
var Fh='700 46px '+hd;function wrap(t){x.font=Fh;var L=[],l='';t.split(' ').forEach(function(w){var q=l?l+' '+w:w;if(x.measureText(q).width>W-M*2-70&&l){L.push(l);l=w;}else l=q;});L.push(l);return L;}
var big=!!o.big,sz=big?300:140,per=big?1:5,rows=Math.ceil(o.svg.length/per),ih=big?382:150,T=(o.text||[]).map(wrap),nl=T.reduce(function(a,b){return a+b.length;},0),y0=o.sub?200:150,H=y0+rows*ih+50+nl*56+T.length*14+70;c.width=W;c.height=H;
x.fillStyle='#fffdf5';x.fillRect(0,0,W,H);x.strokeStyle='#dbe6f3';x.lineWidth=2;for(var y=y0+rows*ih+30;y<H-40;y+=56){x.beginPath();x.moveTo(0,y);x.lineTo(W,y);x.stroke();}x.strokeStyle='#d9a94a';x.lineWidth=8;x.strokeRect(18,18,W-36,H-36);
x.textAlign='center';x.fillStyle='#3a2a22';x.font='800 64px '+fn;x.fillText(o.h,W/2,110);if(o.sub){x.font='500 34px '+fn;x.fillStyle='#5d4a3c';x.fillText(o.sub,W/2,165,W-M*2);}
return Promise.all(o.svg.map(function(s,i){var w=sz,h=big?Math.round(sz*280/220):sz;return new Promise(function(ok){var im=new Image();im.onload=function(){try{x.drawImage(im,(W-per*(sz+30)+30)/2+(i%per)*(sz+30),y0+Math.floor(i/per)*ih,w,h);}catch(e){}ok();};im.onerror=ok;
im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="'+w*2+'" height="'+h*2+'" ').replace(/var\(--z3-font-hand,cursive\)/g,'cursive'));});})).then(function(){
x.textAlign='left';x.fillStyle='#27324a';x.font=Fh;var y=y0+rows*ih+72;T.forEach(function(L){L.forEach(function(l){x.fillText(l,M+35,y);y+=56;});y+=14;});
var u=c.toDataURL('image/jpeg',.9),d=document.createElement('div'),file=null,mob=typeof VK_MOBILE!=='undefined'&&VK_MOBILE||PLAT==='vk'&&typeof TOUCH!=='undefined'&&TOUCH;
d.className='pl-sheet';d.innerHTML='<div class="pl-w"><div class="pl-h"><button type="button" class="pl-bk">← Назад</button><b>На память</b></div><div class="pl-b"><img class="cardimg" alt="'+esc(o.h)+'"></div><div class="pl-f">'+(mob?'<p class="pl-note">Чтобы сохранить, нажми на картинку и подержи палец.</p>':'<button type="button" class="btn green">Сохранить картинку</button>')+'</div></div>';
d.querySelector('img').src=u;$('plWin').appendChild(d);d.querySelector('.pl-bk').onclick=function(){tap();d.remove();};
var b=d.querySelector('.btn');if(b)b.onclick=function(){tap();function dl(){var a=document.createElement('a');a.href=u;a.download=o.file+'.jpg';document.body.appendChild(a);a.click();a.remove();try{toast('Картинка скачивается',2400);}catch(e){}}
if(typeof TOUCH==='undefined'||!TOUCH||!navigator.canShare){dl();return;}c.toBlob(function(bl){try{file=new File([bl],o.file+'.jpg',{type:'image/jpeg'});}catch(e){}if(file&&navigator.canShare({files:[file]}))navigator.share({files:[file]}).catch(function(e){if(!e||e.name!=='AbortError')dl();});else dl();},'image/jpeg',.9);};
return c;});}
function row(){var k=document.querySelector('#zb-z3kiosk .z3k'),sc=k&&(k.querySelector('.z3k-sc')||k),o=k&&k.querySelector('.pl-row');if(o)o.remove();
if(!k||!P.any()||k.getAttribute('data-rst')==='hint')return;var b=document.createElement('button');b.type='button';b.className='pl-row pl-r';
b.innerHTML='<i>🏷️</i><span><b>Памятные вещи</b><small>С твоим именем, на память</small></span><em class="go">›</em>';b.onclick=function(){tap();P.page(null,'larek');};sc.appendChild(b);}
P.row=row;
})();
