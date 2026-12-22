(function(){
if(!('speechSynthesis'in window))return;
var B=null,U=null,rdy=0;
function av(){var v=speechSynthesis.getVoices()||[],i;
 for(i=0;i<v.length;i++){var x=v[i];if(x&&x.localService===true&&/^ar(\b|-|_)/i.test(x.lang||''))return x}
 return null}
function safe(el){return !(el.closest&&el.closest('form,[data-private]'))}
function txt(){var ns=document.querySelectorAll('[data-speak]'),o=[],i,e,t;
 for(i=0;i<ns.length;i++){e=ns[i];if(!safe(e))continue;var c=e.cloneNode(true),bb=c.querySelector('#spk');if(bb)bb.parentNode.removeChild(bb);t=(c.textContent||'').replace(/\s+/g,' ').trim();
  if(t&&o.indexOf(t)<0)o.push(t)}
 return o.join('. ')}
function st(){speechSynthesis.cancel();if(B)B.textContent='اسمع';U=null}
function sp(){var t=txt();if(!t)return;var u=new SpeechSynthesisUtterance(t),v=av();if(!v)return;
 u.voice=v;u.lang='ar-EG';u.rate=.9;u.onend=u.onerror=st;U=u;speechSynthesis.speak(u);B.textContent='إيقاف'}
function vis(e){if(!e)return 0;var r=e.getBoundingClientRect();return r.width>1&&r.height>1}
function mk(){if(B)return;B=document.createElement('button');B.type='button';B.id='spk';B.textContent='اسمع';
 B.setAttribute('aria-label','اسمع نص الصفحة');
 B.style.cssText='font:inherit;font-size:.86em;padding:.28em .7em;margin-inline-start:.5em;border:1px solid currentColor;border-radius:999px;background:0 0;color:inherit;cursor:pointer';
 B.onclick=function(){U?st():sp()};
 var i,ns=document.querySelectorAll('[data-speak]'),a=null;
 for(i=0;i<ns.length;i++)if(vis(ns[i])&&/^H1$/i.test(ns[i].tagName)){a=ns[i];break}
 if(a){a.parentNode.insertBefore(B,a.nextSibling);return}
 for(i=0;i<ns.length;i++)if(vis(ns[i])&&/^B$/i.test(ns[i].tagName)){a=ns[i];break}
 if(a){a.appendChild(B);return}
 var q=document.querySelector('[data-speak]');if(q&&q.parentNode){q.parentNode.insertBefore(B,q);return}B=null}
function ini(){if(rdy)return;if(!av())return;if(!txt())return;rdy=1;mk()}
ini();try{speechSynthesis.onvoiceschanged=ini}catch(e){}setTimeout(ini,700);
addEventListener('pagehide',st);document.addEventListener('visibilitychange',function(){if(document.hidden)st()});
})();
