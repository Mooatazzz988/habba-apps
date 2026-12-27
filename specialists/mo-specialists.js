/* تطبيق «الأخصائي» (specialists) · حركة وظيفية · ميوز · ٢٤ ديسمبر ٢٠٢٦
   الانتقال مختلف عن «ولي الأمر»: الكروت المستبعدة بتتقلّص وتخرج (١٤٠ms)
   وبعدها اللي فضلت بتدخل بتتابع ٣٥ms. + ردّ لمس ٨٠ms. */
(function(){
  'use strict';
  window.Mo = window.Mo || {};
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){ window.Mo.restagger=function(){}; return; }
  var CSS=''
  +'@keyframes moX-out{to{opacity:0;transform:scale(.96)}}'
  +'@keyframes moX-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}'
  +'@keyframes moX-press{to{transform:scale(.96)}}'
  +'.moX-out{animation:moX-out 140ms ease-in both}'
  +'.moX-in{animation:moX-in 240ms cubic-bezier(.22,1.25,.36,1) both}'
  +'.moX-press{animation:moX-press 80ms ease-out both}';
  var st=document.createElement('style'); st.textContent=CSS; (document.head||document.documentElement).appendChild(st);
  function press(el){
    if(!el || el.__moX) return; el.__moX=1;
    el.addEventListener('pointerdown',function(){ el.classList.remove('moX-press'); void el.offsetWidth; el.classList.add('moX-press'); },{passive:true});
    ['pointerup','pointercancel','pointerleave'].forEach(function(ev){ el.addEventListener(ev,function(){ el.classList.remove('moX-press'); },{passive:true}); });
  }
  var prev=[];
  function restagger(){
    var all=document.querySelectorAll('#ex .ex'), vis=[];
    for(var i=0;i<all.length;i++){
      var c=all[i];
      if(c.hidden){
        if(prev.indexOf(c)>-1){ c.classList.remove('moX-in'); void c.offsetWidth; c.classList.add('moX-out'); }
      } else vis.push(c);
    }
    prev=vis.slice();
    for(var j=0;j<vis.length;j++){
      var v=vis[j];
      v.classList.remove('moX-out'); v.classList.remove('moX-in'); void v.offsetWidth;
      v.style.animationDelay=Math.min(j*35,350)+'ms';
      v.classList.add('moX-in');
      press(v);
    }
  }
  function boot(){
    var rail=document.getElementById('goals');
    if(rail) rail.addEventListener('click',function(){ setTimeout(restagger,16); },false);
    var chips=document.querySelectorAll('#goals .chip');
    for(var i=0;i<chips.length;i++) press(chips[i]);
    setTimeout(restagger,120);
  }
  window.Mo.restagger = restagger;
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
