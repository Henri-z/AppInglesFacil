// Nome do cache
const CACHE_NAME = "app-ingles-facil-v1";

// Arquivos que serão armazenados para funcionar offline
const ARQUIVOS = [
    "./",
    "./index.html",
    "./style.css",
    "./app.js",
    "./manifest.json"
];


// Instalação do Service Worker
self.addEventListener("install", event => {

    event.waitUntil(

        caches.open(CACHE_NAME)

            .then(cache => {

                return cache.addAll(ARQUIVOS);

            })

    );

});


// Intercepta as requisições
self.addEventListener("fetch", event => {

    event.respondWith(

        caches.match(event.request)

            .then(resposta => {

                // Se o arquivo estiver no cache, usa o arquivo salvo
                if (resposta) {
                    return resposta;
                }

                // Caso contrário, tenta buscar normalmente
                return fetch(event.request);

            })

    );

});


// Ativa a nova versão do Service Worker
self.addEventListener("activate", event => {

    event.waitUntil(

        caches.keys().then(nomes => {

            return Promise.all(

                nomes
                    .filter(nome => nome !== CACHE_NAME)
                    .map(nome => caches.delete(nome))

            );

        })

    );

});