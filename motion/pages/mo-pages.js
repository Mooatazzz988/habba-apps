/* ================================================================
   بداية ونهاية · توسيم الصفحات الأربع على الطبقة الموجودة
   ميوز · ٢٣ ديسمبر ٢٠٢٦
   مش طبقة جديدة: بيحط data-mo بالأنواع السبعة اللي motion.css عرّفها،
   وبينادي window.Motion.refresh() فالمحرك نفسه هو اللي بيحرّك.
   ================================================================ */
(function(){
  'use strict';
  var P = location.pathname;

  function tag(sel, type, delay){
    var els = document.querySelectorAll(sel), n = 0;
    for(var i=0;i<els.length;i++){
      var el = els[i];
      if(el.hasAttribute('data-mo')) continue;
      el.setAttribute('data-mo', type || 'cards');
      if(delay != null) el.setAttribute('data-mo-delay', String(Math.min(n * delay, 560)));
      n++;
    }
    return n;
  }

  function run(){
    var n = 0;

    /* ---- الصفحات اللي على قشرة .app (life + articles/classic) ---- */
    if(document.querySelector('.app')){
      /* الهيدر بيدخل بالعتامة بس — عنوان بيتزحلق لفوق شكله خطأ */
      n += tag('.head', 'reader');
      /* الكروت: صعود + ميل خفيف، واحد ورا التاني */
      n += tag('.card', 'cards', 70);
      /* فهرس المقالات: صفوف بتدخل من جهة البداية */
      n += tag('.idxitem', 'rows', 50);
      n += tag('.idxgrid > *', 'rows', 50);
      /* أدوات/أزرار الشيل */
      n += tag('.tool', 'form', 40);
    }

    /* ---- /games/ : فهرس الـ١٤ لعبة ---- */
    if(/\/games\/?$/.test(P)){
      n += tag('.page-h1', 'reader');
      n += tag('.sec-h', 'reader');
      /* كروت الألعاب: مقياس + ميل — نوع game مش cards */
      n += tag('.sec .card, .grid .card', 'game', 80);
      n += tag('.row', 'rows', 50);
      n += tag('.chip', 'form', 40);
    }

    /* ---- /games/sort/ : شاشة اللعب + شاشة النتيجة ---- */
    if(/\/games\/sort\/?/.test(P)){
      n += tag('.shell-top', 'reader');
      /* البطاقة بتتغيّر كل جولة — games-sort-motion.js مسؤول عنها، مش الطبقة */
      /* السلال: خطوات بتصعد */
      n += tag('.baskets .basket', 'steps', 90);
      n += tag('.mascot', 'cards');
      /* النتيجة: مخفية لحد ما الجولة تخلص — تتوسّم وتتحرّك وقت ظهورها */
      var res = document.querySelector('.result');
      if(res){
        res.setAttribute('data-mo', 'result');
        var kids = res.children;
        for(var i=0;i<kids.length;i++){
          if(!kids[i].hasAttribute('data-mo')){
            kids[i].setAttribute('data-mo','result');
            kids[i].setAttribute('data-mo-delay', String(i*60));
          }
        }
        /* أول ما النتيجة تبان، المحرك يعيد المسح فتدخل */
        var mo = new MutationObserver(function(){
          if(res.offsetParent !== null && window.Motion){
            window.Motion.refresh();
            mo.disconnect();
          }
        });
        mo.observe(res, {attributes:true, attributeFilter:['class','style','hidden']});
      }
    }

    if(window.Motion && window.Motion.refresh) window.Motion.refresh();
    document.documentElement.setAttribute('data-mo-tagged', String(n));
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
