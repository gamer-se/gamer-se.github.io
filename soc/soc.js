// Посты с data-at появляются на странице в своё время публикации
document.querySelectorAll('.post[data-at]').forEach(function (p) {
  var left = new Date(p.dataset.at) - Date.now();
  if (left <= 0) p.hidden = false;
  else if (left < 2e9) setTimeout(function () { p.hidden = false; }, left);
});
