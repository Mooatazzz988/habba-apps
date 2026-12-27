/* تطبيق «الطفل» (child) · حركة وظيفية · ميوز · ٢٤ ديسمبر ٢٠٢٦
   الانتقال: كل مرة القائمة بتتبني من جديد، الكروت بتدخل بتتابع ٤٥ms —
   فبتشوف إن فيه حاجة اتغيرت، مش القائمة بتقفز. + ردّ لمس ٨٠ms. */
(function(){
  'use strict';
  window.Mo = window.Mo || {};
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){ window.Mo.pickPulse=function(){}; window.Mo.stagger=function(){}; return; }
  var CSS=''
  +'@keyframes moC-in{from{opacity:0;transform:translateY(12px) scale(.98)}to{opacity:1;transform:none}}'
  +'@keyframes moC-press{to{transform:scale(.95)}}'
  +'.moC-in{animation:moC-in 240ms cubic-bezier(.22,1.25,.36,1) both}'
  +'.moC-press{animation:moC-press 80ms ease-out both}'
  +'@keyframes moC-pick{0%{transform:scale(1)}45%{transform:scale(1.08)}100%{transform:scale(1.02)}}'
  +'.moC-pick{animation:moC-pick 280ms cubic-bezier(.22,1.3,.36,1) both}';
  var st=document.createElement('style'); st.textContent=CSS; (document.head||document.documentElement).appendChild(st);
  function press(el){
    if(!el || el.__moC) return; el.__moC=1;
    el.addEventListener('pointerdown',function(){ el.classList.remove('moC-press'); void el.offsetWidth; el.classList.add('moC-press'); },{passive:true});
    ['pointerup','pointercancel','pointerleave'].forEach(function(ev){ el.addEventListener(ev,function(){ el.classList.remove('moC-press'); },{passive:true}); });
  }
  function stagger(){
    var kids=document.querySelectorAll('#list .kid');
    for(var i=0;i<kids.length;i++){
      var k=kids[i];
      k.classList.remove('moC-in'); void k.offsetWidth;
      k.style.animationDelay=Math.min(i*45,360)+'ms';
      k.classList.add('moC-in');
      press(k);
    }
  }
  function pickPulse(ch){
    if(!ch) return;
    var all=document.querySelectorAll('.chip');
    for(var i=0;i<all.length;i++) all[i].classList.remove('moC-pick');
    ch.classList.remove('moC-pick'); void ch.offsetWidth; ch.classList.add('moC-pick');
  }
  function boot(){
    /* اختيار «مين بيملا» = انتقال حالة: الشيب المختار بياخد نبضة */
    document.addEventListener('click',function(e){
      var ch=e.target.closest && e.target.closest('.chip');
      if(ch) pickPulse(ch);
    },true);
    var list=document.getElementById('list');
    if(list && window.MutationObserver) new MutationObserver(function(){ setTimeout(stagger,20); }).observe(list,{childList:true});
    var chips=document.querySelectorAll('.chip');
    for(var i=0;i<chips.length;i++) press(chips[i]);
    setTimeout(stagger,120);
  }
  window.Mo.pickPulse = pickPulse; window.Mo.stagger = stagger;
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
