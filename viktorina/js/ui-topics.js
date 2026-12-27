/* ui-topics.js — экран тем «полками» (поток UX, буст 09.10; макет 06-mock/topics-polki.html). Данные — js/topics.js (CONTENT, window.VTOP).
   Полки: праздник (сезонная тема — только в свои дни), Ностальгия / Дом и двор / Знания / Мир и природа. Открытые темы — плитками,
   ближайшая закрытая — плиткой с замком и датой, остальные закрытые — строкой «Скоро на полке». Новинка (7 дней) — метка «новое»
   до первого захода в тему (S.tips['nw_<тема>']). Нажатие — uiPreTopic(тема) (карточка «Разминка · Сразу играть», если её дали гнёзда). */
(function(){'use strict';
  var W=window;
  function e(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function tile(t,o){o=o||{};var k=t.k,st=topicStat(k),c=S.cyc[k]||0,m=TMEDAL(tcOf(k)),w=k===o.wk,nw=o.nw;
    return '<button class="tp'+(w?' wk':'')+(nw?' nw':'')+(o.rec?' rec':'')+'" data-k="'+k+'"><span class="ti">'+t.ic+'</span>'+(m?'<span class="md">'+m+'</span>':'')
      +'<b><span class="tnl">'+e(t.n)+'</span><span class="tns">'+e((o.till&&t.sh)||TSH[k]||t.sh||t.n)+'</span></b>'
      +(o.till?'<span class="tag ft">'+e(o.till)+'</span>':nw?'<span class="tag nwt">'+L('новое','new')+'</span>':w?'<span class="tag"><span class="cl-o">⭐ '+L('тема недели · ','week topic · ')+'</span>×2</span>':o.rec?'<span class="tag rc">👍<span class="cl-o"> '+L('для начала','good start')+'</span></span>':'')
      +'<small>'+(c?L('новых нет','no new ones'):st.s?L('новых: ','new: ')+(st.n-st.s):st.n+' '+pl(st.n,'вопрос','вопроса','вопросов','question','questions'))+'</small><span class="bar"><i style="width:'+(st.n?Math.round(100*st.s/st.n):0)+'%"></i></span></button>';}
  function lockTile(t){return '<button class="tp lock" data-lock="'+t.k+'"><span class="ti">'+t.ic+'</span><span class="md">🔒</span><b><span class="tnl">'+e(t.n)+'</span><span class="tns">'+e(TSH[t.k]||t.sh||t.n)+'</span></b><small class="when">'+e(VTOP.dateTxt(t.from))+'</small><span class="when lk-o">'+e(VTOP.dateTxt(t.from))+'</span></button>';}
  // полка «Праздник»: наборы FEST (VTOP.festNow — сначала праздник, потом сезон; имя/подпись/главный день — от FEST), без FEST — VTOP.seasonNow
  function fnow(){try{return typeof nowMs==='function'?nowMs():Date.now();}catch(_){return Date.now();}}
  function festShelf(wk){var ms=fnow(),ks=[];
    if(VTOP.festNow){try{VTOP.festNow(ms).forEach(function(t){if(ks.length<3)ks.push(t.k);});}catch(_){}}
    else{var sn=VTOP.seasonNow&&VTOP.seasonNow(ms);if(sn)ks.push(sn.k);}
    ks=ks.filter(function(k){return TN[k]&&TK.indexOf(k)>=0&&(BYT[k]||[]).length>=10;});if(!ks.length)return '';
    var pk=VTOP.festPeak&&ks.some(function(k){return VTOP.festPeak(k,ms);});
    var h='<div class="shelf fest"><div class="shh"><h4>'+e((TN[ks[0]].ic||'🎉')+' '+L('Праздник во дворе','Holiday'))+'</h4><span>'+(pk?'<b class="fpk">'+L('Сегодня праздник!','Holiday today!')+'</b>':L('только в эти дни','these days only'))+'</span></div><div class="shg">';
    ks.forEach(function(k){var t=TN[k],o={n:VTOP.festName&&VTOP.festName(k)||t.n,sh:VTOP.festSh&&VTOP.festSh(k)||t.sh,till:VTOP.festTill&&VTOP.festTill(k,ms)||''};
      h+=tile({k:k,ic:t.ic,n:o.n,sh:o.sh},{wk:wk,till:o.till});});
    return h+'</div></div>';}
  function html(){var wk=weekTopic(),rec=S.games?[]:['ussr','kino','kitchen'],now=(typeof nowMs==="function"?nowMs():Date.now()),h='';
    h+='<button class="tp all" data-k="all"><span class="ti">🎲</span><span><b>'+L('Всё подряд','Mixed')+'</b><small>'+L('вопросы из всех тем','questions from every topic')+(S.tp.all?' · ⭐ '+S.tp.all:'')+'</small></span></button>';
    if(!W.VTOP){h+='<div class="shg">';TOPICS.forEach(function(t){if(TK.indexOf(t.k)>=0)h+=tile(t,{wk:wk,rec:rec.indexOf(t.k)>=0});});return h+'</div>';}
    var nl=VTOP.nextLocked?VTOP.nextLocked(now):[],first=nl[0]&&nl[0].k;
    h+=festShelf(wk);
    VTOP.shelves.forEach(function(sh){var ts=VTOP.list.filter(function(t){return t.shelf===sh.k;}),open=[],soon=[],big='';
      ts.forEach(function(t){if(TK.indexOf(t.k)>=0&&(BYT[t.k]||[]).length>=10||TK.indexOf(t.k)>=0&&!qReady)open.push(t);else if(t.from&&!VTOP.isOpen(t.k,now))(t.k===first?(big=lockTile(t)):soon.push(t));});
      // новинка — первой на полке
      open.sort(function(a,b){return (VTOP.isNew(b.k,now)?1:0)-(VTOP.isNew(a.k,now)?1:0);});
      var qn=0;open.forEach(function(t){qn+=(BYT[t.k]||[]).length;});
      h+='<div class="shelf"><div class="shh"><h4>'+e(sh.n)+'</h4><span>'+open.length+' '+pl(open.length,'тема','темы','тем','topic','topics')+(qn?' · '+qn+' '+pl(qn,'вопрос','вопроса','вопросов','question','questions'):'')+'</span></div><div class="shg">';
      open.forEach(function(t){h+=tile(t,{wk:wk,rec:rec.indexOf(t.k)>=0,nw:VTOP.isNew(t.k,now)&&!(S.tips&&S.tips['nw_'+t.k])});});
      h+=big+'</div>';
      if(soon.length)h+='<div class="soonl">🔒 '+L('Скоро на полке: ','Coming soon: ')+soon.map(function(t){return '<span>'+e(t.n)+' <i>'+e(VTOP.dateTxt(t.from))+'</i></span>';}).join(' · ')+'</div>';
      h+='<div class="plank lk-o"></div></div>';});
    return h;}
  // FIX1: длинное название («Кино и мультфильмы», «90-е и нулевые», «Страшилки у подъезда») не вылезает за плитку — шрифт ужимаем до 12px
  function fit(g){[].forEach.call(g.querySelectorAll('.tp>b'),function(b){b.style.fontSize='';var f=parseFloat(getComputedStyle(b).fontSize)||16,n=0;
    while(b.scrollWidth>b.clientWidth+1&&f>12&&n++<12){f-=.5;b.style.fontSize=f+'px';}});}
  var fitT=0;W.addEventListener('resize',function(){clearTimeout(fitT);fitT=setTimeout(function(){var g=document.getElementById('tGrid');if(g&&g.offsetParent)fit(g);},150);});
  function bind(g){fit(g);[].forEach.call(g.querySelectorAll('.tp[data-k]'),function(b){b.onclick=function(){SND.tap();var k=b.getAttribute('data-k');
      if(k!=='all'&&b.classList.contains('nw')){if(!isObj(S.tips))S.tips={};S.tips['nw_'+k]=1;save();}uiPreTopic(k);};});
    [].forEach.call(g.querySelectorAll('.tp[data-lock]'),function(b){b.onclick=function(){SND.tap();var t=TN[b.getAttribute('data-lock')];
      toast(L('Тема «','Topic «')+t.n+L('» откроется ','» opens ')+VTOP.dateTxt(t.from)+L(' — Михалыч уже пишет вопросы!',''),3000);};});}
  /* p3 (27.12): «свежая тема». Верные игроки жмут «Дальше: уровень» в одной теме, она кончается, и пошли повторы (25 % ответов в лестнице, у самых верных 44 %),
     хотя рядом тысячи невиденных. Тема кончилась — раз в день на тему карточка перед лестницей: до трёх тем, где нового больше всего. Своя тема — по-прежнему в одно нажатие.
     S.frD {тема: день} — когда спрашивали. События: mod {m:'fresh', a:'show'|'go'|'stay', t:тема}. */
  function left(k){var st=topicStat(k);return (S.cyc[k]||0)>0?0:st.n-st.s;}
  function freshList(k){var me=TN[k]||{},ks=TK.filter(function(x){return x!==k&&left(x)>=30;});
    ks.sort(function(a,b){var A=(TN[a].shelf===me.shelf?60:0)+left(a),B=(TN[b].shelf===me.shelf?60:0)+left(b);return B-A;});return ks.slice(0,3);}
  function ev(a,t){try{STAT.ev('mod',{m:'fresh',a:a,t:t});}catch(_){}}
  if(Array.isArray(W.preTopicSlots))W.preTopicSlots.push({id:'fresh',order:5,
    when:function(k){return qReady&&k!=='all'&&!!TN[k]&&left(k)<10&&(S.games||0)>=5&&!(isObj(S.frD)&&S.frD[k]===dayKey(0))&&freshList(k).length>0;},
    render:function(k){return '<p class="fr-t">'+L('Новых вопросов в этой теме не осталось — пойдут знакомые, самые давние первыми. А вот где ты ещё почти не был:','No new questions left here — familiar ones will come, oldest first. Topics you have barely seen:')+'</p><div class="shg fr-g">'
      +freshList(k).map(function(x){return '<button class="tp noenter" data-fr="'+x+'"><span class="ti">'+TN[x].ic+'</span><b><span>'+e(TSH[x]||TN[x].sh||TN[x].n)+'</span></b><small>'+L('новых: ','new: ')+left(x)+'</small></button>';}).join('')+'</div>';},
    mount:function(el,k){if(!isObj(S.frD))S.frD={};S.frD[k]=dayKey(0);for(var x in S.frD)if(S.frD[x]!==dayKey(0))delete S.frD[x];save();ev('show',k);
      [].forEach.call(el.querySelectorAll('[data-fr]'),function(b){b.onclick=function(){SND.tap();var x=b.getAttribute('data-fr');ev('go',x);hideModal();startLadder(x);};});
      var g=document.getElementById('ptGo');if(g){g.textContent='▶ '+L('Остаться в теме','Stay here');g.addEventListener('click',function(){ev('stay',k);});}}});
  W.UIT={html:html,bind:bind,fresh:freshList,left:left};
})();
