// Necessário para o Chrome oferecer "Instalar app". Não guarda nada: sempre busca a versão nova.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
