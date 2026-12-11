const CACHE="shosho-academy-shell-v43";
const ASSETS=["/","/index.html","/academy.css","/academy.js","/curriculum.css","/curriculum.js","/academy-suite.css","/dashboard.css","/dashboard.js","/academy-home.js","/academy-home.css","/reference-dashboard.css","/night-library.css","/kingdom-world.css","/night-library-world.css","/library-theme.css","/antique-interior.css","/midnight-academy.css","/exam.html","/academy-suite.js","/manifest.webmanifest","/icons/shosho-icon.svg","/assets/shosho-girl.svg","/assets/shosho-princess.b64","/assets/hamoudi-robot.svg","/assets/castle.svg","/assets/sleeping-cat.svg","/assets/library-interior.svg","/assets/midnight-library.svg","/library-theme.css","/reference-library.css","/assets/library-reference.jpg","/assets/animated-library.svg","/shosho-rebuild.css"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=="GET"||url.origin!==self.location.origin||url.pathname.startsWith("/api/"))return;
 event.respondWith(fetch(req).then(response=>{if(response.ok&&url.pathname!==""){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(req,copy))}return response}).catch(()=>caches.match(req).then(cached=>cached||caches.match("/index.html"))));
});