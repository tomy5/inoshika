// 前の公開の場所（/inoshika/）を開いた人を、同じページの新しい場所（/frogel/）へ送る。後ろのパス・?・# はそのまま付ける
(function () {
  var rest = location.pathname.replace(/^\/inoshika\/?/, "");
  var to = "https://tomy5.github.io/frogel/" + rest + location.search + location.hash;
  // 前のアプリの Service Worker（/inoshika/ の範囲）を外す。新しい場所のものには触れない
  if (navigator.serviceWorker) {
    navigator.serviceWorker.getRegistrations().then(function (list) {
      list.forEach(function (r) { if (new URL(r.scope).pathname.indexOf("/inoshika/") === 0) r.unregister(); });
    }).finally(function () { location.replace(to); });
  } else {
    location.replace(to);
  }
  var a = document.getElementById("to");
  if (a) { a.href = to; a.textContent = to; }
})();
