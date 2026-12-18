/* حماية النموذج: التطبيقات دي بتخزّن بيانات على الجهاز، مش على سيرفر.
   السطر ده بيظهر فوق كل شاشة إدخال، وفيه زرار يمسح كل حاجة. مفيش أي ادعاء بتشفير. */
(function () {
  function bar() {
    if (document.getElementById('demoBar')) return;
    var d = document.createElement('div');
    d.id = 'demoBar';
    d.innerHTML = '<p><b>نموذج تجريبي.</b> استخدم بيانات خيالية — اللي بتكتبه بيتخزن على الجهاز ده بس، ومش محمي.</p>' +
                  '<button type="button" id="demoWipe">امسح كل البيانات</button>';
    document.body.insertBefore(d, document.body.firstChild);
    d.querySelector('#demoWipe').onclick = function () {
      if (!confirm('هيتشال كل اللي اتكتب على الجهاز ده في التطبيقات دي. تكمل؟')) return;
      try { localStorage.clear(); sessionStorage.clear(); } catch (e) {}
      var names = [];
      try {
        if (indexedDB.databases) {
          indexedDB.databases().then(function (ds) {
            ds.forEach(function (x) { if (x.name) names.push(x.name); });
            del(names);
          }).catch(function () { location.reload(); });
        } else { location.reload(); }
      } catch (e) { location.reload(); }
    };
    function del(list) {
      var left = list.length;
      if (!left) { location.reload(); return; }
      list.forEach(function (n) {
        var q = indexedDB.deleteDatabase(n);
        q.onsuccess = q.onerror = q.onblocked = function () { if (--left <= 0) location.reload(); };
      });
    }
  }
  /* طفل تجريبي جاهز: بيتعمل مرة واحدة في /child/ عن طريق شاشة التطبيق نفسه،
     عشان يبقى بنفس شكل البيانات اللي التطبيقات التانية بتقراه. */
  function seed() {
    if (location.pathname.indexOf('/child/') < 0) return;
    try { if (localStorage.getItem('demoChildSeeded')) return; } catch (e) { return; }
    var tries = 0;
    var t = setInterval(function () {
      tries++;
      if (tries > 40) { clearInterval(t); return; }
      var list = document.getElementById('list');
      var add = document.getElementById('btnNew') || document.getElementById('btnNewTop');
      if (!list || !add) return;
      if (list.innerText.indexOf('مفيش أطفال') < 0) { clearInterval(t); return; }
      clearInterval(t);
      /* السيد بيكتب البيانات مباشرة، مش بيدوس «احفظ»:
         دوس «احفظ» بيمر على مسار الحفظ اللي بيفتح شيت «اتحفظ» — فالمستخدم
         بيشوف «اتحفظ» وهو لسه ما حفظش حاجة. */
      if (typeof window.__seedChild === 'function') {
        try { localStorage.setItem('demoChildSeeded', '1'); } catch (e) {}
        window.__seedChild({ id: 'k-demo', name: 'طفل تجريبي', years: '4', months: '',
          who: 'الأم', createdAt: Date.now(), updatedAt: Date.now() });
        return;
      }
      add.click();
      setTimeout(function () {
        var f = document.getElementById('fName');
        if (!f) return;
        f.value = 'طفل تجريبي';
        f.dispatchEvent(new Event('input', { bubbles: true }));
        var y = document.getElementById('fYears');
        if (y) { y.value = '4'; y.dispatchEvent(new Event('input', { bubbles: true })); }
        setTimeout(function () {
          var bs = document.querySelectorAll('button');
          for (var i = 0; i < bs.length; i++) {
            if (bs[i].textContent.trim() === 'احفظ') { bs[i].click(); break; }
          }
          try { localStorage.setItem('demoChildSeeded', '1'); } catch (e) {}
        }, 300);
      }, 350);
    }, 250);
  }
  function go() { bar(); seed(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
