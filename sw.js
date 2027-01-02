var V='tokyo-4d41b905';
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return fetch('./?s='+V,{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return c.put('./',r)})}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf('tokyo-')===0&&x!==V}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var u=new URL(e.request.url);if(e.request.mode!=='navigate'||u.origin!==location.origin||u.pathname.indexOf('/stay')>=0)return;
e.respondWith(fetch(u.href.split('#')[0],{cache:'no-store'}).then(function(r){if(r.ok){var x=r.clone();caches.open(V).then(function(c){c.put('./',x)})}return r}).catch(function(){return caches.match('./')}))});
