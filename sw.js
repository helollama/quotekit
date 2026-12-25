// This address has moved. Removes the old offline copy so it can't hide the new site.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.delete('quotekit-v2').then(() => self.registration.unregister())));
