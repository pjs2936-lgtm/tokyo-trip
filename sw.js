var V='tokyo-d66b7af2',F=['./'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(F)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf('tokyo-')===0&&x!==V}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
if(u.pathname.indexOf('/img/')>0&&u.pathname.indexOf('/stay/')<0){e.respondWith(caches.match(e.request).then(function(r){return r||fetch(e.request)}));return}
if(e.request.mode==='navigate'&&u.pathname.indexOf('/stay/')<0)e.respondWith(fetch(e.request).then(function(r){if(r.ok){var x=r.clone();caches.open(V).then(function(c){c.put('./',x)})}return r}).catch(function(){return caches.match('./')}))});
