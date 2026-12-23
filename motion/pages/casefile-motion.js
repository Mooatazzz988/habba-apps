/* ================================================================
   ملف الحالة · حركة الداخل · ميوز · ٢٣ ديسمبر ٢٠٢٦
   على طبقة motion الموجودة (motion.css + motion.js) — مفيش طبقة جديدة.

   الصفحة فيها راوتر (go) بيعيد بناء #wrap كل مرة.
   فالتوسيم بيحصل بعد كل رندر، والحركة بتتعاد — مش مرة واحدة عند التحميل.
   بنلف حوالين go نفسها (نداء مباشر) — والمراقب شبكة أمان لو الاسم اتغيّر.
   ================================================================ */
(function(){
  'use strict';

  function tag(sel, type, delay, root){
    var els = (root||document).querySelectorAll(sel), n = 0;
    for(var i=0;i<els.length;i++){
      var el = els[i];
      if(el.hasAttribute('data-mo')) continue;
      el.setAttribute('data-mo', type);
      if(delay != null) el.setAttribute('data-mo-delay', String(Math.min(n*delay, 560)));
      n++;
    }
    return n;
  }

  function paint(){
    var wrap = document.getElementById('wrap');
    var n = 0;
    n += tag('.topbar', 'reader');
    n += tag('.tabs .tab', 'form', 40);
    if(!wrap) return n;
    /* كل راوتر بيرسم div.page جوّه #wrap — أبناؤه هم أقسام الشاشة */
    n += tag('#wrap .page > *', 'cards', 70, wrap);
    n += tag('#wrap .sec-title, #wrap h2, #wrap h3', 'reader', 0, wrap);
    n += tag('#wrap .card', 'cards', 70, wrap);
    n += tag('#wrap .row', 'rows', 50, wrap);
    n += tag('#wrap .result, #wrap .out', 'result', 60, wrap);
    if(window.Motion && window.Motion.refresh) window.Motion.refresh();
    document.documentElement.setAttribute('data-cf-tagged', String(n));
    return n;
  }

  function boot(){
    paint();
    var orig = window.go;
    if(typeof orig === 'function' && !orig.__moWrapped){
      var w = function(){
        var r = orig.apply(this, arguments);
        setTimeout(paint, 40);
        return r;
      };
      w.__moWrapped = true;
      window.go = w;
    }
    var view = document.getElementById('view') || document.getElementById('wrap');
    if(view && window.MutationObserver){
      var t = null;
      new MutationObserver(function(){
        clearTimeout(t);
        t = setTimeout(paint, 60);
      }).observe(view, {childList:true});
    }
    document.addEventListener('click', function(e){
      var t2 = e.target.closest && e.target.closest('.tab');
      if(t2) setTimeout(paint, 60);
    }, true);
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
