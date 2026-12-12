(function(){
var A=window.APP;
var LEG=['wagyu','ultimate','perdu','jam'];
function addBtn(id){return '<button class="add" data-add="'+id+'">'+A.I.plus+' <span>'+A.tr('add')+'</span></button>';}
function price(m){return '<span class="price">'+A.money(m.p)+(m.real?'<small>*</small>':'')+'</span>';}

var hmCat='beef';
function hmCard(m){
  var G=window.GBB,ph=m.img?'<div class="ph"><img src="img/'+m.img+'.webp" alt="'+A.nm(m)+'" loading="lazy">'+(m.best?'<span class="badge">'+A.tr('best')+'</span>':m.tag==='new'?'<span class="badge">'+A.tr('newT')+'</span>':'')+'</div>'
    :'<div class="ph type">'+(m.tag==='new'?'<span class="badge">'+A.tr('newT')+'</span>':'')+'<span>'+A.nm(m)+'</span></div>';
  return '<article class="card in">'+ph+'<div class="bd"><h3>'+A.nm(m)+'</h3><p>'+A.desc(m)+'</p><div class="ft">'+price(m)+
    '<button class="add" data-add="'+m.id+'">'+A.I.plus+' <span>'+A.tr('addS')+'</span></button></div></div></article>';
}
function hmRow(m){
  return '<div class="ri in"><div class="nm">'+A.nm(m)+(A.desc(m)?'<small>'+A.desc(m)+'</small>':'')+'</div>'+price(m)+
    '<button class="add mini" data-add="'+m.id+'" aria-label="'+A.tr('addS')+' '+A.nm(m)+'">'+A.I.plus+'</button></div>';
}
function renderMenu(){
  var G=window.GBB,tabs=A.$('#hmTabs'),list=A.$('#hmList');if(!tabs)return;
  var keys=Object.keys(G.CATS),L=A.S.L==='ar'?1:0;
  tabs.innerHTML=keys.map(function(k){var n=G.M.filter(function(m){return m.c===k;}).length;
    return '<button class="pill'+(k===hmCat?' sel':'')+'" role="tab" aria-selected="'+(k===hmCat)+'" data-hm="'+k+'">'+G.CATS[k][L]+' <small>'+n+'</small></button>';}).join('');
  var items=G.M.filter(function(m){return m.c===hmCat;});
  items.sort(function(a,b){return (b.best?2:0)+(b.img?1:0)-((a.best?2:0)+(a.img?1:0));});
  var big=(hmCat==='beef'||hmCat==='chicken');
  list.innerHTML=big?'<div class="grid hm-grid">'+items.slice(0,6).map(hmCard).join('')+'</div>':'<div class="row-list">'+items.map(hmRow).join('')+'</div>';
  list.classList.remove('sw');void list.offsetWidth;list.classList.add('sw');
}
function renderBranches(){
  var el=A.$('#brlist');if(!el)return;var s=A.status();
  el.innerHTML=window.GBB.BR.map(function(b){var on=b.id===A.S.branch;
    return '<div class="br'+(on?' on':'')+'" data-r><span class="eyebrow"><span class="dot'+(s.open?'':' off')+'"></span>'+s.t+'</span>'+
    '<h3>'+b[A.S.L]+'</h3><div class="rows">'+
    '<span>'+A.I.phone+' '+b.ph+'</span>'+
    '<span>'+A.I.bike+' '+(b.deliv?A.tr('delivOk'):A.tr('delivNo'))+'</span>'+
    '<span>'+A.I.clock+' '+A.tr('mHours')+'</span></div>'+
    '<div class="acts"><button class="pill'+(on?' sel':'')+'" data-pick="'+b.id+'">'+(on?A.tr('chosen'):A.tr('choose'))+'</button>'+
    '<a class="pill" href="tel:+961'+b.ph.replace(/ /g,'')+'">'+A.tr('call')+'</a>'+
    '<a class="pill" href="'+A.mapsLink(b)+'" target="_blank" rel="noopener">'+A.tr('directions')+'</a></div></div>';}).join('');
}

/* sticky stage */
var leg,cur=-1,flat=false;
function setFlat(){
  if(!leg)return;
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  flat=reduce||window.innerWidth<900;
  leg.classList.toggle('flat',flat);
}
function onScroll(){
  if(!leg||flat)return;
  var r=leg.getBoundingClientRect(),total=leg.offsetHeight-window.innerHeight;
  var p=Math.min(1,Math.max(0,-r.top/Math.max(1,total)));
  var i=Math.min(LEG.length-1,Math.floor(p*LEG.length*0.999));
  if(i===cur)return;cur=i;
  A.$$('#legCopy .item').forEach(function(e,k){e.classList.toggle('on',k===i);});
  A.$$('#legPics img').forEach(function(e,k){e.classList.toggle('on',k===i);e.classList.toggle('past',k<i);});
  A.$$('#legProg i').forEach(function(e,k){e.classList.toggle('on',k<=i);});
}
/* gentle parallax on framed photos */
var par=[];
function parallax(){
  if(window.innerWidth<900)return;
  par.forEach(function(img){var r=img.parentNode.getBoundingClientRect();if(r.bottom<0||r.top>window.innerHeight)return;
    var c=(r.top+r.height/2-window.innerHeight/2)/window.innerHeight;img.style.transform='scale(1.1) translateY('+(c*-6).toFixed(2)+'%)';});
}

window.PAGE={render:function(){renderMenu();renderBranches();},onCart:function(){}};

document.addEventListener('DOMContentLoaded',function(){
  leg=A.$('#legends');setFlat();
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!reduce)par=A.$$('[data-par] img');
  var tick=false;
  window.addEventListener('scroll',function(){if(tick)return;tick=true;requestAnimationFrame(function(){onScroll();parallax();tick=false;});},{passive:true});
  window.addEventListener('resize',function(){setFlat();cur=-1;onScroll();});
  onScroll();parallax();
  document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-hm]');if(t){hmCat=t.getAttribute('data-hm');renderMenu();A.track&&A.track('home_menu_tab',{cat:hmCat});return;}});
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-pick]');if(!b)return;
    A.S.branch=b.getAttribute('data-pick');A.save();renderBranches();A.observe();
    A.$$('#brlist .br').forEach(function(x){x.classList.add('in');});
    var f=A.$('#fab');if(f)f.href=A.waLink(A.br(A.S.branch),A.tr('waHi'));
    A.track('pick_branch',{branch:A.S.branch});});
});
})();
