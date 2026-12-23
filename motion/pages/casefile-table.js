/* نقل «المدة» من عمودها لخلية التاريخ — نفس قيمة الصف، مش نص مكتوب بالإيد.
   أي صف قيمته مختلفة هياخد قيمته هو، مش ٤٥ د. */
(function(){
  function run(){
    var t = document.querySelector('#wrap table');
    if(!t) return;
    var rows = t.querySelectorAll('tbody tr');
    for(var i=0;i<rows.length;i++){
      var r = rows[i];
      var dur = r.children[2], date = r.children[0];
      if(!dur || !date || date.querySelector('.durdot')) continue;
      var txt = dur.textContent.trim();
      if(!txt) continue;
      var s = document.createElement('span');
      s.className = 'durdot';
      s.textContent = '· ' + txt;
      date.appendChild(s);
    }
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
  document.addEventListener('click', function(e){
    if(e.target.closest && e.target.closest('.tab')) setTimeout(run, 120);
  }, true);
})();
