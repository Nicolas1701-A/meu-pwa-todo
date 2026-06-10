// Nome da versão do cache. Se mudarmos os arquivos, alteramos esse nome.
const CACHE_NAME = 'todo-cache-v1';
// Lista de arquivos locais que queremos salvar para uso offline completo
const ASSETS_TO_CACHE = [
'./',
'./index.html',
'./style.css',
'./app.js',
'./manifest.json',
'./icons/icon-192.png',
'./icons/icon-512.png'
];
// Evento 1: Instalação (Disparado quando o navegador detecta o arquivo sw.js pela primeira vez)
self.addEventListener('install', (event) => {
event.waitUntil(
caches.open(CACHE_NAME).then((cache) => {
console.log('Service Worker: Armazenando arquivos nocache...');
return cache.addAll(ASSETS_TO_CACHE);
})
);
});
// Evento 2: Ativação (Útil para limpar caches antigos de versões anteriores do app)
self.addEventListener('activate', (event) => {
console.log('Service Worker: Ativado com sucesso!');
});
// Evento 3: Interceptação de Requisições (A mágica do funcionamento Offline)
self.addEventListener('fetch', (event) => {
event.respondWith(
// Verifica se o arquivo solicitado já existe no cache do navegador
caches.match(event.request).then((cachedResponse) => {
// Se existir no cache, devolve o arquivo salvo (economiza rede e funciona offline)
if (cachedResponse) {
return cachedResponse;

}
// Se não estiver no cache, faz a busca padrão na internet
return fetch(event.request);
})
);
});