const CACHE_NAME = "helpdesk";
const ARQUIVOS_PARA_CACHE = [
  "./",
  "./index.html",
  "./chamados.html",
  "./style.css",
  "./storage.js",
  "./app.js",
  "./chamados.js",
  "./manifest.json"
];

// Instala o Service Worker e salva os arquivos no cache
self.addEventListener("install", (evento) => {
  evento.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ARQUIVOS_PARA_CACHE);
    })
  );
});

// Responde com o cache quando estiver sem internet
self.addEventListener("fetch", (evento) => {
  evento.respondWith(
    caches.match(evento.request).then((resposta) => {
      return resposta || fetch(evento.request);
    })
  );
});