/* تطبيق «الأطفال» (kids) · حركة وظيفية · ميوز · ٢٤ ديسمبر ٢٠٢٦
   الانتقال: الكارت لما يتفتح بيلف ويبان وشّه التاني — الحركة بتقول «الكارت اتقلب»،
   مش بس ظهر. + ردّ لمس ٨٠ms. */
(function(){
  'use strict';
  window.Mo = window.Mo || {};
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){ window.Mo.flipCard=function(){}; return; }
  var CSS=''
  +'@keyframes moK-flip{0%{transform:scaleY(1)}45%{transform:scaleY(.06) scaleX(1.06)}55%{transform:scaleY(.06) scaleX(1.06)}100%{transform:scaleY(1)}}'
  +'@keyframes moK-word{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}'
  +'@keyframes moK-ring{from{stroke-dashoffset:120}to{stroke-dashoffset:0}}'
  +'@keyframes moK-press{to{transform:scale(.94)}}'
  +'.moK-flip{animation:moK-flip 360ms cubic-bezier(.22,1.1,.36,1) both}'
  +'.moK-word{animation:moK-word 220ms cubic-bezier(.22,1.25,.36,1) 140ms both}'
  +'.lt.open .ring{stroke-dasharray:120;animation:moK-ring 320ms cubic-bezier(.22,.9,.28,1) both}'
  +'.moK-press{animation:moK-press 80ms ease-out both}';
  var st=document.createElement('style'); st.textContent=CSS; (document.head||document.documentElement).appendChild(st);
  function press(el){
    if(!el || el.__moK) return; el.__moK=1;
    el.addEventListener('pointerdown',function(){ el.classList.remove('moK-press'); void el.offsetWidth; el.classList.add('moK-press'); },{passive:true});
    ['pointerup','pointercancel','pointerleave'].forEach(function(ev){ el.addEventListener(ev,function(){ el.classList.remove('moK-press'); },{passive:true}); });
  }
  function flipCard(c){
    if(!c) return;
    c.classList.remove('moK-flip'); void c.offsetWidth; c.classList.add('moK-flip');
    var w=c.querySelector('.wd'); if(w){ w.classList.remove('moK-word'); void w.offsetWidth; w.classList.add('moK-word'); }
  }
  function boot(){
    /* تفويض على document: الصفحة بتعيد بناء صف الحروف، فالمستمع على العنصر بيموت معاه.
       واللمس نفسه هو اللي بيلف الكارت — رد فوري من غير انتظار أي حالة. */
    document.addEventListener('pointerdown',function(e){
      var c=e.target.closest && e.target.closest('.lt');
      if(c) flipCard(c);
    },{passive:true,capture:true});
  }
  window.Mo.flipCard = flipCard;
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
