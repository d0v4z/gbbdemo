(function(){
var A=window.APP,G=window.GBB;
function price(m){return '<span class="price">'+A.money(m.p)+(m.real?'<small>*</small>':'')+'</span>';}
function badge(m){if(m.best)return '<span class="badge">'+A.tr('best')+'</span>';if(m.tag==='new')return '<span class="badge">'+A.tr('newT')+'</span>';return '';}
function card(m){
  var ph=m.img?'<div class="ph"><img src="img/'+m.img+'.webp" alt="'+A.nm(m)+'" loading="lazy">'+badge(m)+'</div>'
               :'<div class="ph type">'+badge(m)+'<span>'+A.nm(m)+'</span></div>';
  return '<article class="card" data-r>'+ph+'<div class="bd"><h3>'+A.nm(m)+'</h3><p>'+A.desc(m)+'</p><div class="ft">'+price(m)+
    '<button class="add" data-add="'+m.id+'">'+A.I.plus+' <span>'+A.tr('addS')+'</span></button></div></div></article>';
}
function row(m){
  return '<div class="ri" data-r><div class="nm">'+A.nm(m)+(A.desc(m)?'<small>'+A.desc(m)+'</small>':'')+'</div>'+price(m)+
    '<button class="add mini" data-add="'+m.id+'" aria-label="'+A.tr('addS')+' '+A.nm(m)+'">'+A.I.plus+'</button></div>';
}
function render(){
  var keys=Object.keys(G.CATS);
  A.$('#tabs').innerHTML=keys.map(function(k,i){return '<a class="pill'+(i?'':' sel')+'" href="#'+k+'" data-tab="'+k+'">'+G.CATS[k][A.S.L==='ar'?1:0]+'</a>';}).join('');
  A.$('#cats').innerHTML=keys.map(function(k){
    var items=G.M.filter(function(m){return m.c===k;});
    var big=(k==='beef'||k==='chicken');
    return '<section class="cat" id="'+k+'"><div class="cat-h" data-r><h2>'+G.CATS[k][A.S.L==='ar'?1:0]+'</h2><span>'+items.length+' '+A.tr('items')+'</span></div>'+
      (big?'<div class="grid">'+items.map(card).join('')+'</div>':'<div class="row-list">'+items.map(row).join('')+'</div>')+'</section>';
  }).join('');
  spy();
}
var sio;
function spy(){
  if(!('IntersectionObserver' in window))return;
  if(sio)sio.disconnect();
  sio=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){var id=x.target.id;
    A.$$('#tabs a').forEach(function(a){a.classList.toggle('sel',a.getAttribute('data-tab')===id);});}});},{rootMargin:'-40% 0px -55% 0px'});
  A.$$('.cat').forEach(function(s){sio.observe(s);});
}
window.PAGE={render:render};
})();
