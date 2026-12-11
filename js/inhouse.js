(function(){
var A=window.APP,G=window.GBB;
function b(){return A.br(A.S.branch);}
function msg(){
  var c=A.S.tcart,L=['Table order (GBB '+b().en+') - Table '+(A.S.table||'?'),''];
  Object.keys(c).forEach(function(id){var m=A.item(id);if(m)L.push(c[id]+' x '+m.en[0]+' - '+A.money(m.p*c[id]));});
  L.push('','Total: '+A.money(A.sum(c)),'House deal: free fries, sauce, coleslaw and soft drink with each burger');
  return L.join('\n');
}
function qtyCtl(id){var q=A.S.tcart[id]||0;
  if(!q)return '<button class="add mini" data-add="'+id+'" data-w="t" aria-label="'+A.tr('addS')+' '+A.nm(A.item(id))+'">'+A.I.plus+'</button>';
  return '<div class="qty"><button data-tq="'+id+'" data-d="-1" aria-label="-">−</button><span>'+q+'</span><button data-tq="'+id+'" data-d="1" aria-label="+">+</button></div>';}
function render(){
  var h=location.hash.replace('#','');if(h==='antelias'||h==='kaslik'){A.S.branch=h;A.save();}
  A.$('#brs').innerHTML=G.BR.map(function(x){return '<button class="'+(x.id===A.S.branch?'sel':'')+'" data-br="'+x.id+'"><b>'+x[A.S.L]+'</b></button>';}).join('');
  A.$('#tno').value=A.S.table||'';
  var keys=Object.keys(G.CATS);
  A.$('#tabs').innerHTML=keys.map(function(k,i){return '<a class="pill'+(i?'':' sel')+'" href="#c-'+k+'">'+G.CATS[k][A.S.L==='ar'?1:0]+'</a>';}).join('');
  A.$('#cats').innerHTML=keys.map(function(k){
    return '<section class="cat" id="c-'+k+'"><div class="cat-h"><h2>'+G.CATS[k][A.S.L==='ar'?1:0]+'</h2></div>'+
    G.M.filter(function(m){return m.c===k;}).map(function(m){
      return '<div class="qi">'+(m.img?'<div class="th"><img src="img/'+m.img+'.webp" alt="" loading="lazy"></div>':'')+
      '<div class="nm"><b>'+A.nm(m)+'</b><small>'+A.desc(m)+'</small><span class="price">'+A.money(m.p)+(m.real?'<small>*</small>':'')+'</span></div><span data-ctl="'+m.id+'">'+qtyCtl(m.id)+'</span></div>';}).join('')+'</section>';
  }).join('');
  sheet();
}
function sheet(){
  A.$$('[data-ctl]').forEach(function(e){e.innerHTML=qtyCtl(e.getAttribute('data-ctl'));});
  var c=A.S.tcart,n=A.count(c),s=A.$('#sheet');
  s.classList.toggle('show',n>0);
  A.$('#slines').innerHTML=Object.keys(c).map(function(id){var m=A.item(id);return '<div class="ln"><div class="nm">'+c[id]+' × '+A.nm(m)+'</div><span>'+A.money(m.p*c[id])+'</span></div>';}).join('');
  A.$('#stotal').textContent=A.money(A.sum(c));
  A.$('#scount').textContent=n;
}
function send(e){
  var err=A.$('#err');err.textContent='';
  if(!A.count(A.S.tcart)){e.preventDefault();err.textContent=A.tr('errItems');return;}
  if(!String(A.S.table).trim()){e.preventDefault();err.textContent=A.tr('errTable');A.$('#tno').focus();return;}
  this.href=A.waLink(b(),msg());
  A.track('send_table_order',{branch:A.S.branch,table:A.S.table});
}
window.PAGE={render:render,onCart:sheet};
document.addEventListener('DOMContentLoaded',function(){
  document.addEventListener('click',function(e){
    var t=e.target.closest&&e.target.closest('[data-br],[data-tq]');if(!t)return;
    if(t.hasAttribute('data-br')){A.S.branch=t.getAttribute('data-br');A.save();A.$$('#brs button').forEach(function(x){x.classList.toggle('sel',x===t);});return;}
    var id=t.getAttribute('data-tq');A.setQty(id,(A.S.tcart[id]||0)+parseInt(t.getAttribute('data-d'),10),'t');
  });
  A.$('#tno').addEventListener('input',function(){A.S.table=this.value.replace(/[^0-9a-zA-Z]/g,'').slice(0,4);this.value=A.S.table;A.save();});
  A.$('#send').addEventListener('click',send);
  A.$('#sgrab').addEventListener('click',function(){A.$('#sheet').classList.toggle('min');});
});
})();
