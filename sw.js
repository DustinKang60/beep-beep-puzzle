/* 빵빵 퍼즐 오프라인 도우미 (service worker)
   - 앱 파일: 인터넷이 되면 새로 받아 오고(고친 내용이 바로 반영), 안 되면 저장해 둔 것을 씀
   - 글꼴(Google Fonts): 한 번 받으면 저장해 두고 씀
   - 파일 이름을 바꾸거나 새 파일을 넣으면 아래 FILES에 추가 (tools/make_deploy.py가 자동으로 채움) */
const CACHE = 'bbp-b1acf1be';
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./catalog/animals.js", "./catalog/core.js", "./catalog/facts.js", "./catalog/ocean.js", "./catalog/places.js", "./catalog/sea.js", "./catalog/sky.js", "./catalog/vehicles.js", "./icon/android_background.svg", "./icon/android_foreground.svg", "./icon/app_icon_1024.svg", "./icon/apple-touch-icon.png", "./icon/icon-192.png", "./icon/icon-512.png", "./icon/icon-maskable-512.png"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    // 앱 파일: 네트워크 먼저, 안 되면 저장본
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res; }
      // 사이트가 잠시 멈췄거나 오류면(예: 무료 한도 초과) 오류 화면 대신 저장본
      return caches.match(req, { ignoreSearch: true }).then(r => r || res);
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
  } else if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    // 글꼴: 저장본 먼저
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => {
      const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res;
    })));
  }
});
