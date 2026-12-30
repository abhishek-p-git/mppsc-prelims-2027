// Offline support: network first, cached copy when offline. Bump V to clear old caches.
var V="mppsc-v2";
var CORE=["./","index.html","daily.html","mistakes.html","notes.html","revision.html","facts.html","ca-oneliners.html","gk-oneliners.html","weekly.html","mp-gk.html","full-mocks.html","sprint.html","practice.html","truefalse.html","schemes.html","lastweek.html","atlas.html","csat-drills.html","assets/bank.js","assets/style.css","assets/app.js","assets/quiz.js","assets/topics.js"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return Promise.all(CORE.map(function(u){return c.add(u).catch(function(){})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp)})}return res}).catch(function(){return caches.match(r,{ignoreSearch:true}).then(function(m){return m||caches.match("index.html")})}))});
