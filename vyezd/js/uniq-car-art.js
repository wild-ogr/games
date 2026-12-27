(function(){'use strict';
var K='#1f3347',F='font-family="Rubik,Arial,sans-serif" font-weight="800" text-anchor="middle"';
var MOD=[{id:'klass',n:'Классика',en:'Classic'},{id:'dacha',n:'Дачная',en:'Country'},{id:'krug',n:'Кругляш',en:'Bubble'},{id:'dom',n:'Фургончик',en:'Camper'}];
var COL=[['#d9483b','красный','red'],['#f0b429','жёлтый','yellow'],['#4c9f50','зелёный','green'],['#3a86c8','синий','blue'],['#7cc6c3','мятный','mint'],['#f3ead7','кремовый','cream'],['#8c5a3c','шоколадный','chocolate'],['#7d5ba6','сиреневый','lilac']];
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function mix(h,k){var n=parseInt(h.slice(1),16),t=k<0?0:255,a=Math.abs(k),f=function(v){return Math.round(v+(t-v)*a);};return'rgb('+f(n>>16)+','+f(n>>8&255)+','+f(n&255)+')';}
function light(h){var n=parseInt(h.slice(1),16);return(n>>16)*.3+(n>>8&255)*.59+(n&255)*.11>150;}
function P(d,f,w,x){return'<path d="'+d+'" fill="'+(f||'none')+'" stroke="'+K+'" stroke-width="'+(w==null?3:w)+'" stroke-linejoin="round" stroke-linecap="round"'+(x||'')+'/>';}
function R(x,y,w,h,f,r,s){return'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(r||0)+'" fill="'+f+'" stroke="'+K+'" stroke-width="'+(s==null?2.4:s)+'"/>';}
function N(d,f,o){return'<path d="'+d+'" fill="'+f+'"'+(o?' opacity="'+o+'"':'')+'/>';}
function wheel(x,r){r=r||18;return'<circle cx="'+x+'" cy="'+(122-r)+'" r="'+r+'" fill="#2b3440" stroke="'+K+'" stroke-width="2.4"/><circle cx="'+x+'" cy="'+(122-r)+'" r="'+(r*.56)+'" fill="#dfe6ea" stroke="'+K+'" stroke-width="2"/><circle cx="'+x+'" cy="'+(122-r)+'" r="'+(r*.2)+'" fill="#8a97a3"/>';}
function lamp(x,y,back){return back?R(x,y,7,13,'#e5484d',2.5,2):'<circle cx="'+x+'" cy="'+y+'" r="7" fill="#fff6c9" stroke="'+K+'" stroke-width="2.4"/>';}
function hand(x,y){return R(x,y,12,3.6,'#eef3f6',1.8,1.4);}
var G='#cfeaf5',CH='#dfe6ea';
var ART={
klass:function(c,d){return R(112,19,84,4,'#8a97a3',2,2)+R(122,3,34,16,'#9a5b34',3)+P('M134 3v-2h10v2M122 11h34',0,1.8)+R(160,7,26,12,'#4c7d5a',3)+P('M173 7v12',0,1.8)
+P('M17 99V76q1-11 16-13l54-5 26-27q4-4 11-4h64q8 0 13 5l25 26 44 5q14 2 15 15v21z',c)+N('M19 88h264v9H19z',d,.55)
+P('M99 56l20-20q2-2 5-2h23v22zM155 56V34h27q5 0 8 3l19 19z',G,2.4)+P('M151 59v36M90 60v18M212 60v18',0,1.6)+hand(132,64)+hand(190,64)
+lamp(15,72,1)+lamp(277,78)+R(8,93,20,7,CH,3.5,2)+R(272,93,20,7,CH,3.5,2);},
dacha:function(c,d){var s='';[78,100,122].forEach(function(x){s+=P('M'+x+' 14q-7-3-6-10q7 1 6 10zM'+x+' 14q7-3 6-11q-7 2-6 11z','#6fbf55',1.6);});
return s+R(64,13,72,9,'#c98d5a',2,2)+P('M144 21h68M144 13h68M152 13v8M168 13v8M184 13v8M200 13v8',0,2.6)+R(58,22,158,4,'#8a97a3',2,2)
+P('M17 99V68q0-6 3-12l12-22q3-5 9-5h158q8 0 13 5l22 25 39 5q13 2 13 14v21z',c)+N('M19 86h266v11H19z','#c98d5a')+P('M19 86h266',0,1.6)
+P('M33 57l10-18q2-3 5-3h44v21zM100 57V36h48v21zM156 57V36h40q5 0 8 3l16 18z',G,2.4)+P('M152 60v24M96 60v24',0,1.6)+hand(132,64)+hand(200,64)
+lamp(15,64,1)+lamp(277,77)+R(8,93,20,7,CH,3.5,2)+R(272,93,20,7,CH,3.5,2);},
krug:function(c,d){return P('M58 26q-10-10-22-4',0,1.4)+'<ellipse cx="30" cy="17" rx="13" ry="15" fill="#ff6fa3" stroke="'+K+'" stroke-width="2.4"/>'+N('M23 13q2-6 7-6','none')+P('M30 32l-3 4h6z','#ff6fa3',1.6)+P('M30 36q8 12 26 22',0,1.4)
+P('M36 99q-10-2-10-14q2-26 30-32q22-34 78-34q52 0 74 34q50 2 58 28q3 16-8 18z',c)+N('M29 89h234q0 6-5 8H36q-7-1-7-8z',d,.5)
+P('M84 54q14-24 52-25v25zM146 54V29q34 1 50 25z',G,2.4)+P('M141 57v38',0,1.6)+hand(122,63)+hand(180,63)
+lamp(26,68,1)+'<circle cx="250" cy="72" r="10" fill="#fff6c9" stroke="'+K+'" stroke-width="2.6"/>'+R(16,93,22,7,CH,3.5,2)+R(254,93,22,7,CH,3.5,2);},
dom:function(c,d){var cur=function(x,w){return N('M'+x+' 32h'+w/2+'q-2 14-'+(w/2-3)+' 20h-3z','#ff9fb2')+N('M'+(x+w)+' 32h-'+w/2+'q2 14 '+(w/2-3)+' 20h3z','#ff9fb2');};
return P('M66 12h120',0,3)+R(76,4,46,8,'#e5484d',4,2)+P('M132 11q28-12 52 0z','#3a86c8',2)
+P('M18 99V28q0-14 14-14h178q12 0 19 9l24 33 22 7q10 3 10 14v22z','#fbf6ea')+P('M18 99V62h252l5 1q10 3 10 14v22z',c)+N('M20 89h263v8H20z',d,.5)
+R(32,30,44,24,G,4)+cur(33,42)+R(86,30,44,24,G,4)+cur(87,42)+R(32,30,44,24,'none',4)+R(86,30,44,24,'none',4)+P('M176 54V30h30q6 0 9 4l15 20zM142 26v70M170 26v70M142 26h28',0,2)+P('M178 54V30h27q6 0 9 4l15 20z',G,2.4)+R(147,32,18,20,G,3,2)
+lamp(15,66,1)+lamp(277,79)+R(8,93,20,7,CH,3.5,2)+R(272,93,20,7,CH,3.5,2);}};
var WH={klass:[60,238],dacha:[60,238],krug:[70,222],dom:[62,236]},CX={klass:151,dacha:150,krug:146,dom:149};
function plate(cx,y,n){return'<g>'+R(cx-47,y,94,19,'#fff3b0',5,2.4)+'<path d="M'+(cx-44.6)+' '+(y+4)+'q0-2.6 2.6-2.6h13v16.200h-13q-2.600 0-2.600-2.600z" fill="#4c9f50"/>'
+'<path d="M'+(cx-41)+' '+(y+10)+'l5-5 5 5v4.500h-10z" fill="#fff"/><text x="'+(cx+8.500)+'" y="'+(y+14.200)+'" '+F+' font-size="13.500" fill="'+K+'"'+fit(n,8,66,13.5)+'>'+esc(n)+'</text></g>';}
function fit(s,k,w,sz){return String(s).length*sz*.68>w?' textLength="'+w+'" lengthAdjust="spacingAndGlyphs"':'';}
function svg(o,p){o=o||{};p=p||{};var m=ART[o.m]?o.m:'klass',c=/^#[0-9a-f]{6}$/i.test(o.c)?o.c:COL[0][0],x=CX[m],w=WH[m],s=ART[m](c,mix(c,-.35));
s='<ellipse cx="150" cy="122" rx="136" ry="6" fill="#000" opacity=".14"/>'+s+wheel(w[0])+wheel(w[1]);
if(o.t){var li=light(c),sz=o.t.length>8?15:18;s+='<text x="'+x+'" y="84" '+F+' font-size="'+sz+'" fill="'+(li?K:'#fff')+'" stroke="'+(li?'#fff':K)+'" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'+fit(o.t,8,112,sz)+'>'+esc(o.t)+'</text>';}
if(o.n)s+=plate(x,94,o.n);
return'<svg viewBox="0 -4 300 134" class="'+(p.cls||'uqCar')+'"'+(p.title?' role="img" aria-label="'+esc(p.title)+'"':' aria-hidden="true"')+'>'+s+'</svg>';}
window.UQCAR={MOD:MOD,COL:COL,svg:svg,esc:esc};
})();