/* Согласие на cookies и Яндекс Метрика. Метрика загружается только после «Разрешить».
   Номер счётчика — в <meta name="ym-id" content="...">. Пустой — Метрика не загружается совсем. */
(function () {
  var KEY = 'ah-cookies-v1';
  var meta = document.querySelector('meta[name="ym-id"]');
  var ID = meta ? Number(meta.content) : 0;

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadMetrica() {
    if (!ID || window.ym) return;
    (function (m, e, t, r, i, k, a) {
      m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
      m[i].l = 1 * new Date();
      k = e.createElement(t); a = e.getElementsByTagName(t)[0];
      k.async = 1; k.src = r; a.parentNode.insertBefore(k, a);
    })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js?id=' + ID, 'ym');
    window.ym(ID, 'init', { clickmap: true, trackLinks: true, accurateTrackBounce: true });
  }

  function banner() {
    if (!ID || document.getElementById('ck')) return;
    var b = document.createElement('div');
    b.id = 'ck'; b.className = 'ck'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', 'Cookies');
    b.innerHTML = '<p>Я считаю посещения и скачивания через Яндекс Метрику. Она ставит cookies. ' +
      'Разрешите? Без этого сайт работает так же. <a href="/privacy/">Подробнее</a></p>' +
      '<div class="ck-b"><button type="button" data-v="yes">Разрешить</button>' +
      '<button type="button" data-v="no" class="ghost">Не разрешаю</button></div>';
    b.addEventListener('click', function (ev) {
      var v = ev.target.getAttribute && ev.target.getAttribute('data-v');
      if (!v) return;
      set(v); b.remove();
      if (v === 'yes') loadMetrica();
    });
    document.body.appendChild(b);
  }

  // Цель «скачивание»: кнопки с data-goal
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('[data-goal]');
    if (a && window.ym && ID) window.ym(ID, 'reachGoal', a.getAttribute('data-goal'), { doc: a.getAttribute('data-doc') || '' });
  });

  // Кнопка на странице политики: изменить решение
  window.ahCookies = {
    reset: function () { try { localStorage.removeItem(KEY); } catch (e) {} location.reload(); },
    state: get
  };

  var s = get();
  if (s === 'yes') loadMetrica();
  else if (s !== 'no') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', banner); else banner();
  }
})();
