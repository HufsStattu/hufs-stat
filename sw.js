// 홈 화면 앱용 서비스 워커: 사이트 파일만 저장해두고, 구글 시트 내용은 항상 새로 받아옵니다.
const CACHE = 'hufs-stat-v3';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  // 인터넷이 되면 항상 최신 파일, 안 되면 저장해둔 파일
  e.respondWith(
    fetch(e.request).then(r => {
      const c = r.clone(); caches.open(CACHE).then(cc => cc.put(e.request, c)); return r;
    }).catch(() => caches.match(e.request))
  );
});
