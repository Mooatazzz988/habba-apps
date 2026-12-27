/* ================================================================
   تطبيق «ولي الأمر» · حركة وظيفية · ميوز · ٢٤ ديسمبر ٢٠٢٦
   مش زينة — الحركة بتوضّح حاجة:
   ١) اختيار هدف = انتقال حالة: الكروت اللي فضلت بتدخل بتتابع ٤٠ms،
      والعدّاد بيعدّ من ٠ للرقم (مش بيقفز) — فبتشوف إن الفلتر اشتغل.
   ٢) ردّ لمس في ٩٠ms على أي شيب أو كارت.
   ================================================================ */
(function(){
  'use strict';
  window.Mo = window.Mo || {};
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){ window.Mo.restagger=function(){}; return; }

  var CSS = ''
  + '@keyframes moP-in{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}'
  + '@keyframes moP-press{to{transform:scale(.96)}}'
  + '.moP-in{animation:moP-in 260ms cubic-bezier(.22,1.25,.36,1) both}'
  + '.moP-press{animation:moP-press 90ms ease-out both}';
  var st = document.createElement('style'); st.textContent = CSS; (document.head||document.documentElement).appendChild(st);

  function press(el){
    if(!el || el.__moP) return;
    el.__moP = 1;
    el.addEventListener('pointerdown', function(){
      el.classList.remove('moP-press');
      void el.offsetWidth;
      el.classList.add('moP-press');
    }, {passive:true});
    ['pointerup','pointercancel','pointerleave'].forEach(function(ev){
      el.addEventListener(ev, function(){ el.classList.remove('moP-press'); }, {passive:true});
    });
  }

  function cards(){ return document.querySelectorAll('#ex .ex'); }

  var counting = 0;
  function countTo(el, to){
    var from = parseInt(el.textContent,10);
    if(isNaN(from)) from = 0;
    if(from === to) return;
    cancelAnimationFrame(counting);
    var t0 = performance.now(), DUR = 240;
    (function step(t){
      var k = Math.min(1,(t-t0)/DUR);
      el.textContent = String(Math.round(from + (to-from)*k));
      if(k < 1) counting = requestAnimationFrame(step);
    })(t0);
  }

  function restagger(){
    var vis = [], all = cards();
    for(var i=0;i<all.length;i++) if(!all[i].hidden) vis.push(all[i]);
    for(var j=0;j<vis.length;j++){
      var c = vis[j];
      c.classList.remove('moP-in');
      void c.offsetWidth;
      c.style.animationDelay = Math.min(j*40, 400) + 'ms';
      c.classList.add('moP-in');
      press(c);
    }
    var n = document.querySelector('#exCount .num');
    if(n) countTo(n, vis.length);
  }

  function boot(){
    var rail = document.getElementById('goals');
    if(rail) rail.addEventListener('click', function(){ setTimeout(restagger, 16); }, false);
    var chips = document.querySelectorAll('#goals .chip');
    for(var i=0;i<chips.length;i++) press(chips[i]);
    for(var j=0;j<cards().length;j++) press(cards()[j]);
    setTimeout(restagger, 120);
  }

  window.Mo.restagger = restagger;
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
