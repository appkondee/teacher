// เปลี่ยนเลขเวอร์ชันทุกครั้งที่แก้ไฟล์ เพื่อให้มือถือครูโหลดของใหม่
const CACHE = 'งานครู-v110';
const FILES = ['./', 'index.html', 'theme.js', 'look.css', 'look.js', 'hw/', 'hw/index.html', 'media/feedback.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png',
  'icons/apple-touch-icon.png', 'icons/favicon-32.png', 'icons/logo.png',
  'icons/fn/today.webp', 'icons/fn/check.webp', 'icons/fn/pp5.webp', 'icons/fn/score.webp', 'icons/fn/tt.webp',
  'icons/fn/hw.webp', 'icons/fn/cal.webp', 'icons/fn/media.webp', 'icons/fn/aff.webp', 'icons/fn/cert.webp',
  'cert/', 'cert/index.html', 'cert/logo.webp', 'cert/thai.svg', 'cert/modern.svg', 'cert/kids.svg',
  'icons/fn/sheet.webp', 'sheet/', 'sheet/index.html', 'sheet/ws.js', 'sheet/math/mono-add.js', 'sheet/math/poly-add.js',
  'sheet/data/thai.js', 'sheet/data/math.js', 'sheet/data/sci.js', 'sheet/data/social.js', 'sheet/data/health.js', 'sheet/data/art.js', 'sheet/data/work.js', 'sheet/data/eng.js', 'sheet/data/act.js',
  'icons/subj/thai.webp', 'icons/subj/math.webp', 'icons/subj/sci.webp', 'icons/subj/social.webp', 'icons/subj/health.webp', 'icons/subj/art.webp', 'icons/subj/work.webp', 'icons/subj/eng.webp', 'icons/subj/act.webp'];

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
