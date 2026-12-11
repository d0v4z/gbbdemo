(function(){
var A=window.APP,G=window.GBB;
var F={name:'',phone:'',area:'',addr:'',notes:''};
function b(){return A.br(A.S.branch);}
function fixMode(){if(!b().deliv&&A.S.mode==='delivery'){A.S.mode='pickup';A.save();}}
function msg(){
  var br=b(),c=A.S.cart,L=[];
  L.push('New order (GBB '+br.en+')','');
  Object.keys(c).forEach(function(id){var m=A.item(id);if(m)L.push(c[id]+' x '+m.en[0]+' - '+A.money(m.p*c[id]));});
  L.push('Bun: '+A.S.bun,'Total: '+A.money(A.sum())+(A.S.mode==='delivery'?' + delivery':''),'');
  L.push(A.S.mode==='delivery'?'Delivery (cash on delivery)':'Pick-up');
  L.push('Name: '+F.name,'Phone: '+F.phone);
  if(A.S.mode==='delivery'){L.push('Area: '+F.area,'Address: '+F.addr);}
  if(F.notes)L.push('Notes: '+F.notes);
  return L.join('\n');
}
function lines(){
  var c=A.S.cart,ids=Object.keys(c);
  if(!ids.length)return '<div class="emptybox"><b>'+A.tr('empty')+'</b><div>'+A.tr('emptySub')+'</div><a class="btn y sm" href="menu.html">'+A.tr('nMenu')+' <span class="ar">'+A.I.arrow+'</span></a></div>';
  return ids.map(function(id){var m=A.item(id);if(!m)return '';
    return '<div class="ln"><div class="nm">'+A.nm(m)+'<small>'+A.money(m.p)+'</small></div><div class="qty"><button data-q="'+id+'" data-d="-1" aria-label="-">−</button><span>'+c[id]+'</span><button data-q="'+id+'" data-d="1" aria-label="+">+</button></div><span class="price" style="font-size:20px;min-width:56px;text-align:end">'+A.money(m.p*c[id])+'</span></div>';}).join('');
}
function renderSummary(){
  A.$('#lines').innerHTML=lines();
  var has=A.count()>0;
  A.$('#sumbox').style.display=has?'':'none';
  A.$('#subtotal').textContent=A.money(A.sum());
  A.$('#total').textContent=A.money(A.sum());
  A.$('#delrow').style.display=A.S.mode==='delivery'?'':'none';
  A.$('#pv').textContent=msg();
}
function render(){
  fixMode();
  A.$('#brs').innerHTML=G.BR.map(function(x){var s=A.status();return '<button class="'+(x.id===A.S.branch?'sel':'')+'" data-br="'+x.id+'"><b>'+x[A.S.L]+'</b><small>'+x.ph+' · '+(x.deliv?A.tr('delivOk'):A.tr('delivNo'))+'</small></button>';}).join('');
  A.$('#modes').innerHTML=['delivery','pickup'].map(function(k){var dis=(k==='delivery'&&!b().deliv);
    return '<button class="'+(A.S.mode===k?'sel':'')+'" data-mode="'+k+'"'+(dis?' disabled':'')+'><b>'+A.tr(k)+'</b><small>'+(dis?A.tr('delivOnly'):A.tr(k==='delivery'?'delivSub':'pickSub'))+'</small></button>';}).join('');
  A.$('#buns').innerHTML=['white','black'].map(function(k){return '<button class="'+(A.S.bun===k?'sel':'')+'" data-bun="'+k+'"><b>'+A.tr(k==='white'?'bunW':'bunB')+'</b></button>';}).join('');
  A.$$('.delonly').forEach(function(e){e.style.display=A.S.mode==='delivery'?'':'none';});
  renderSummary();
}
function send(e){
  var err=A.$('#err');err.textContent='';
  if(!A.count()){e.preventDefault();err.textContent=A.tr('errItems');return;}
  if(!F.name.trim()||!F.phone.trim()){e.preventDefault();err.textContent=A.tr('errName');return;}
  if(A.S.mode==='delivery'&&(!F.area.trim()||!F.addr.trim())){e.preventDefault();err.textContent=A.tr('errAddr');return;}
  this.href=A.waLink(b(),msg());
  A.track('send_order',{branch:A.S.branch,mode:A.S.mode,total:A.sum()});
}
window.PAGE={render:render,onCart:renderSummary};
document.addEventListener('DOMContentLoaded',function(){
  document.addEventListener('click',function(e){
    var t=e.target.closest&&e.target.closest('[data-br],[data-mode],[data-bun],[data-q]');if(!t)return;
    if(t.hasAttribute('data-br'))A.S.branch=t.getAttribute('data-br');
    if(t.hasAttribute('data-mode'))A.S.mode=t.getAttribute('data-mode');
    if(t.hasAttribute('data-bun'))A.S.bun=t.getAttribute('data-bun');
    if(t.hasAttribute('data-q')){var id=t.getAttribute('data-q');A.setQty(id,(A.S.cart[id]||0)+parseInt(t.getAttribute('data-d'),10));return;}
    A.save();render();
  });
  ['name','phone','area','addr','notes'].forEach(function(k){var el=A.$('#f_'+k);if(el)el.addEventListener('input',function(){F[k]=el.value;A.$('#pv').textContent=msg();});});
  A.$('#send').addEventListener('click',send);
});
})();
