/* Scroll intro: the burger splits open, then lands next to the order buttons. */
(function(){
  var sec=document.querySelector('.intro');if(!sec)return;
  var A=window.APP,G=window.GBB;
  function prices(){[].forEach.call(sec.querySelectorAll('[data-price]'),function(e){var m=G.M.filter(function(x){return x.id===e.getAttribute('data-price');})[0];if(m)e.textContent=A&&A.money?A.money(m.p):'$'+m.p;});}
  var root=document.documentElement,reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ss=function(a,b,x){var t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t);};
  /* frame sequence: the burger gets sliced, the camera pulls back, the other two slide in */
  var N=100,cv=document.getElementById('iseq'),cx=cv&&cv.getContext('2d'),F=new Array(N),want=0,drawn=-1;
  function src(i){return 'img/seq/'+('00'+i).slice(-3)+'.webp';}
  function load(i){if(F[i])return;var im=new Image();im.decoding='async';im.onload=function(){F[i]=im;if(i===want||drawn<0)draw();};im.src=src(i);F[i]=null;}
  function draw(){if(!cx)return;var i=want;while(i>0&&!F[i])i--;var k=i;if(!F[k]){for(k=want;k<N&&!F[k];k++);if(k>=N)return;}
    if(k===drawn)return;drawn=k;cx.clearRect(0,0,cv.width,cv.height);cx.drawImage(F[k],0,0,cv.width,cv.height);}
  (function preload(){load(0);var order=[];for(var s of [8,4,2,1])for(var i=0;i<N;i+=s)if(order.indexOf(i)<0)order.push(i);
    var q=order.slice(),busy=0;function next(){while(busy<4&&q.length){var i=q.shift();if(F[i]!==undefined)continue;busy++;(function(i){var im=new Image();im.onload=im.onerror=function(){if(im.naturalWidth)F[i]=im;busy--;if(Math.abs(i-want)<4)draw();next();};im.src=src(i);F[i]=null;})(i);}}
    if(document.readyState==='complete')next();else addEventListener('load',next);next();})();
  var raf=0,lastP=-1;
  function frame(){
    raf=0;
    var r=sec.getBoundingClientRect(),span=Math.max(1,sec.offsetHeight-innerHeight);
    var p=reduce?1:Math.min(1,Math.max(0,-r.top/span));
    if(Math.abs(p-lastP)<.0005)return;lastP=p;
    var lin=Math.min(1,Math.max(0,(p-.02)/.78)),fin=ss(.74,.95,p);
    want=Math.round(lin*(N-1));draw();
    var big=innerWidth<=900?1.32:1.14,f=want/(N-1),cz=big-(big-1)*ss(.34,.62,f);sec.style.setProperty('--cz',cz.toFixed(4));
    sec.style.setProperty('--p',p.toFixed(4));
    sec.style.setProperty('--txt',(ss(.14,.26,p)-ss(.44,.54,p)).toFixed(4));
    sec.style.setProperty('--fin',fin.toFixed(4));
    sec.style.setProperty('--hint',(1-ss(0,.06,p)).toFixed(4));
    sec.classList.toggle('done',p>.9);
  }
  function req(){if(!raf)raf=requestAnimationFrame(frame);}
  addEventListener('scroll',req,{passive:true});addEventListener('resize',function(){lastP=-1;req();});
  document.addEventListener('DOMContentLoaded',function(){prices();lastP=-1;frame();requestAnimationFrame(function(){sec.classList.add('ready');});});
  if(document.readyState!=='loading'){prices();frame();requestAnimationFrame(function(){sec.classList.add('ready');});}
  var _lang=document.querySelector('.lang');if(_lang)_lang.addEventListener('click',function(){setTimeout(prices,50);});
})();
