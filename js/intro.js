/* Scroll intro: the burger splits open, then lands next to the order buttons. */
(function(){
  var sec=document.querySelector('.intro');if(!sec)return;
  var A=window.APP,G=window.GBB;
  function prices(){[].forEach.call(sec.querySelectorAll('[data-price]'),function(e){var m=G.M.filter(function(x){return x.id===e.getAttribute('data-price');})[0];if(m)e.textContent=A&&A.money?A.money(m.p):'$'+m.p;});}
  var root=document.documentElement,reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ss=function(a,b,x){var t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t);};
  var raf=0,lastP=-1;
  function frame(){
    raf=0;
    var r=sec.getBoundingClientRect(),span=Math.max(1,sec.offsetHeight-innerHeight);
    var p=reduce?1:Math.min(1,Math.max(0,-r.top/span));
    if(Math.abs(p-lastP)<.0005)return;lastP=p;
    var split=ss(.08,.36,p)-ss(.5,.68,p),fin=ss(.6,.9,p);
    sec.style.setProperty('--p',p.toFixed(4));
    sec.style.setProperty('--split',split.toFixed(4));
    sec.style.setProperty('--txt',(ss(.16,.34,p)-ss(.46,.58,p)).toFixed(4));
    sec.style.setProperty('--fin',fin.toFixed(4));
    sec.style.setProperty('--side',ss(.66,.92,p).toFixed(4));
    sec.style.setProperty('--hint',(1-ss(0,.06,p)).toFixed(4));
    sec.classList.toggle('done',p>.86);
  }
  function req(){if(!raf)raf=requestAnimationFrame(frame);}
  addEventListener('scroll',req,{passive:true});addEventListener('resize',function(){lastP=-1;req();});
  document.addEventListener('DOMContentLoaded',function(){prices();lastP=-1;frame();requestAnimationFrame(function(){sec.classList.add('ready');});});
  if(document.readyState!=='loading'){prices();frame();requestAnimationFrame(function(){sec.classList.add('ready');});}
  var _lang=document.querySelector('.lang');if(_lang)_lang.addEventListener('click',function(){setTimeout(prices,50);});
})();
