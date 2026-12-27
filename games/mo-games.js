/* تطبيق «الألعاب» (games) · حركة وظيفية · ميوز · ٢٤ ديسمبر ٢٠٢٦
   الانتقال: فلتر المهارة بيعيد ترتيب الكروت — الكروت اللي فضلت بتدخل واحد ورا التاني
   من تحت (٤٠ms بين كل كارت)، فالتصفية بتبان كحركة مش كقطع. + ردّ لمس ٨٠ms. */
(function(){
  'use strict';
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var CSS=''
  +'@keyframes moG-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}'
  +'@keyframes moG-press{to{transform:scale(.97)}}'
  +'.moG-in{animation:moG-in 200ms cubic-bezier(.22,1.2,.36,1) both}'
  +'.moG-press{animation:moG-press 80ms ease-out both}';
  var st=document.createElement('style'); st.textContent=CSS;
  (document.head||document.documentElement).appendChild(st);
  function press(el){
    if(!el || el.__moG) return; el.__moG=1;
    el.addEventListener('pointerdown',function(){ el.classList.remove('moG-press'); void el.offsetWidth; el.classList.add('moG-press'); },{passive:true});
    ['pointerup','pointercancel','pointerleave'].forEach(function(ev){ el.addEventListener(ev,function(){ el.classList.remove('moG-press'); },{passive:true}); });
  }
  function cards(){ return document.querySelectorAll('.card'); }
  function restagger(){
    var cs=cards(), k=0;
    for(var i=0;i<cs.length;i++){
      var c=cs[i]; if(c.offsetParent===null) continue;
      c.classList.remove('moG-in'); void c.offsetWidth;
      c.style.animationDelay=(Math.min(k,8)*40)+'ms';
      c.classList.add('moG-in'); k++;
    }
  }
  function boot(){
    var f=document.getElementById('filters');
    if(f) f.addEventListener('click',function(){ setTimeout(restagger,16); },false);
    var all=document.querySelectorAll('.card, .row, #filters .chip');
    for(var i=0;i<all.length;i++) press(all[i]);
    setTimeout(restagger,120);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
