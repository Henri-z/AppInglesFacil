```javascript
const CACHE_NAME = "app-ingles-facil-cache";

const ARQUIVOS = [
    "./",
    "./index.html",
    "./style.css",
    "./app.js",
    "./manifest.json"
];


// ===============================
// INSTALAÇÃO
// ===============================

self.addEventListener("install", event => {

    event.waitUntil(

        caches.open(CACHE_NAME)
            .then(cache => {

                return cache.addAll(ARQUIVOS);

            })

    );

    // Ativa imediatamente
    self.skipWaiting();

});


// ===============================
// ATIVAÇÃO
// ===============================

self.addEventListener("activate", event => {

    event.waitUntil(

        caches.keys().then(cachesExistentes => {

            return Promise.all(

                cachesExistentes
                    .filter(nome => nome !== CACHE_NAME)
                    .map(nome => caches.delete(nome))

            );

        })

    );

    // Assume o controle imediatamente
    self.clients.claim();

});


// ===============================
// REQUISIÇÕES
// ===============================

self.addEventListener("fetch", event => {

    // Apenas requisições GET
    if (event.request.method !== "GET") {
        return;
    }

    event.respondWith(

        fetch(event.request)

            .then(resposta => {

                // Cria uma cópia da resposta
                const respostaClone = resposta.clone();

                // Salva a versão mais recente no cache
                caches.open(CACHE_NAME)
                    .then(cache => {

                        cache.put(
                            event.request,
                            respostaClone
                        );

                    });

                // Mostra a versão mais recente
                return resposta;

            })

            .catch(() => {

                // Sem internet:
                // tenta usar o arquivo salvo

                return caches.match(event.request);

            })

    );

});
```
