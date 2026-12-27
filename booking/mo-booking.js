/* تطبيق «الحجز» (booking) · حركة وظيفية · ميوز · ٢٤ ديسمبر ٢٠٢٦
   الانتقال: الميعاد لما تختاره، حلقة بتترسم حواليه (٣٠٠ms) والزر بيكبر شوية. + ردّ لمس ٨٠ms. */
(function(){
  'use strict';
  window.Mo = window.Mo || {};
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){ window.Mo.pop=function(){}; return; }
  var CSS=''
  +'@keyframes moB-ring{from{stroke-dashoffset:160}to{stroke-dashoffset:0}}'
  +'@keyframes moB-pop{0%{transform:scale(1)}55%{transform:scale(1.06)}100%{transform:scale(1.02)}}'
  +'@keyframes moB-press{to{transform:scale(.95)}}'
  +'.slot{position:relative}'
  +'.slot.moB-pop{animation:moB-pop 260ms cubic-bezier(.22,1.25,.36,1) both}'
  +'.slot.moB-pop::after{content:"";position:absolute;inset:-3px;border-radius:inherit;border:2px solid #8F5227;'
  +'animation:moB-ring 300ms cubic-bezier(.22,.9,.28,1) both;pointer-events:none}'
  +'.moB-press{animation:moB-press 80ms ease-out both}';
  var st=document.createElement('style'); st.textContent=CSS; (document.head||document.documentElement).appendChild(st);
  function press(el){
    if(!el || el.__moB) return; el.__moB=1;
    el.addEventListener('pointerdown',function(){ el.classList.remove('moB-press'); void el.offsetWidth; el.classList.add('moB-press'); },{passive:true});
    ['pointerup','pointercancel','pointerleave'].forEach(function(ev){ el.addEventListener(ev,function(){ el.classList.remove('moB-press'); },{passive:true}); });
  }
  function pop(el){
    if(!el) return;
    el.classList.remove('moB-pop'); void el.offsetWidth; el.classList.add('moB-pop');
  }
  function boot(){
    var slots=document.querySelectorAll('.slot');
    for(var i=0;i<slots.length;i++){
      press(slots[i]);
      slots[i].addEventListener('click',function(){
        var s=this;
        requestAnimationFrame(function(){ pop(s); });
      });
    }
    var btns=document.querySelectorAll('button');
    for(var j=0;j<btns.length;j++) press(btns[j]);
  }
  window.Mo.pop = pop;
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
