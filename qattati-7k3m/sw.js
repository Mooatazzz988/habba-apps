const C='qattati-v26';
const ASSETS=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png','./hero-room.webp','./cat-wave.webp','./cat-sleep.webp','./a1.webp','./a2.webp','./a3.webp','./a4.webp','./a5.webp','./a6.webp','./c1.webp','./c2.webp','./c3.webp','./cat-avatar-512.webp','./catpeek.webp','./icon-heart.webp','./maple-leaf.webp','./poster-endgame.webp','./travel1.webp','./travel2.webp','./tulip-large.webp','./tulip-small.webp','./watercolor-splash-pink.webp','./watercolor-splash-blush.webp','./watercolor-splash-beige.webp','./fonts/cairo-1.ttf','./fonts/cairo-3.ttf','./fonts/cairo-4.ttf'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){
  return c.addAll(ASSETS.map(function(u){return new Request(u,{cache:'reload'});})).then(function(){
    return c.addAll(['../motion/motion.css','../motion/motion.js']).catch(function(){});
  });
}).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==C;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  if(e.request.mode==='navigate'){e.respondWith(caches.match('./index.html').then(function(r){return r||fetch(e.request);}));return;}
  e.respondWith(caches.match(e.request).then(function(r){return r||fetch(e.request).then(function(res){var cl=res.clone();caches.open(C).then(function(c){c.put(e.request,cl);});return res;}).catch(function(){return new Response('',{status:504,statusText:'offline'});});}));
});
