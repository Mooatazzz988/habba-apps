/* تطبيق «ورقة المدرسة» (school-sheet) · حركة وظيفية · ميوز · ٢٤ ديسمبر ٢٠٢٦
   الانتقال: التبديل بين «المسودة» و«الورقة» بينزلق من ناحية التاب اللي اتضغط. + ردّ لمس ٨٠ms. */
(function(){
  'use strict';
  window.Mo = window.Mo || {};
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){ window.Mo.enter=function(){}; return; }
  var CSS=''
  +'@keyframes moS-inR{from{opacity:0;transform:translateX(18px)}to{opacity:1;transform:none}}'
  +'@keyframes moS-inL{from{opacity:0;transform:translateX(-18px)}to{opacity:1;transform:none}}'
  +'@keyframes moS-press{to{transform:scale(.95)}}'
  +'.moS-inR{animation:moS-inR 230ms cubic-bezier(.22,1.2,.36,1) both}'
  +'.moS-inL{animation:moS-inL 230ms cubic-bezier(.22,1.2,.36,1) both}'
  +'.moS-press{animation:moS-press 80ms ease-out both}';
  var st=document.createElement('style'); st.textContent=CSS; (document.head||document.documentElement).appendChild(st);
  function press(el){
    if(!el || el.__moS) return; el.__moS=1;
    el.addEventListener('pointerdown',function(){ el.classList.remove('moS-press'); void el.offsetWidth; el.classList.add('moS-press'); },{passive:true});
    ['pointerup','pointercancel','pointerleave'].forEach(function(ev){ el.addEventListener(ev,function(){ el.classList.remove('moS-press'); },{passive:true}); });
  }
  function enter(view, dir){
    if(!view) return;
    view.classList.remove('moS-inR','moS-inL'); void view.offsetWidth;
    view.classList.add(dir===0?'moS-inL':'moS-inR');
  }
  /* تفويض على document: الصفحة بتعيد رسم التابات، فالمستمع على العنصر بيموت معاه */
  function boot(){
    document.addEventListener('pointerdown',function(e){
      var b=e.target.closest && e.target.closest('button');
      if(b){ b.classList.remove('moS-press'); void b.offsetWidth; b.classList.add('moS-press');
             setTimeout(function(){ b.classList.remove('moS-press'); },200); }
    },true);
    document.addEventListener('click',function(e){
      var t=e.target.closest && e.target.closest('.tab');
      if(!t) return;
      var idx = t.id === 'tabSheet' ? 1 : 0;
      setTimeout(function(){
        var views=document.querySelectorAll('#formView,#sheetView');
        for(var k=0;k<views.length;k++){
          var v=views[k]; if(v.hidden) continue;
          enter(v, idx);
        }
      },20);
    },true);
  }
  window.Mo.enter = enter;
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
