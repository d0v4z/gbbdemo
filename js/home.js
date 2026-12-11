(function(){
var A=window.APP;
var LEG=['wagyu','ultimate','perdu','jam'];
function addBtn(id){return '<button class="add" data-add="'+id+'">'+A.I.plus+' <span>'+A.tr('add')+'</span></button>';}
function price(m){return '<span class="price">'+A.money(m.p)+(m.real?'<small>*</small>':'')+'</span>';}

function renderLegends(){
  var copy=A.$('#legCopy'),pics=A.$('#legPics'),pr=A.$('#legProg');if(!copy)return;
  copy.innerHTML=LEG.map(function(id,i){var m=A.item(id);
    return '<div class="item" data-i="'+i+'"><div class="fpic"><img src="img/'+m.img+'.webp" alt="'+A.nm(m)+'" loading="lazy"></div>'+
    '<div class="idx"><b>0'+(i+1)+'</b> / 0'+LEG.length+'</div><h3>'+A.nm(m)+'</h3><p>'+A.desc(m)+'</p>'+
    '<div class="buy">'+price(m)+addBtn(id)+'</div></div>';}).join('');
  if(!pics.children.length)pics.innerHTML=LEG.map(function(id,i){var m=A.item(id);return '<img src="img/'+m.img+'.webp" alt="" data-i="'+i+'" '+(i?'loading="lazy"':'')+'>';}).join('');
  pr.innerHTML=LEG.map(function(){return '<i><b></b></i>';}).join('');
  cur=-1;onScroll();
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

window.PAGE={render:function(){renderLegends();renderBranches();},onCart:function(){}};

document.addEventListener('DOMContentLoaded',function(){
  leg=A.$('#legends');setFlat();
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!reduce)par=A.$$('[data-par] img');
  var tick=false;
  window.addEventListener('scroll',function(){if(tick)return;tick=true;requestAnimationFrame(function(){onScroll();parallax();tick=false;});},{passive:true});
  window.addEventListener('resize',function(){setFlat();cur=-1;onScroll();});
  onScroll();parallax();
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-pick]');if(!b)return;
    A.S.branch=b.getAttribute('data-pick');A.save();renderBranches();A.observe();
    A.$$('#brlist .br').forEach(function(x){x.classList.add('in');});
    var f=A.$('#fab');if(f)f.href=A.waLink(A.br(A.S.branch),A.tr('waHi'));
    A.track('pick_branch',{branch:A.S.branch});});
});
})();
