// เปลี่ยนเลขเวอร์ชันทุกครั้งที่แก้ไฟล์ เพื่อให้มือถือครูโหลดของใหม่
const CACHE = 'งานครู-v132';
const FILES = ['./', 'index.html', 'theme.js', 'look.css', 'look.js', 'hw/', 'hw/index.html', 'media/feedback.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png',
  'icons/apple-touch-icon.png', 'icons/favicon-32.png', 'icons/logo.png',
  'cert/', 'cert/index.html', 'cert/logo.webp', 'cert/thai.svg', 'cert/modern.svg', 'cert/kids.svg',
  'sheet/', 'sheet/index.html', 'sheet/ws.js', 'sheet/math/mono-add.js', 'sheet/math/poly-add.js',
  'sheet/data/thai.js', 'sheet/data/math.js', 'sheet/data/sci.js', 'sheet/data/social.js', 'sheet/data/health.js', 'sheet/data/art.js', 'sheet/data/work.js', 'sheet/data/eng.js', 'sheet/data/act.js',
  'sheet/data/math-p.js', 'sheet/data/math-m.js',
  'sheet/data/thai-p.js', 'sheet/data/thai-m.js',
  'sheet/data/eng-p.js', 'sheet/data/eng-m.js',
  'sheet/data/sci-p.js', 'sheet/data/sci-m.js', 'sheet/data/soc-p.js', 'sheet/data/soc-m.js',
  'sheet/data/pe-all.js',
  'sheet/data/art-all.js',
  'sheet/data/wk-all.js', 'sheet/data/act-all.js',
  'sheet/scene.js', 'sheet/figs.js', 'sheet/data/pics.js', 'sheet/data/picq.js',
  'sheet/data/topics.js',
  'sheet/data/math-x1.js', 'sheet/data/math-x2.js',
  'sheet/data/sci-x1.js', 'sheet/data/sci-x2.js',
  'sheet/data/thai-x1.js', 'sheet/data/thai-x2.js',
  'sheet/data/soc-x1.js', 'sheet/data/soc-x2.js',
  'sheet/data/eng-x1.js',
  'sheet/data/pe-x.js', 'sheet/data/art-x.js',
  'sheet/data/wk-x.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('งานครู-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    // ไฟล์ของแอพ: ใช้เน็ตก่อน ถ้าไม่มีเน็ตใช้ของที่เก็บไว้
    // cache:'no-cache' = ถามเซิร์ฟเวอร์ทุกครั้งว่ามีไฟล์ใหม่ไหม (ไม่ใช้สำเนาเก่าในเบราว์เซอร์ที่ค้างได้ถึง 10 นาที)
    e.respondWith(fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }).then(r => {
      const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return r;
    }).catch(() => caches.match(req).then(r => r || caches.match('index.html'))));
  } else if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    // ฟอนต์: เก็บไว้ใช้ตอนออฟไลน์
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => {
      const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res;
    })));
  }
  // ลิงก์ไประบบอื่น (Google Apps Script / Sheets) ปล่อยผ่านตามปกติ
});
