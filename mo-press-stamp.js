/* ختم data-press على العناصر اللي بتتبني بالـJS · البيلدر · ٢٤ ديسمبر ٢٠٢٦
   لسه لازم مع mo-a11y-press v4: القياس على ٢٥ ديسمبر ورّى إن الـMutationObserver
   في v4 مش بيمسك إعادة رسم الشاشة كلها عند تبديل المسار (١٥ عنصر مكشوف بعد التبديل).
   الملف بيحطّ السمة على [onclick] (مش a/button) وبينادي Mo.a11yScan() بعد كل دفعة. */
(function(){
  'use strict';
  var SKIP={a:1,button:1,input:1,select:1,textarea:1,option:1,label:1,form:1};
  function stamp(){
    var els=document.querySelectorAll('[onclick]'), n=0;
    for(var i=0;i<els.length;i++){
      var e=els[i], t=e.tagName.toLowerCase();
      // PATCH ٤-ب: div.sheet (خلفية الحوار) متاخدش data-press — مساحة إغلاق مش زرار
      if(SKIP[t] || e.classList.contains('sheet')) continue;
      if(!e.hasAttribute('data-press')){ e.setAttribute('data-press',''); n++; }
    }
    if(window.Mo && window.Mo.a11yScan) window.Mo.a11yScan();
    return n;
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',stamp); else stamp();
  setTimeout(stamp,700); setTimeout(stamp,1900); setTimeout(stamp,3200);
  try{
    var t=null;
    new MutationObserver(function(){ if(t) return; t=setTimeout(function(){ t=null; stamp(); },200); })
      .observe(document.body,{childList:true,subtree:true});
  }catch(e){}
})();
