/* حركة سطور النتيجة · ميوز · ٢٤ ديسمبر ٢٠٢٦
   السبب: `Motion.result()` و`Motion.round()` بيحطّوا كلاسات `.mo-res-play` و`.mo-round-play`
   و`.mo-word-play`، ومفيش ولا قاعدة CSS واحدة للكلاسات دي في `motion.css` — فالكلاس بيتحطّ
   ومفيش حاجة بترد عليه. الملف ده بيوفّر الـCSS الناقص + يحوّل `data-mo-delay` (سمة) لتأخير حقيقي.
   مش بيلمس `motion.js` — بيشتغل معاه زي ما هو. */
(function(){
  'use strict';
  window.Mo = window.Mo || {};
  var CSS=''
  +'@keyframes moResPlay{from{opacity:0;translate:0 10px}to{opacity:1;translate:0 0}}'
  +'@keyframes moRoundPlay{from{opacity:0;translate:0 8px}to{opacity:1;translate:0 0}}'
  +'@keyframes moWordPlay{from{opacity:0;translate:0 6px}to{opacity:1;translate:0 0}}'
  +'.mo-res-play{animation:moResPlay 260ms cubic-bezier(.22,1.2,.36,1) both}'
  +'.mo-round-play{animation:moRoundPlay 200ms cubic-bezier(.22,1.2,.36,1) both}'
  +'.mo-word-play{animation:moWordPlay 180ms cubic-bezier(.22,1.2,.36,1) both}';
  var st=document.createElement('style'); st.textContent=CSS;
  (document.head||document.documentElement).appendChild(st);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){ window.Mo.resultDelay=function(){}; return; }
  function apply(el){
    if(!el || !el.getAttribute) return;
    var d=el.getAttribute('data-mo-delay');
    if(d===null) return;
    el.style.animationDelay=(parseInt(d,10)||0)+'ms';
  }
  function scan(){
    var a=document.querySelectorAll('[data-mo-delay]');
    for(var i=0;i<a.length;i++) apply(a[i]);
  }
  function boot(){
    scan();
    if(window.MutationObserver) new MutationObserver(function(muts){
      for(var i=0;i<muts.length;i++){
        var m=muts[i];
        if(m.type==='attributes' && m.attributeName==='data-mo-delay') apply(m.target);
        else if(m.type==='childList'){
          for(var j=0;j<m.addedNodes.length;j++){
            var n=m.addedNodes[j];
            if(n.nodeType===1){ apply(n); var k=n.querySelectorAll?n.querySelectorAll('[data-mo-delay]'):[]; for(var q=0;q<k.length;q++) apply(k[q]); }
          }
        }
      }
    }).observe(document.body,{attributes:true,attributeFilter:['data-mo-delay'],childList:true,subtree:true});
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
  window.Mo.resultDelay=scan;
})();
