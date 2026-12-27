// Запланированный пост в своё время сам переезжает из «Скоро выйдет» наверх, к вышедшим
document.querySelectorAll('.soon .post[data-at]').forEach(function (p) {
  function out() {
    var soon = p.parentNode;
    p.querySelector('.when').remove();
    soon.parentNode.querySelector('.done').prepend(p);
    if (!soon.querySelector('.post')) soon.remove();
  }
  var left = new Date(p.dataset.at) - Date.now();
  if (left <= 0) out();
  else if (left < 2e9) setTimeout(out, left);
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
