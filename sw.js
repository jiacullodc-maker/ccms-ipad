/* CCMS iPad app service worker, build 202612110225. Keeps the app on the iPad so it opens with no internet.
   With internet it fetches the newest version first (waits at most 4 seconds), otherwise it uses the saved copy. */
var C='ccms-202612110225',FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(FILES)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==C&&k.indexOf('ccms-')===0}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  var page=r.mode==='navigate'||/\/(index\.html)?$/.test(new URL(r.url).pathname);
  if(page){e.respondWith(new Promise(function(ok){var done=false,fall=function(){if(done)return;done=true;
      caches.match('index.html').then(function(m){ok(m||caches.match('./'))})};
    var t=setTimeout(fall,4000);
    fetch(r,{cache:'no-store'}).then(function(res){clearTimeout(t);if(res&&res.ok){var cp=res.clone();caches.open(C).then(function(c){c.put('index.html',cp)});if(!done){done=true;ok(res)}}else fall()}).catch(function(){clearTimeout(t);fall()})}));return}
  e.respondWith(caches.match(r).then(function(m){return m||fetch(r)}))});
