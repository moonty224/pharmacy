var CACHE='pharmacy-v2-10';
var SHELL=['./','./index.html','./manifest.json','./icon.svg','./zxing.min.js','./cairo-arabic-wght-normal.woff2','./cairo-latin-wght-normal.woff2','./poster.jpg','./poster-top.jpg',
  'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(SHELL);}).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.map(function(k){return k===CACHE?null:caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
  var u=e.request.url;
  if(u.indexOf('supabase.co')>=0) return; // never cache API/auth calls
  e.respondWith(caches.match(e.request).then(function(r){
    return r || fetch(e.request).then(function(res){
      var cp=res.clone();
      caches.open(CACHE).then(function(c){c.put(e.request,cp);});
      return res;
    }).catch(function(){return caches.match('./index.html');});
  }));
});
