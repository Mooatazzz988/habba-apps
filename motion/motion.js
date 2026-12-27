/* ================================================================
   بداية ونهاية · محرّك الحركة
   كل عنصر عليه [data-mo] بيدخل لوحده لما يبان على الشاشة.
   كل [data-mo-bar] بيتحرك لقمته لوحده.
   مش محتاج تلمس أي قسم — ضيف السمة وخلاص.
   ================================================================ */
(function(){
  'use strict';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- ١) دخول متتابع ---- */
  function stagger(root){
    var items = Array.isArray(root)
      ? root
      : (root||document).querySelectorAll('[data-mo]:not(.mo-in)');
    items = Array.prototype.slice.call(items);
    /* كل نوع له إيقاعه، والتأخير الكلي مسقوف على 560ms */
    var STEP = {cards:70, rows:50, steps:90, game:80, reader:30, form:40, result:60};
    var seen = {};
    items.forEach(function(el){
      var p = el.getAttribute('data-mo') || 'cards';
      var n = (seen[p] = (seen[p]||0) + 1) - 1;
      var d = el.hasAttribute('data-mo-delay')
        ? parseInt(el.getAttribute('data-mo-delay'),10)
        : Math.min(n * (STEP[p]||70), 560);
      el.style.animationDelay = d + 'ms';
      if(reduce){ el.classList.add('mo-in'); }
      else { void el.offsetWidth; el.classList.add('mo-in'); }
      /* شريط التقدّم جوه العنصر بيتحرك بعد ما العنصر يستقر */
      var bar = el.querySelector('[data-mo-bar]');
      if(bar) setTimeout(function(){ fill(bar); }, 240 + d);
    });
  }

  /* ---- ٢) تعبئة الشريط ---- */
  function fill(bar){
    var v = bar.getAttribute('data-mo-bar');
    if(v === '' || v === null) return;
    var f = bar.querySelector('.mo-fill'), p = bar.querySelector('.mo-pct');
    var n = Math.max(0, Math.min(100, parseFloat(v) || 0));
    if(f) f.style.width = n + '%';
    if(p) p.textContent = Math.round(n) + '٪';
  }

  /* ---- ٣) نبان أول ما العنصر يبان (مش كله مرة واحدة) ---- */
  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ stagger(e.target); io.unobserve(e.target); } });
  }, {rootMargin:'0px 0px -8% 0px'}) : null;

  function inView(el){
    var r = el.getBoundingClientRect();
    return r.bottom > 0 && r.top < (window.innerHeight || 0) + 80;
  }
  function scan(){
    var all = Array.prototype.slice.call(document.querySelectorAll('[data-mo]:not(.mo-in)'));
    if(reduce || !io){ stagger(document); return; }
    var now = all.filter(inView);
    var later = all.filter(function(el){ return !inView(el); });
    if(now.length) stagger(now);          /* اللي قدامه دلوقتي — يظهر فورًا */
    later.forEach(function(el){ io.observe(el); });  /* والباقي لما ينزل */
  }

  /* ---- ٤) تحويل أي شريط تقدّم مكتوب بالإيد لصيغتنا ---- */
  function upgrade(){
    document.querySelectorAll('[data-progress]').forEach(function(el){
      if(el.querySelector('.mo-track')) return;
      var v = parseFloat(el.getAttribute('data-progress')) || 0;
      el.innerHTML = '<span class="mo-track"><i class="mo-fill"></i></span>'+
                     '<span class="mo-pct"></span>';
      el.setAttribute('data-mo-bar', String(v));
      fill(el);
    });
  }

  /* ---- ٥) تشغيل ---- */
  /* شبكة أمان: طبقة حركة عمرها ما تخبّي محتوى.
     لو أي سبب خلّى الظهور ما حصلش، المحتوى بيظهر بعد ١٢٠٠ms مهما كان. */
  function failsafe(){
    /* المرحلة ١: اللي المفروض ظاهر دلوقتي ومظهرش لأي سبب — يظهر بحركته.
       (من غير أي ستايل inline، عشان الحركة تشتغل فعلًا.) */
    setTimeout(function(){
      document.querySelectorAll('[data-mo]:not(.mo-in)').forEach(function(el){
        if(!inView(el)) return;
        el.classList.add('mo-in');
        var b = el.querySelector('[data-mo-bar]');
        if(b) setTimeout(function(){ fill(b); }, 240);
      });
    }, 900);
    /* المرحلة ٢ (آخر خط دفاع، ٦ ثواني): أي عنصر لسه مخفي بيظهر بالعافية.
       ده ما بيحصلش في الحالة الطبيعية — العنصر اللي تحت الشاشة بيستنى دوره. */
    setTimeout(function(){
      document.querySelectorAll('[data-mo]:not(.mo-in)').forEach(function(el){
        var b = el.querySelector('[data-mo-bar]');
        el.style.animationDelay='0ms';
        el.classList.add('mo-in');
        el.style.opacity='1';
        el.style.transform='none';
        if(b) fill(b);
      });
    }, 6000);
  }

  function boot(){
    /* العلامة اللي بتفعّل الإخفاء في الـCSS. محرّك مش محمّل = مفيش علامة = مفيش إخفاء. */
    document.documentElement.classList.add('mo-js');
    upgrade(); loader(); scan(); failsafe();
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  /* ---- ٦) أي محتوى جديد يتضاف بعدين بياخد الحركة لوحده ---- */
  if('MutationObserver' in window){
    var t = null;
    new MutationObserver(function(){
      clearTimeout(t);
      t = setTimeout(function(){ upgrade(); scan(); }, 60);
    }).observe(document.body, {childList:true, subtree:true});
  }


  /* ---- ٧) شاشة تحميل اختيارية: <body data-mo-loader> ----
     شبكة أمان صارمة: الشاشة بتتشال على load أو بعد ٢٥٠٠ms أيهما أسبق.
     شاشة تحميل تقف على الشاشة = صفحة فاضية. ده مش هيحصل. */
  function loader(){
    if(!document.body.hasAttribute('data-mo-loader')) return;
    if(reduce) return;
    /* مرة واحدة في الجلسة: أول فتح بس. التنقل بعد كده مبيستناش. */
    try{ if(sessionStorage.getItem('mo-loaded')) return; sessionStorage.setItem('mo-loaded','1'); }catch(e){}
    var el = document.createElement('div');
    el.id = 'mo-loader';
    var nm = document.body.getAttribute('data-mo-loader') || '';
    el.innerHTML =
      '<svg viewBox="0 0 120 120" aria-hidden="true" style="width:104px;height:104px;overflow:visible">'+
        '<circle cx="60" cy="60" r="46" fill="none" stroke="#8A4B2A" stroke-width="5" stroke-linecap="round"'+
        ' stroke-dasharray="289" stroke-dashoffset="289" style="animation:mo-draw 1.1s cubic-bezier(.22,.9,.28,1) forwards"/>'+
        '<circle cx="60" cy="60" r="30" fill="none" stroke="#C2703C" stroke-width="5" stroke-linecap="round"'+
        ' stroke-dasharray="188" stroke-dashoffset="188" style="animation:mo-draw 1.1s cubic-bezier(.22,.9,.28,1) .18s forwards"/>'+
      '</svg>'+
      (nm ? '<div style="margin-top:16px;font-size:24px;font-weight:700;color:#3B2A22;letter-spacing:.5px">'+nm+'</div>' : '')+
      '<div style="width:160px;height:4px;border-radius:99px;background:#E9DCCB;overflow:hidden;margin-top:20px">'+
        '<i style="display:block;height:100%;width:0;border-radius:99px;'+
        'background:linear-gradient(90deg,#8A4B2A,#C2703C,#D9A24A);animation:mo-fill 1.6s cubic-bezier(.22,.9,.28,1) .2s forwards"></i>'+
      '</div>';
    el.setAttribute('style',
      'position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;'+
      'justify-content:center;background:#F6EFE6;transition:opacity .5s ease,transform .5s ease');
    document.body.appendChild(el);
    var killed = false;
    function kill(){
      if(killed) return; killed = true;
      el.style.opacity='0'; el.style.transform='translateY(-4%)';
      setTimeout(function(){ if(el.parentNode) el.parentNode.removeChild(el); }, 520);
    }
    /* أقل مدة ٩٠٠ms عشان تتحس، وبعدها تمشي على طول — والحبل الأخير ٢٥٠٠ms */
    var t0 = Date.now(), MIN = 900;
    function leave(){ var wait = Math.max(0, MIN - (Date.now() - t0)); setTimeout(kill, wait); }
    if(document.readyState === 'complete') leave();
    else window.addEventListener('load', leave);
    setTimeout(kill, 2500);
  }

  /* ---- ٨) نداء مباشر من اللعبة: جولة ونتيجة ----
     اللعبة بتنادي Motion.round() في بداية كل جولة و Motion.result() عند النتيجة.
     النداء المباشر بيشتغل بالتصميم؛ MutationObserver بيشتغل بالصدفة. */
  function replay(els){
    Array.prototype.slice.call(els).forEach(function(el){
      if(!el) return;
      el.classList.remove('mo-round-play','mo-word-play','mo-res-play');
      if(reduce) return;
      void el.offsetWidth;
      /* السمة لوحدها مش كفاية: CSS مابيقراش attr() في animation-delay.
         التأخير بيتحسب في مكان واحد (result() بتحطه في data-mo-delay)، وهنا بيتحول لستايل. */
      var _d = parseInt(el.getAttribute('data-mo-delay') || '0', 10);
      el.style.animationDelay = (isNaN(_d) ? 0 : _d) + 'ms';
      var cls = el.id === 'word' ? 'mo-word-play' : (el.getAttribute('data-mo')==='result' || el.closest('#result,.result') ? 'mo-res-play' : 'mo-round-play');
      el.classList.add(cls);
    });
  }
  function round(scope){
    var s = scope || document;
    replay(s.querySelectorAll('[data-mo-round], #item, #word'));
  }
  function result(scope){
    var s = scope || document;
    var r = s.querySelector('#result, .result');
    if(!r) return;
    r.setAttribute('data-mo','result');
    Array.prototype.slice.call(r.children).forEach(function(k,i){
      if(!k.hasAttribute('data-mo')) k.setAttribute('data-mo','result');
      k.setAttribute('data-mo-delay', String(i*60));
    });
    replay(r.children);
  }
  window.Motion = { refresh: boot, fill: fill, round: round, result: result };

})();
