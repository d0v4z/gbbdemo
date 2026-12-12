(function(){
/* In-house (table QR) menu: view only. No ordering, no buttons except the language switch. */
var A=window.APP,G=window.GBB;
function render(){
  var keys=Object.keys(G.CATS);
  A.$('#cats').innerHTML=keys.map(function(k){
    return '<section class="cat" id="c-'+k+'"><div class="cat-h"><h2>'+G.CATS[k][A.S.L==='ar'?1:0]+'</h2></div>'+
    G.M.filter(function(m){return m.c===k;}).map(function(m){
      return '<div class="qi">'+(m.img?'<div class="th"><img src="img/'+m.img+'.webp" alt="" loading="lazy"></div>':'')+
      '<div class="nm"><b>'+A.nm(m)+'</b><small>'+A.desc(m)+'</small></div><span class="price">'+A.money(m.p)+(m.real?'<small>*</small>':'')+'</span></div>';}).join('')+'</section>';
  }).join('');
}
window.PAGE={render:render};
})();
