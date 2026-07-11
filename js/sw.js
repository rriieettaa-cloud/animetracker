const CACHE_NAME =
"anime-tracker-v1";

const urls = [

"/",
"/index.html",
"/library.html",
"/calendar.html",
"/stats.html",
"/settings.html",

"/css/style.css",

"/js/storage.js",
"/js/library.js",
"/js/calendar.js",
"/js/stats.js",
"/js/settings.js"

];

self.addEventListener(
"install",
event=>{

event.waitUntil(

caches.open(
CACHE_NAME
)

.then(cache=>{

return cache.addAll(
urls
);

})

);

}
);

self.addEventListener(
"fetch",
event=>{

event.respondWith(

caches.match(
event.request
)

.then(response=>{

return (
response ||
fetch(
event.request
)
);

})

);

}
);