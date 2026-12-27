// Посты с data-at появляются на странице в своё время публикации
document.querySelectorAll('.post[data-at]').forEach(function (p) {
  var left = new Date(p.dataset.at) - Date.now();
  if (left <= 0) p.hidden = false;
  else if (left < 2e9) setTimeout(function () { p.hidden = false; }, left);
});
// Кнопки «Всё / Карточки / Видео / Сторис»
document.querySelectorAll('.filt').forEach(function (f) {
  f.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    f.parentNode.dataset.f = b.dataset.f;
    f.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
  });
});
// Одновременно играет только одно видео
document.addEventListener('play', function (e) {
  document.querySelectorAll('video').forEach(function (v) { if (v !== e.target) v.pause(); });
}, true);
