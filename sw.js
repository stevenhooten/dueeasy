/* DueEasy service worker. The site works offline once visited.
   HTML is network-first so legal wording and deadlines are never stale;
   static files are cache-first. Nothing about the visitor is stored or sent. */
var CACHE = "dueeasy-v50";
var CORE = ["/", "/index.html", "/app.js", "/count.js", "/manifest.webmanifest",
  "/favicon-192.png", "/favicon-512.png", "/favicon.ico", "/apple-touch-icon.png",
  "/appeal-letter-guide.html", "/hospital-financial-assistance.html",
  "/good-faith-estimate-dispute.html", "/medical-bill-in-collections.html",
  "/medical-bill-negotiation.html", "/medical-bill-payment-plan.html",
  "/how-to-read-an-eob.html", "/bill-vs-eob.html", "/surprise-bill-rights.html",
  "/how-to-fight-a-medical-bill.html", "/privacy.html"];
self.addEventListener("install", function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(CORE); }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener("activate", function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.map(function(k){ if(k!==CACHE) return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener("fetch", function(e){
  var req = e.request;
  if(req.method !== "GET") return;
  var url = new URL(req.url);
  if(url.origin !== location.origin) return;
  var isDoc = req.mode === "navigate" || (req.headers.get("accept") || "").indexOf("text/html") >= 0;
  if(isDoc){
    e.respondWith(
      fetch(req).then(function(res){
        var copy = res.clone();
        caches.open(CACHE).then(function(c){ c.put(req, copy); });
        return res;
      }).catch(function(){
        return caches.match(req).then(function(hit){ return hit || caches.match("/index.html"); });
      })
    );
  } else {
    e.respondWith(
      caches.match(req).then(function(hit){
        return hit || fetch(req).then(function(res){
          var copy = res.clone();
          caches.open(CACHE).then(function(c){ c.put(req, copy); });
          return res;
        });
      })
    );
  }
});
