/* 홈 화면 앱용: 항상 최신 페이지를 인터넷에서 읽고, 연결이 없을 때만 안내 화면을 보여 준다.
   페이지나 자료는 저장하지 않으므로 새 글이 바로 보인다. */
var CACHE = 'offline-v1';
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.add('/offline.html'); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(function () { return caches.match('/offline.html'); }));
});
