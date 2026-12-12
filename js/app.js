(function(){
'use strict';
var G=window.GBB, D=document, root=D.documentElement;
root.classList.add('js');

/* ---------- storage (localStorage, falls back to window.name) ---------- */
var mem={};
try{mem=JSON.parse(window.name||'{}')||{};if(typeof mem!=='object')mem={};}catch(e){mem={};}
function sget(k,def){
  var v=null;
  try{v=localStorage.getItem('gbb_'+k);}catch(e){}
  if(v===null&&mem[k]!==undefined)return mem[k];
  if(v===null)return def;
  try{return JSON.parse(v);}catch(e){return def;}
}
function sset(k,v){
  mem[k]=v;
  try{window.name=JSON.stringify(mem);}catch(e){}
  try{localStorage.setItem('gbb_'+k,JSON.stringify(v));}catch(e){}
}

/* ---------- state ---------- */
var S={
  L:sget('lang','en'),
  cart:sget('cart',{}),
  tcart:sget('tcart',{}),
  branch:sget('branch','antelias'),
  mode:sget('mode','delivery'),
  bun:sget('bun','white'),
  table:sget('table','')
};
if(['en','ar'].indexOf(S.L)<0)S.L='en';
function save(){['cart','tcart','branch','mode','bun','table'].forEach(function(k){sset(k,S[k]);});}

var $=function(s,c){return (c||D).querySelector(s);};
var $$=function(s,c){return Array.prototype.slice.call((c||D).querySelectorAll(s));};
function tr(k){var v=G.T[k];if(!v)return k;return v[S.L==='ar'?1:0];}
function money(p){return '$'+(p%1?p.toFixed(2):p);}
function item(id){for(var i=0;i<G.M.length;i++)if(G.M[i].id===id)return G.M[i];return null;}
function br(id){for(var i=0;i<G.BR.length;i++)if(G.BR[i].id===id)return G.BR[i];return G.BR[0];}
function nm(m){return m[S.L][0];}
function desc(m){return m[S.L][1];}
function track(ev,data){try{(window.dataLayer=window.dataLayer||[]).push(Object.assign({event:ev},data||{}));}catch(e){}}

/* ---------- icons ---------- */
var I={
 arrow:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
 plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
 bag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>',
 x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>',
 phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
 pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>',
 clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
 bike:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M15 6h3l-3 11.5M5.5 17.5 9 10h7M9 10 7.5 6H5"/></svg>',
 wa:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-.9 1.2-.3.2-.6.1a8 8 0 0 1-2.4-1.5 9 9 0 0 1-1.6-2c-.2-.3 0-.5.1-.6l.4-.5.3-.5v-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.1 1.1 0 0 0-.8.4 3.4 3.4 0 0 0-1 2.5 5.9 5.9 0 0 0 1.2 3.1 13.5 13.5 0 0 0 5.2 4.6c1.9.8 2.7.9 3.6.7a3.1 3.1 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4c-.1-.2-.3-.3-.6-.4zM12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm8.4-18.2A11.8 11.8 0 0 0 1.7 17.8L0 24l6.3-1.7A11.8 11.8 0 0 0 23.8 12a11.7 11.7 0 0 0-3.4-8.4z"/></svg>',
 fries:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 10h14l-2 11H7z"/><path d="M8 10V4M11 10V3M14 10V4M17 10V5"/></svg>',
 sauce:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2h4v4h-4zM9 6h6l1 4v10a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V10z"/></svg>',
 bowl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11h18a9 9 0 0 1-18 0zM7 11c0-2 1-4 3-4M12 11c0-3 2-5 4-5"/></svg>',
 cup:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 7h12l-1.5 14h-9zM5 7h14M12 7l2-5h3"/></svg>',
 gift:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12v10H4V12M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>'
};

/* ---------- opening hours (Asia/Beirut, 12 PM to 12 AM, closed Mondays) ---------- */
function status(){
  var now;
  try{now=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Beirut'}));}catch(e){now=new Date();}
  var d=now.getDay(),h=now.getHours();
  if(d===1)return{open:false,t:tr('closedNow')+' · '+tr('closedMon')};
  if(h>=12)return{open:true,t:tr('openNow')+' · '+tr('closesAt')};
  return{open:false,t:tr('closedNow')+' · '+tr('opensAt')};
}

/* ---------- cart ---------- */
function count(c){c=c||S.cart;var n=0;for(var k in c)n+=c[k];return n;}
function sum(c){c=c||S.cart;var t=0;for(var k in c){var m=item(k);if(m)t+=m.p*c[k];}return t;}
function add(id,which){
  var c=which==='t'?S.tcart:S.cart;
  c[id]=(c[id]||0)+1;save();
  var m=item(id);
  track('add_to_cart',{item:id,branch:S.branch});
  renderCartbar();
  if(which!=='t'&&$('#drawer')&&D.body.getAttribute('data-page')!=='order')openDrawer(id);
  else toast((S.L==='ar'?'انزاد: ':'Added: ')+nm(m));
  if(window.PAGE&&PAGE.onCart)PAGE.onCart();
}
function setQty(id,q,which){
  var c=which==='t'?S.tcart:S.cart;
  if(q<=0)delete c[id];else c[id]=q;save();
  renderCartbar();
  if(window.PAGE&&PAGE.onCart)PAGE.onCart();
}
var tt;
function toast(msg){
  var t=$('#toast');if(!t)return;
  t.textContent=msg;t.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('show');},1600);
}
/* ---------- cart drawer ---------- */
var lastAdded=null;
function renderDrawer(){
  var d=$('#drawer');if(!d)return;
  var c=S.cart,ids=Object.keys(c),n=count();
  $('#dwCount').textContent=n+' '+tr(n===1?'item1':'items');
  var hi='';
  if(lastAdded&&c[lastAdded]){var m=item(lastAdded);hi='<div class="dw-added">'+I.check+'<span>'+tr('justAdded')+' <b>'+nm(m)+'</b></span></div>';}
  $('#dwHi').innerHTML=hi;
  $('#dwLines').innerHTML=ids.length?ids.map(function(id){var m=item(id);if(!m)return '';
    return '<div class="dw-ln'+(id===lastAdded?' new':'')+'">'+(m.img?'<div class="th"><img src="img/'+m.img+'.webp" alt=""></div>':'<div class="th ph">'+I.bag+'</div>')+
    '<div class="nm"><b>'+nm(m)+'</b><span>'+money(m.p*c[id])+'</span></div>'+
    '<div class="qty"><button type="button" data-dq="'+id+'" data-d="-1" aria-label="-">−</button><span>'+c[id]+'</span><button type="button" data-dq="'+id+'" data-d="1" aria-label="+">+</button></div></div>';}).join('')
    :'<p class="dw-empty">'+tr('cartEmpty')+'</p>';
  $('#dwTotal').textContent=money(sum());
  $('#dwFoot').style.display=ids.length?'':'none';
}
function openDrawer(id){
  lastAdded=id||null;renderDrawer();
  root.classList.add('cartopen');D.body.style.overflow='hidden';
  var x=$('#dwClose');if(x)setTimeout(function(){try{x.focus({preventScroll:true});}catch(e){}},50);
}
function closeDrawer(){root.classList.remove('cartopen');if(!root.classList.contains('menuopen'))D.body.style.overflow='';}
function renderCartbar(){
  var n=count();
  $$('.cartbtn .badge').forEach(function(e){e.textContent=n;e.classList.toggle('on',n>0);});
  $$('.cartbtn').forEach(function(e){e.setAttribute('aria-label',tr('yourCart')+' ('+n+')');});
  if(root.classList.contains('cartopen'))renderDrawer();
  var b=$('#cartbar');if(!b)return;
  b.classList.toggle('show',n>0);
  b.innerHTML='<span><span class="cnt">'+n+'</span></span><span>'+money(sum())+'</span><span class="go">'+tr('viewOrder')+' '+I.arrow+'</span>';
}
function waLink(b,text){return 'https://wa.me/'+b.wa+'?text='+encodeURIComponent(text);}
function mapsLink(b){return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent("GBB Gilbert's Burger Bites "+b.en);}

/* ---------- text & language ---------- */
function applyText(){
  root.lang=S.L;root.dir=S.L==='ar'?'rtl':'ltr';
  $$('[data-t]').forEach(function(e){e.innerHTML=tr(e.getAttribute('data-t'));});
  $$('[data-tp]').forEach(function(e){e.placeholder=tr(e.getAttribute('data-tp'));});
  $$('.lang').forEach(function(e){e.textContent=S.L==='en'?'عربي':'EN';e.setAttribute('aria-label',S.L==='en'?'التبديل للعربية':'Switch to English');});
  var s=status();
  $$('[data-status]').forEach(function(e){e.innerHTML='<span class="dot'+(s.open?'':' off')+'"></span>'+G.BR.map(function(b){return b[S.L];}).join(' & ')+' · '+s.t;});
  var fab=$('#fab');if(fab){fab.href=waLink(br(S.branch),tr('waHi'));}
  var mq=$('#mq');
  if(mq){var w=tr('mq');var h='';for(var r=0;r<2;r++)w.forEach(function(x){h+='<span>'+x+'</span>';});mq.innerHTML=h;}
  var fb=$('#footBr');
  if(fb)fb.innerHTML='<h4>'+tr('footBranches')+'</h4>'+G.BR.map(function(b){return '<a href="tel:+961'+b.ph.replace(/ /g,'')+'">'+b[S.L]+' · '+b.ph+'</a>';}).join('')+'<a href="'+mapsLink(G.BR[0])+'" target="_blank" rel="noopener">'+tr('mHours')+'</a>';
  renderCartbar();
  if(window.PAGE&&PAGE.render)PAGE.render();
  observe();
}

/* ---------- reveals ---------- */
var io=null;
function observe(){
  var els=$$('[data-r]:not(.in),.rise:not(.in)');
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');});return;}
  if(!io)io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);if(x.target.hasAttribute('data-count'))countUp(x.target);}});},{threshold:.15,rootMargin:'0px 0px -6% 0px'});
  els.forEach(function(e){io.observe(e);});
  $$('[data-count]:not(.done)').forEach(function(e){io.observe(e);});
}
function countUp(el){
  if(el.classList.contains('done'))return;el.classList.add('done');
  var to=parseFloat(el.getAttribute('data-count')),suf=el.getAttribute('data-suf')||'',dec=to%1?1:0;
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var n=el.querySelector('b');if(!n)return;
  if(reduce){n.textContent=to.toFixed(dec);return;}
  var t0=null,dur=1400;
  function step(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur);var e=1-Math.pow(1-p,3);n.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(step);}
  requestAnimationFrame(step);
}

/* ---------- nav ---------- */
function nav(){
  var n=$('.nav');
  function onS(){if(n)n.classList.toggle('solid',window.scrollY>10);}
  window.addEventListener('scroll',onS,{passive:true});onS();
  var bg=$('.burger');
  if(bg)bg.addEventListener('click',function(){var o=root.classList.toggle('menuopen');bg.setAttribute('aria-expanded',o);D.body.style.overflow=o?'hidden':'';});
  $$('.mm a').forEach(function(a){a.addEventListener('click',function(){root.classList.remove('menuopen');D.body.style.overflow='';});});
  $$('.lang').forEach(function(b){b.addEventListener('click',function(){S.L=S.L==='en'?'ar':'en';sset('lang',S.L);applyText();track('lang',{lang:S.L});});});
  var page=D.body.getAttribute('data-page');
  $$('[data-nav]').forEach(function(a){if(a.getAttribute('data-nav')===page)a.classList.add('on');});
  /* soft page transition between our own pages */
  D.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href]');
    if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target)return;
    var h=a.getAttribute('href');
    if(!/^[a-z]+\.html(#[a-z0-9-]*)?$/i.test(h))return;
    if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    e.preventDefault();D.body.classList.add('leaving');
    setTimeout(function(){window.location.href=a.href;},220);
  });
  window.addEventListener('pageshow',function(){D.body.classList.remove('leaving');});
  D.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('[data-add]');if(!b)return;
    add(b.getAttribute('data-add'),b.getAttribute('data-w'));
    if(!b.classList.contains('mini')){
      var old=b.innerHTML;b.classList.add('ok');b.innerHTML=I.check+' '+tr('added');
      setTimeout(function(){b.classList.remove('ok');b.innerHTML=old;},1100);
    }
  });
  var cb=$('#cartbar');if(cb)cb.addEventListener('click',function(){openDrawer(null);});
  $$('.cartbtn').forEach(function(b){b.addEventListener('click',function(){
    root.classList.remove('menuopen');
    if(D.body.getAttribute('data-page')==='order'){D.body.style.overflow='';var t=$('.summary');if(t)t.scrollIntoView({behavior:'smooth',block:'start'});return;}
    openDrawer(null);});});
  $$('[data-dclose]').forEach(function(b){b.addEventListener('click',closeDrawer);});
  D.addEventListener('keydown',function(e){if(e.key==='Escape'&&root.classList.contains('cartopen'))closeDrawer();});
  D.addEventListener('click',function(e){
    var t=e.target.closest&&e.target.closest('[data-dq]');if(!t)return;
    var id=t.getAttribute('data-dq');setQty(id,(S.cart[id]||0)+parseInt(t.getAttribute('data-d'),10));
  });
}

/* ---------- public ---------- */
window.APP={S:S,tr:tr,money:money,item:item,br:br,nm:nm,desc:desc,I:I,add:add,setQty:setQty,count:count,sum:sum,save:save,status:status,waLink:waLink,mapsLink:mapsLink,toast:toast,openDrawer:openDrawer,closeDrawer:closeDrawer,track:track,observe:observe,$:$,$$:$$};

function start(){
  nav();applyText();
  var go=function(){root.classList.add('loaded');};
  requestAnimationFrame(function(){requestAnimationFrame(function(){setTimeout(go,60);});});
  setTimeout(go,1200);
  /* fail-safe: never leave content hidden */
  setTimeout(function(){$$('[data-r]:not(.in),.rise:not(.in)').forEach(function(e){var r=e.getBoundingClientRect();if(r.top<window.innerHeight)e.classList.add('in');});},2500);
}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',start);else start();
})();
