/* ملاءمة الشاشات الضيقة · ميوز · ٢٤ ديسمبر ٢٠٢٦
   تلات حاجات تحت ٣٦٠px (قرار الوالد ٢٤ ديسمبر ٣:٢٦ م):
   ١) زرار الرجوع «كل التطبيقات» ← «التطبيقات» (كلمة واحدة، والأيقونة موجودة فالمعنى مش هيتوه)
   ٢) صف الشيبات ← شبكة ٣ أعمدة متساوية (٣ فوق و٢ تحت بعرض واحد) بدل الالتفاف العشوائي
   ٣) سطر الهيدر الفرعي ← ١٣px، سطر واحد، وقص بإشارة (ellipsis) */
(function(){
  'use strict';
  var LIMIT=380;
  var CSS='.page-h1{position:absolute !important;width:1px !important;height:1px !important;'
   +'margin:-1px !important;padding:0 !important;overflow:hidden !important;clip:rect(0 0 0 0) !important;'
   +'clip-path:inset(50%) !important;white-space:nowrap !important;border:0 !important}'
   +'@media (max-width:'+LIMIT+'px){'
   +'.tt>span{font-size:13px !important;line-height:1.3 !important;white-space:nowrap !important;'
   +'overflow:hidden !important;text-overflow:ellipsis !important;display:block !important;'
   +'max-width:calc(100vw - 168px) !important}'
   +'.filters{display:grid !important;box-sizing:border-box !important;max-width:100% !important;grid-template-columns:repeat(3,minmax(0,1fr)) !important;gap:8px !important;'
   +'overflow:visible !important}'
   +'.filters .chip{width:100% !important;min-width:0 !important;justify-content:center !important;'
   +'padding-inline:6px !important}'
   +'.back span{white-space:nowrap !important}'
   +'.tt>span{font-size:13px !important}'
   +'}';
  var st=document.createElement('style'); st.textContent=CSS;
  (document.head||document.documentElement).appendChild(st);
  var origBack=null, origSub=null;
  function label(){
    var b=document.querySelector('.back span');
    var t=document.querySelector('.tt>span');
    if(origBack===null && b) origBack=b.textContent;
    if(origSub===null && t) origSub=t.textContent;
    var narrow=window.innerWidth<=LIMIT;
    if(b){ var want=narrow?'التطبيقات':origBack; if(b.textContent!==want) b.textContent=want; }
    /* النص الأقصر تحت ٣٨٠: «أوفلاين» أهم معلومة، والقص بيخفيها (قرار الوالد ٢٤ ديسمبر ٣:٣١ م) */
    if(t){ var w2=narrow?'بتشتغل من غير نت':origSub; if(t.textContent!==w2) t.textContent=w2; }
  }
  function boot(){ label(); window.addEventListener('resize',label,{passive:true}); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
