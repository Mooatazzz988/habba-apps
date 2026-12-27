/* ردّ اللمس المشترك · ميوز · ٢٤ ديسمبر ٢٠٢٦ · v2
   السيلكتور مضيّق (قرار الوالد ٣:٤١ م): العنصر بيتضغط لو هو فعلًا قابل للضغط —
   `a[href]` · `button:not([disabled])` · `[role=button]` · `[tabindex]` مش -1 · أو `[data-press]` صريح.
   أي `.row`/`.item`/`.card` مش جوّه واحد من دول مش بيتضغط — لو محتاجها تتحس، حطّ `data-press` بإيدك.
   الإحساس: سكيل ٤٪ + تغميق السطح (brightness ٠٫٩٦) في ٨٠ms — السكيل لوحده مش محسوس على كارت كبير. */
(function(){
  'use strict';
  window.Mo = window.Mo || {};
  var SEL = 'a[href],button:not([disabled]),[role="button"],[tabindex]:not([tabindex="-1"]),[data-press]';
  var CSS = SEL + '{transition:scale 90ms cubic-bezier(.22,1.2,.36,1),filter 90ms ease-out !important}'
    + '.moP-press{scale:.96 !important;filter:brightness(.96) !important;'
    + 'transition:scale 80ms cubic-bezier(.4,0,.6,1),filter 80ms ease-out !important}';
  var st=document.createElement('style'); st.textContent=CSS;
  (document.head||document.documentElement).appendChild(st);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){
    window.Mo.pressRelease=function(){}; return;
  }
  var cur=null;
  function down(e){
    var el=e.target.closest && e.target.closest(SEL);
    if(!el) return;
    if(cur && cur!==el) cur.classList.remove('moP-press');
    cur=el; el.classList.remove('moP-press'); void el.offsetWidth; el.classList.add('moP-press');
  }
  function up(){
    if(!cur) return;
    var el=cur; cur=null; el.classList.remove('moP-press');
  }
  document.addEventListener('pointerdown',down,{passive:true,capture:true});
  document.addEventListener('pointerup',up,{passive:true,capture:true});
  document.addEventListener('pointercancel',up,{passive:true,capture:true});
  window.Mo.pressRelease=up;
})();
