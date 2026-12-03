// แอพนักเรียนย้ายไปที่ https://appkondee.github.io/student/ แล้ว
// ตัวนี้ล้างแคชเก่าและยกเลิกตัวเองบนมือถือที่เคยติดตั้งไว้
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('นักเรียน-')).map(k => caches.delete(k))))
    .then(() => self.registration.unregister())
    .then(() => self.clients.matchAll())
    .then(cs => cs.forEach(c => c.navigate(c.url))));
});
