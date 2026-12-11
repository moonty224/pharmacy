var CACHE='pharmacy-v2-12';
var SHELL=['./','./index.html','./manifest.json','./icon.svg','./zxing.min.js','./cairo-arabic-wght-normal.woff2','./cairo-latin-wght-normal.woff2','./poster.jpg','./poster-top.jpg',
  'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){
    return Promise.all(SHELL.map(function(u){
      return c.add(new Request(u,{cache:'reload'})).catch(function(){});
    }));
  }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.map(function(k){ return k===CACHE?null:caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener('fetch',function(e){
  var req=e.request, u=req.url;
  if(req.method!=='GET') return;
  if(u.indexOf('supabase.co')>=0) return;        /* API and auth always go to the network */
  if(u.indexOf('chrome-extension')===0) return;
  e.respondWith(
    caches.match(req).then(function(hit){
      if(hit) return hit;
      return fetch(req).then(function(res){
        if(res&&res.status===200&&(res.type==='basic'||res.type==='cors')){
          var cp=res.clone();
          caches.open(CACHE).then(function(c){ c.put(req,cp); });
        }
        return res;
      }).catch(function(){
        if(req.mode==='navigate') return caches.match('./index.html');
        return caches.match(req);
      });
    })
  );
});
