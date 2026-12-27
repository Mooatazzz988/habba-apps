/* فاصل الأرقام · ميوز · ٢٤ ديسمبر ٢٠٢٦
   المشكلة: `·` (U+00B7) بيرسم نقطة على نفس قاعدة وحجم الرقم العربي «٠»،
   فـ«· ٥ هدف · ١ متقن» بيتقري «٠ هدف · ١٠ متقن».
   الحل: `،` (U+060C فاصلة عربية) — مش رقم في أي حالة، وبتقرا طبيعي: «٧ سنة و٩ شهر، ٥ هدف، ١ متقن».
   وبتصلح كمان الفاصل بين رقمين («٣·٤·٥» ← «٣، ٤، ٥»).
   بيشتغل على عُقد النص نفسها (مش على HTML) فمش بيلمس أي وسم أو سكربت. */
(function(){
  'use strict';
  window.Mo = window.Mo || {};
  var FROM='\u00b7', TO='\u060c ';   /* · ← ، فاصلة عربية: مش رقم في أي حال */
  var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,CODE:1,PRE:1};
  function walk(root){
    if(!root || SKIP[root.nodeName]) return 0;
    var n=0;
    var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null,false), t;
    while((t=w.nextNode())){
      if(t.parentNode && SKIP[t.parentNode.nodeName]) continue;
      if(t.nodeValue && t.nodeValue.indexOf(FROM)>=0){
        t.nodeValue=t.nodeValue.split(FROM).join(TO); n++;
      }
    }
    return n;
  }
  /* المحتوى اللي بيتولّد بعد التحميل بيتغطى بمراقب:
     - childList + characterData على body، من غير subtree على head
     - debounce ٦٠ms: نداء واحد لكل دفعة تغييرات مش نداء لكل عقدة
     - علم `busy` بيمنع الحلقة: تعديلاتنا نفسها مش بتعيد تشغيل المراقب
     - العقدة اللي مفيهاش `·` بتتقفز من الأول */
  var busy=false, timer=null;
  function flush(){ timer=null; if(busy) return; busy=true; walk(document.body); busy=false; }
  function schedule(){ if(timer) return; timer=setTimeout(flush,60); }
  function boot(){
    walk(document.body);
    if(!window.MutationObserver) return;
    new MutationObserver(function(muts){
      if(busy) return;
      for(var i=0;i<muts.length;i++){
        var m=muts[i];
        if(m.type==='characterData'){
          var t=m.target;
          if(t && t.nodeValue && t.nodeValue.indexOf(FROM)>=0){ schedule(); return; }
        } else {
          for(var j=0;j<m.addedNodes.length;j++){
            var n=m.addedNodes[j];
            if(n.nodeType===1 || (n.nodeType===3 && n.nodeValue && n.nodeValue.indexOf(FROM)>=0)){ schedule(); return; }
          }
        }
      }
    }).observe(document.body,{childList:true,characterData:true,subtree:true});
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
  window.Mo.sep=function(){ return walk(document.body); };
})();
