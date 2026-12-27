/* وصول + ردّ لمس لـ`[data-press]` · ميوز · ٢٥ ديسمبر ٢٠٢٦ · v5
   الملف بيتدخّل في العناصر اللي عليها `data-press` بس، ويديها الأربعة مع بعض:
   `role="button"` (لو مش موجود) + `tabindex="0"` + `cursor:pointer` + Enter/Space بيعملوا click.

   v3: المواعيد الثابتة (+٦٠٠/+١٨٠٠) اتشالت واستبدلت بـMutationObserver — لأن العناصر
   في /qattati-7k3m/ بتترسم بعد التحميل عند تبديل المسار، فالمواعيد كانت بتخلص قبلها.

   v4: المراقب بقى **بيقرا addedNodes من الـMutationRecord** بدل ما يمسح المستند كله.
   المسح الكامل كان بيتنفّذ مع كل دفعة تغييرات = مسح صفحة كاملة ~١٦ مرة في الثانية
   على أي شاشة بترسم. دلوقتي: بنجمع العناصر المضافة في لستة، وبعد debounce ٦٠ms
   بنمرّ عليها مرة واحدة. `Mo.a11yScan` لسه مسح كامل، عشان أي كود بينادي عليها (زي ستامب)
   يشتغل زي ما هو. */
(function(){
  'use strict';
  window.Mo = window.Mo || {};
  var CSS='[data-press]{cursor:pointer}';
  var st=document.createElement('style'); st.textContent=CSS;
  (document.head||document.documentElement).appendChild(st);

  function fix(el){
    if(!el || el.nodeType!==1 || el.__moA11y) return;
    el.__moA11y=1;
    if(!el.hasAttribute('role')) el.setAttribute('role','button');
    if(!el.hasAttribute('tabindex')) el.setAttribute('tabindex','0');
    el.addEventListener('keydown',function(e){
      if(e.key==='Enter'||e.key===' '||e.key==='Spacebar'){ e.preventDefault(); el.click(); }
    });
  }
  function fixAll(list){
    for(var i=0;i<list.length;i++) fix(list[i]);
    list.length=0;
  }
  /* مسح كامل — بينادى من برّه (ستامب) وللمرة الأولى بس */
  function scan(){
    var a=document.querySelectorAll('[data-press]');
    for(var i=0;i<a.length;i++) fix(a[i]);
    return a.length;
  }

  var pending=[], timer=null, busy=false;
  function collect(records){
    for(var r=0;r<records.length;r++){
      /* v5: سمة data-press بتتحطّ بعد ما العنصر يتضاف (زي ستامب وقت التشغيل) —
         childList لوحدها مش بتشوف ده، فلازم نراقب السمة نفسها كمان. */
      if(records[r].type==='attributes'){
        if(records[r].target && records[r].target.nodeType===1) pending.push(records[r].target);
        continue;
      }
      var nodes=records[r].addedNodes;
      for(var n=0;n<nodes.length;n++){
        var el=nodes[n];
        if(el.nodeType!==1) continue;
        if(el.hasAttribute && el.hasAttribute('data-press')) pending.push(el);
        if(el.querySelectorAll){
          var inner=el.querySelectorAll('[data-press]');
          for(var k=0;k<inner.length;k++) pending.push(inner[k]);
        }
      }
    }
    if(!pending.length) return;
    if(timer) return;
    timer=setTimeout(flush,60);
  }
  function flush(){
    timer=null;
    if(busy) return;
    busy=true;
    try{ fixAll(pending); } finally { busy=false; }
  }

  function boot(){
    scan();                       /* مرة واحدة عند التحميل */
    window.Mo.a11yScan=scan;
    try{
      new MutationObserver(collect).observe(document.body,{
        childList:true,subtree:true,
        attributes:true,attributeFilter:['data-press']
      });
    }catch(e){}
    setTimeout(scan,1200);        /* شبكة أمان واحدة لو المراقب اتعطّل */
  }
  window.Mo.a11yScan=scan;
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
