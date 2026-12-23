/* ================================================================
   لعبة الترتيب · حركة الداخل · ميوز · ٢٣ ديسمبر ٢٠٢٦
   مش بتلمس كود اللعبة ولا بتفترض أسماء دوالها: بتراقب الـDOM.
   - #item / #word بيتغيّروا كل جولة  -> حركة جولة (بطاقة ثم كلمة)
   - #fb بياخد نص                      -> نبضة صغيرة
   - #result بياخد كلاس .on            -> النتيجة سطر ورا سطر
   أي حاجة مش موجودة، الملف بيسكت.
   ================================================================ */
(function(){
  'use strict';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function(id){ return document.getElementById(id); };
  if(reduce) return;

  function play(el, cls, ms){
    if(!el) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    clearTimeout(el['__t'+cls]);
    el['__t'+cls] = setTimeout(function(){ el.classList.remove(cls); }, ms);
  }

  var roundTimer = null;
  function roundMotion(){
    clearTimeout(roundTimer);
    roundTimer = setTimeout(function(){
      play($('item'), 'mo-round-play', 520);
      play($('word'), 'mo-word-play', 520);
    }, 30);
  }

  function resultMotion(){
    var res = $('result');
    if(!res) return;
    var kids = res.children, n = 0;
    for(var i=0;i<kids.length;i++){
      var k = kids[i];
      if(!k || k.offsetParent === null) continue;
      k.style.animationDelay = (n * 60) + 'ms';
      play(k, 'mo-res-play', 520 + n*60);
      n++;
    }
  }

  function watch(el, fn, opts){
    if(!el || !window.MutationObserver) return;
    new MutationObserver(fn).observe(el, opts);
  }

  function boot(){
    var item = $('item'), word = $('word'), fb = $('fb'), res = $('result');
    /* البطاقة والكلمة ملك حركة الجولة، مش ملك طبقة الصفحة:
       لو سايبين data-mo عليهم، الطبقة بتخليهم opacity:0 لحد ما mo-in يجي،
       وmo-in مش جاي — فبيفضلوا مخفيين بعد ما أنيميشن الجولة يخلص. */
    if(item) item.removeAttribute('data-mo');
    if(word) word.removeAttribute('data-mo');
    /* ممنوع نراقب الكلاس: إحنا بنغيّره بأنفسنا فالحلقة تلف بلا نهاية والعنصر يفضل opacity:0 */
    watch(item, roundMotion, {childList:true, subtree:true, characterData:true, attributes:true, attributeFilter:['src']});
    watch(word, roundMotion, {childList:true, characterData:true});
    watch(fb, function(){ if(fb.textContent.trim()) play(fb,'mo-fb-play',320); }, {childList:true, characterData:true});
    if(res) watch(res, function(){ if(res.classList.contains('on')) setTimeout(resultMotion, 60); }, {attributes:true, attributeFilter:['class']});
    setTimeout(roundMotion, 140);
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
