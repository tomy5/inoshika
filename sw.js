// 前のアプリ（INOSHIKA）の Service Worker を外すためのもの。前のアプリが更新を確かめに来るとこれが入り、
// 前のアプリの取り置き（inoshika- で始まるもの）を消して自分を外し、開いている画面を新しい場所（/frogel/）へ送る
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) { return Promise.all(keys.filter(function (k) { return k.indexOf("inoshika-") === 0; }).map(function (k) { return caches.delete(k); })); })
      .then(function () { return self.registration.unregister(); })
      .then(function () { return self.clients.matchAll({ type: "window" }); })
      .then(function (clients) {
        clients.forEach(function (c) {
          var rest = new URL(c.url).pathname.replace(/^\/inoshika\/?/, "");
          c.navigate("https://tomy5.github.io/frogel/" + rest);
        });
      })
  );
});
