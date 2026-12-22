(function(){
if(!('speechSynthesis'in window))return;
var B=null,U=null,rdy=0;
function av(){var v=speechSynthesis.getVoices()||[];for(var i=0;i<v.length;i++)if(/^ar(\b|-|_)/i.test(v[i].lang||''))return v[i];return null}
function vis(e){if(!e)return 0;var r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>1&&r.height>1&&s.visibility!='hidden'}
function txt(){var p=[],i,hs=document.querySelectorAll('h1'),h=null;for(i=0;i<hs.length;i++)if(vis(hs[i])){h=hs[i];break}if(h)p.push(h.textContent.replace(/\s+/g,' ').trim());var n=document.querySelectorAll('p,li,h2,h3');for(i=0;i<n.length;i++){var e=n[i];if(e.closest('header,nav,footer,.foot,.head,button,a')||!vis(e))continue;var t=e.textContent.replace(/\s+/g,' ').trim();if(t.length>1)p.push(t)}return p.join('. ')}
function st(){speechSynthesis.cancel();if(B){B.textContent='اسمع';B.setAttribute('aria-pressed','false')}U=null}
function sp(){var t=txt();if(!t)return;var u=new SpeechSynthesisUtterance(t),v=av();if(v)u.voice=v;u.lang='ar-EG';u.rate=.9;u.onend=u.onerror=st;U=u;speechSynthesis.speak(u);B.textContent='إيقاف';B.setAttribute('aria-pressed','true')}
function mk(){if(B)return;B=document.createElement('button');B.type='button';B.id='spk';B.textContent='اسمع';B.style.cssText='font:inherit;font-size:.86em;padding:.28em .7em;margin-inline-start:.5em;border:1px solid currentColor;border-radius:999px;background:0 0;color:inherit;cursor:pointer';B.onclick=function(){U?st():sp()};var i,hs=document.querySelectorAll('h1'),h=null;for(i=0;i<hs.length;i++)if(vis(hs[i])){h=hs[i];break}if(h){h.parentNode.insertBefore(B,h.nextSibling);return}var hd=document.querySelector('.head');if(hd){hd.appendChild(B);return}var q=document.querySelector('main p,.app p,p');if(q&&q.parentNode){q.parentNode.insertBefore(B,q);return}B=null}
function ini(){if(rdy)return;if(!av())return;rdy=1;mk()}
ini();try{speechSynthesis.onvoiceschanged=ini}catch(e){}setTimeout(ini,700);
addEventListener('pagehide',st);document.addEventListener('visibilitychange',function(){if(document.hidden)st()});
})();
