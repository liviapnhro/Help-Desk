/*
* sw.js - Service Worker para funcionamento offline
* Help Desk Escolar
*/

const CACHE_NAME = "help-desk-v3";
const ASSETS = [
    "./",
    "./index.html",
    "./chamados.html",
    "./login.html",
    "./style.css",
    "./app.js",
    "./auth.js",
    "./chamados.js",
    "./storage.js",
    "./manifest.json"
];

// Instalação do Service Worker e cache dos ficheiros
self.addEventListener("install", (evento) => {
    evento.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(ASSETS);
        })
    );
    self.skipWaiting();
});

// Ativação e limpeza de caches antigos
self.addEventListener("activate", (evento) => {
    evento.waitUntil(
        caches.keys().then((keys) => {
            return Promise.all(
                keys.map((key) => {
                    if (key !== CACHE_NAME) {
                        return caches.delete(key);
                    }
                })
            );
        })
    );
    self.clients.claim();
});

// Interceção de requisições (estratégia Cache First com fallback para a rede)
self.addEventListener("fetch", (evento) => {
    evento.respondWith(
        caches.match(evento.request).then((respostaCache) => {
            return respostaCache || fetch(evento.request);
        })
    );
});