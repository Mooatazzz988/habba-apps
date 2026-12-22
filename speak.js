(function(){
if(!('speechSynthesis'in window))return;
var B=null,U=null,rdy=0,SKIP=/^(HEADER|NAV|FOOTER|BUTTON|A|FORM|SELECT|INPUT|TEXTAREA|SCRIPT|STYLE|SVG|LABEL|NOSCRIPT)$/;
function av(){var v=speechSynthesis.getVoices()||[];for(var i=0;i<v.length;i++)if(/^ar(\b|-|_)/i.test(v[i].lang||''))return v[i];return null}
function vis(e){if(!e)return 0;var r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>1&&r.height>1&&s.visibility!='hidden'&&s.display!='none'&&+s.opacity>.05}
function clean(t){return (t||'').replace(/\s+/g,' ').trim()}
function walk(el,out){
 var s=getComputedStyle(el);
 if(s.display=='none'||s.visibility=='hidden'||+s.opacity==0)return;
 if(SKIP.test(el.tagName))return;
 if(el.classList&&(el.classList.contains('foot')||el.classList.contains('head')||el.classList.contains('offline')))return;
 var own='',i,c=el.childNodes;
 for(i=0;i<c.length;i++)if(c[i].nodeType==3)own+=' '+c[i].textContent;
 own=clean(own);
 if(own.length>1)out.push(own);
 for(i=0;i<el.children.length;i++)walk(el.children[i],out);
}
function txt(){
 var out=[],hs=document.querySelectorAll('h1'),h=null,i;
 for(i=0;i<hs.length;i++)if(vis(hs[i])){h=hs[i];break}
 if(h)out.push(clean(h.textContent));
 var root=document.querySelector('main')||document.querySelector('.wrap')||document.body;
 walk(root,out);
 var seen={},res=[];
 for(i=0;i<out.length;i++){var t=out[i];if(t===(res[res.length-1]||''))continue;if(seen[t])continue;seen[t]=1;res.push(t)}
 return res.join('. ');
}
function st(){speechSynthesis.cancel();if(B)B.textContent='اسمع';U=null}
function sp(){var t=txt();if(!t)return;var u=new SpeechSynthesisUtterance(t),v=av();if(v)u.voice=v;u.lang='ar-EG';u.rate=.9;u.onend=u.onerror=st;U=u;speechSynthesis.speak(u);B.textContent='إيقاف'}
function mk(){if(B)return;B=document.createElement('button');B.type='button';B.id='spk';B.textContent='اسمع';
 B.setAttribute('aria-label','اسمع نص الصفحة');
 B.style.cssText='font:inherit;font-size:.86em;padding:.28em .7em;margin-inline-start:.5em;border:1px solid currentColor;border-radius:999px;background:0 0;color:inherit;cursor:pointer';
 B.onclick=function(){U?st():sp()};
 var i,hs=document.querySelectorAll('h1'),h=null;for(i=0;i<hs.length;i++)if(vis(hs[i])){h=hs[i];break}
 if(h){h.parentNode.insertBefore(B,h.nextSibling);return}
 var hd=document.querySelector('.head');if(hd){hd.appendChild(B);return}
 var q=document.querySelector('main p,.wrap p,p');if(q&&q.parentNode){q.parentNode.insertBefore(B,q);return}B=null}
function ini(){if(rdy)return;if(!av())return;rdy=1;mk()}
ini();try{speechSynthesis.onvoiceschanged=ini}catch(e){}setTimeout(ini,700);
addEventListener('pagehide',st);document.addEventListener('visibilitychange',function(){if(document.hidden)st()});
})();
