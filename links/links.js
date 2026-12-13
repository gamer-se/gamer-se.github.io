/* Каталог ссылок: поиск, темы, скачивание. Всё работает в браузере, сторонних запросов нет. */
(function () {
  'use strict';

  var T = {
    ru: {
      navFiles: 'Справочники', navAll: 'Все сайты Артура →', kick: 'Каталог ссылок',
      lead: 'Сервисы, инструменты и статьи, которые я собирал несколько лет: поиск информации, безопасность, нейросети, код, учёба, работа и деньги. Ищите по названию и адресу, скачивайте себе в закладки одной кнопкой.',
      dlTitle: 'Скачать себе', dlHtml: 'В закладки браузера', dlCsv: 'Таблицей CSV', dlJson: 'Для Papka (JSON)',
      howTitle: 'Как добавить в браузер',
      how1: '<b>Chrome, Яндекс Браузер, Edge:</b> откройте закладки (Ctrl+Shift+O или ⌘+Shift+O) → ⋮ → «Импорт закладок» → выберите скачанный файл.',
      how2: '<b>Safari:</b> «Файл» → «Импорт из» → «Файл HTML с закладками».',
      how3: '<b>Firefox:</b> «Закладки» → «Управление закладками» → «Импорт и резервные копии» → «Импорт закладок из HTML».',
      how4: 'Темы станут папками. Если выбрана тема или введён поиск, скачается только то, что видно в списке.',
      topics: 'Темы', all: 'Все темы',
      note: 'Ссылки ведут на сторонние сайты. Я собирал их несколько лет, а перед публикацией убрал личные и сомнительные ссылки и сайты организаций, которые запрещены или признаны нежелательными в России. Сайты меняются: если ссылка не открывается или ведёт не туда, напишите мне.',
      meta: '* Meta (Facebook, Instagram) признана в России экстремистской организацией, её деятельность запрещена.',
      fWrite: 'Ссылка не работает — напишите', fPrivacy: 'Политика конфиденциальности и cookies',
      ph: 'Поиск: например, проверка фото, osint, нейросеть для видео', phLabel: 'Поиск по ссылкам',
      kbd: 'Нажмите /, чтобы начать поиск', catLabel: 'Каталог',
      loading: 'Загружаю каталог…', failed: 'Каталог не загрузился. Обновите страницу или скачайте его файлом: ',
      title: 'Ссылки Артура Ханта — {n} {links} по {t} {topics}',
      h1: '{n} полезных {links} по {t} {topics}',
      facts: ['{t} {topics}', '{n} {links}', 'обновлено {d}', 'бесплатно, без регистрации'],
      dlAll: 'Скачается всё: {n} {links}', dlSome: 'Скачается то, что видно: {n} {links}', dlNone: 'Сейчас скачивать нечего',
      shown: 'Показано {k} из {n}', found: 'Нашлось {n} по запросу «{q}»', foundIn: 'Нашлось {n} по запросу «{q}» в теме «{s}»',
      inSec: 'Тема «{s}»: {n} {links}', layout: 'Искал в другой раскладке: «{q}»',
      partial: 'всех слов сразу нет, показываю ближайшие',
      empty: 'Ничего не нашлось. Попробуйте другое слово или поищите во всех темах.', reset: 'Искать во всех темах',
      more: 'Показать ещё {k}', left: 'осталось {n}',
      folder: 'Ссылки Артура Ханта', csvHead: ['Тема', 'Название', 'Адрес', 'Сайт'],
      links: ['ссылка', 'ссылки', 'ссылок'], topicsW: ['теме', 'темам', 'темам'], topicsN: ['тема', 'темы', 'тем']
    },
    en: {
      navFiles: 'Handbooks', navAll: 'All of Artur’s sites →', kick: 'Link catalog',
      lead: 'Services, tools and articles I have collected over several years: finding information, security, AI, code, learning, work and money. Search by name or address and save them to your bookmarks with one button.',
      dlTitle: 'Download', dlHtml: 'To browser bookmarks', dlCsv: 'CSV table', dlJson: 'For Papka (JSON)',
      howTitle: 'How to add them to a browser',
      how1: '<b>Chrome, Yandex Browser, Edge:</b> open bookmarks (Ctrl+Shift+O or ⌘+Shift+O) → ⋮ → “Import bookmarks” → pick the downloaded file.',
      how2: '<b>Safari:</b> File → Import From → Bookmarks HTML File.',
      how3: '<b>Firefox:</b> Bookmarks → Manage Bookmarks → Import and Backup → Import Bookmarks from HTML.',
      how4: 'Topics become folders. With a topic picked or a search typed, only what the list shows is downloaded.',
      topics: 'Topics', all: 'All topics',
      note: 'The links lead to other people’s sites. I collected them over several years and, before publishing, removed personal and doubtful links and the sites of organizations banned or declared undesirable in Russia. Sites change: if a link does not open or leads somewhere else, write to me.',
      meta: '* Meta (Facebook, Instagram) is designated an extremist organization in Russia; its activity there is banned.',
      fWrite: 'A link is broken — write to me', fPrivacy: 'Privacy and cookies',
      ph: 'Search: e.g. photo check, osint, AI video', phLabel: 'Search the links',
      kbd: 'Press / to search', catLabel: 'Catalog',
      loading: 'Loading the catalog…', failed: 'The catalog did not load. Reload the page or download it as a file: ',
      title: 'Artur Khant’s links — {n} {links} in {t} {topics}',
      h1: '{n} useful {links} in {t} {topics}',
      facts: ['{t} {topics}', '{n} {links}', 'updated {d}', 'free, no sign-up'],
      dlAll: 'Everything: {n} {links}', dlSome: 'What the list shows: {n} {links}', dlNone: 'Nothing to download',
      shown: 'Showing {k} of {n}', found: '{n} found for “{q}”', foundIn: '{n} found for “{q}” in “{s}”',
      inSec: '“{s}”: {n} {links}', layout: 'Searched in the other keyboard layout: “{q}”',
      partial: 'no entry has all the words, showing the closest',
      empty: 'Nothing found. Try another word or search all topics.', reset: 'Search all topics',
      more: 'Show {k} more', left: '{n} left',
      folder: 'Artur Khant’s links', csvHead: ['Topic', 'Title', 'Address', 'Site'],
      links: ['link', 'links', 'links'], topicsW: ['topic', 'topics', 'topics'], topicsN: ['topic', 'topics', 'topics']
    }
  };

  var STEP = 90;
  var META = /(^|\.)(facebook\.com|fb\.com|instagram\.com|meta\.com|threads\.net)$/;
  var $ = function (s) { return document.querySelector(s); };
  var params = new URLSearchParams(location.search);
  var lang = params.get('lang') === 'en' ? 'en' : (params.get('lang') === 'ru' ? 'ru' : (store('links.lang') || 'ru'));
  var state = { s: params.get('s') || '', q: params.get('q') || '', n: STEP };
  var cat = null, rows = [], mixed = [], view = [], layoutQ = '';

  function store(k, v) {
    try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; }
  }
  function t(k) { return T[lang][k]; }
  function fmt(n) { return new Intl.NumberFormat(lang === 'ru' ? 'ru-RU' : 'en-US').format(n); }
  function plural(n, forms) {
    if (lang !== 'ru') return n === 1 ? forms[0] : forms[1];
    var a = n % 10, b = n % 100;
    if (a === 1 && b !== 11) return forms[0];
    if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return forms[1];
    return forms[2];
  }
  function fill(s, o) { return s.replace(/\{(\w+)\}/g, function (m, k) { return o[k] != null ? o[k] : m; }); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function host(u) { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } }
  function norm(s) { return String(s).toLowerCase().replace(/ё/g, 'е').replace(/[^\p{L}\p{N}.\-]+/gu, ' ').trim(); }
  function secName(id) { var s = cat.sections[id]; return s ? (s[lang] || s.ru) : ''; }
  function hue(h) { var x = 0; for (var i = 0; i < h.length; i++) x = (x * 31 + h.charCodeAt(i)) >>> 0; return x % 360; }

  // Раскладка: qwerty <-> йцукен
  var EN = '`qwertyuiop[]asdfghjkl;\'zxcvbnm,.', RU = 'ёйцукенгшщзхъфывапролджэячсмитьбю';
  function swapLayout(q) {
    var out = '', cyr = /[а-яё]/i.test(q);
    for (var i = 0; i < q.length; i++) {
      var c = q[i].toLowerCase(), j = cyr ? RU.indexOf(c) : EN.indexOf(c);
      out += j >= 0 ? (cyr ? EN : RU)[j] : c;
    }
    return out;
  }

  function prepare() {
    SYN = (cat.synonyms || []).map(function (g) { return g.map(norm).filter(Boolean); });
    rows = cat.entries.map(function (e, i) {
      var h = host(e.url), s = cat.sections[e.section] || {};
      return { e: e, i: i, h: h, t: norm(e.title), hn: norm(h), sn: norm((s.ru || '') + ' ' + (s.en || '')), meta: META.test(h) };
    });
    // Без поиска и темы — по одной ссылке из каждой темы по кругу, чтобы первый экран не был про одно
    var named = function (r) { return r.e.title.length > 14 && r.t !== r.hn && r.t.indexOf(r.hn) !== 0; };
    var groups = Object.keys(cat.sections).map(function (id) {
      var g = rows.filter(function (r) { return r.e.section === id; });
      return g.filter(named).concat(g.filter(function (r) { return !named(r); }));
    });
    mixed = [];
    for (var k = 0; mixed.length < rows.length; k++) {
      var added = 0;
      groups.forEach(function (g) { if (g[k]) { mixed.push(g[k]); added++; } });
      if (!added) break;
    }
  }

  // Основа слова: «проверка» → «провер», «нейросети» → «нейросет», «tools» → «tool»
  var END = /(иями|ями|ами|ться|ого|его|ому|ему|ыми|ими|ов|ев|ей|ой|ий|ый|ая|яя|ое|ее|ие|ые|ую|юю|ом|ем|ам|ям|ах|ях|ия|ья|ть|ка|ки|ку|ке|ок|ек|а|я|ы|и|е|о|у|ю|ь)$/;
  function stem(w) {
    if (/[а-я]/.test(w) && w.length >= 5) { var s = w.replace(END, ''); return s.length >= 3 ? s : w; }
    if (/^[a-z]+$/.test(w) && w.length >= 5) return w.replace(/(ing|ers|es|s)$/, '');
    return w;
  }
  var SYN = [];
  function alts(w) {
    var st = stem(w), out = [st];
    SYN.forEach(function (g) {
      if (g.some(function (x) { return x === w || stem(x) === st; })) g.forEach(function (x) { if (out.indexOf(x) < 0) out.push(x); });
    });
    return out;
  }
  // Слово стоит с начала слова в тексте (после пробела, точки или дефиса)
  function wordAt(s, x) {
    for (var at = s.indexOf(x); at >= 0; at = s.indexOf(x, at + 1)) if (at === 0 || ' .-'.indexOf(s[at - 1]) >= 0) return true;
    return false;
  }
  // a[0] — основа набранного слова, ищется и внутри слов (кроме коротких); синонимы — только с начала слова
  function hit(r, a) {
    var best = 0;
    for (var k = 0; k < a.length; k++) {
      var x = a[k], sc = 0;
      if (k === 0 && x.length <= 3) {
        // Короткое слово («ai», «vpn») внутри слов найдёт лишнее: «ai» в «mail»
        if (wordAt(r.t, x)) sc = 4;
        else if (wordAt(r.hn, x)) sc = 2;
        else if (wordAt(r.sn, x)) sc = 1;
      } else if (k === 0) {
        var at = r.t.indexOf(x);
        if (at === 0 || (at > 0 && r.t[at - 1] === ' ')) sc = 4;
        else if (at > 0) sc = 2;
        else if (r.hn.indexOf(x) >= 0) sc = 2;
        else if (r.sn.indexOf(x) >= 0) sc = 1;
      } else if (wordAt(r.t, x)) sc = 3.5;
      else if (wordAt(r.hn, x)) sc = 1.5;
      else if (wordAt(r.sn, x)) sc = 0.5;
      if (sc > best) best = sc;
    }
    return best;
  }
  // Предлоги и союзы в запросе не ищем: «поиск по фото» = «поиск фото». Если запрос только из них — ищем как есть
  var STOP = ['в', 'во', 'на', 'по', 'для', 'из', 'и', 'с', 'со', 'о', 'об', 'от', 'к', 'ко', 'без', 'про', 'за', 'до', 'у', 'а', 'или', 'как',
    'the', 'of', 'for', 'and', 'to', 'in', 'on', 'a', 'an'];
  function content(words) {
    var k = words.filter(function (w) { return STOP.indexOf(w) < 0; });
    return k.length ? k : words;
  }
  function match(words) {
    if (!words.length && !state.s) return mixed.slice();
    var A = words.map(alts), out = [], part = [], top = 0;
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      if (state.s && r.e.section !== state.s) continue;
      if (!words.length) { out.push(r); continue; }
      var score = 0, got = 0;
      for (var w = 0; w < A.length; w++) { var h = hit(r, A[w]); if (h) { score += h; got++; } }
      r.score = score + got * 10; r.got = got;
      if (got === A.length) out.push(r);
      else if (got && A.length > 1) { part.push(r); if (got > top) top = got; }
    }
    if (!out.length && part.length) out = part.filter(function (r) { return r.got >= top; }), out.partial = true;
    if (words.length) out.sort(function (a, b) { return b.score - a.score || a.i - b.i; });
    return out;
  }

  function compute() {
    var q = norm(state.q), words = content(q ? q.split(' ').filter(Boolean) : []);
    layoutQ = '';
    view = match(words);
    if ((!view.length || view.partial) && words.length) {
      var alt = norm(swapLayout(state.q));
      if (alt && alt !== q) { var v2 = match(content(alt.split(' ').filter(Boolean))); if (v2.length && !v2.partial) { view = v2; layoutQ = alt; } }
    }
  }

  function syncUrl() {
    var p = new URLSearchParams();
    if (state.s) p.set('s', state.s);
    if (state.q) p.set('q', state.q);
    if (lang === 'en') p.set('lang', 'en');
    var s = p.toString();
    history.replaceState(null, '', location.pathname + (s ? '?' + s : ''));
  }

  function hl(text, words) {
    var s = esc(text);
    if (!words.length) return s;
    var low = text.toLowerCase().replace(/ё/g, 'е'), marks = [];
    words.forEach(function (w) {
      var hitW = alts(w).filter(function (x) { return low.indexOf(x) >= 0; })[0];
      if (hitW) { var at = low.indexOf(hitW); marks.push([at, at + hitW.length]); }
    });
    if (!marks.length) return s;
    marks.sort(function (a, b) { return a[0] - b[0]; });
    var out = '', pos = 0;
    marks.forEach(function (m) {
      if (m[0] < pos) return;
      out += esc(text.slice(pos, m[0])) + '<mark>' + esc(text.slice(m[0], m[1])) + '</mark>';
      pos = m[1];
    });
    return out + esc(text.slice(pos));
  }

  function card(r, words) {
    var e = r.e, a = document.createElement('a');
    a.className = 'card'; a.href = e.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
    var letter = (r.h.replace(/^(m|mobile|app|en|ru)\./, '')[0] || '?').toUpperCase();
    a.innerHTML = '<span class="av" style="--h:' + hue(r.h) + '" aria-hidden="true">' + esc(letter) + '</span>' +
      '<span class="t">' + hl(e.title, words) + (r.meta ? '*' : '') + '</span>' +
      (r.t === r.hn ? '' : '<span class="h">' + hl(r.h, words) + '</span>') +
      (state.s ? '' : '<span class="s">' + esc(secName(e.section)) + '</span>');
    return a;
  }

  function render() {
    var grid = $('#grid'), more = $('#more'), count = $('#count');
    var q = norm(layoutQ || state.q), words = content(q ? q.split(' ').filter(Boolean) : []);
    var k = Math.min(state.n, view.length);
    var frag = document.createDocumentFragment();
    for (var i = 0; i < k; i++) frag.appendChild(card(view[i], words));
    grid.textContent = '';
    grid.appendChild(frag);
    if (!view.length) {
      var d = document.createElement('div');
      d.className = 'empty';
      d.innerHTML = '<p>' + esc(t('empty')) + '</p>' + (state.s ? '<button type="button" class="ghostbtn" id="resetS">' + esc(t('reset')) + '</button>' : '');
      grid.appendChild(d);
      var rb = $('#resetS'); if (rb) rb.onclick = function () { setSection(''); };
    }
    var n = view.length, line;
    if (state.q) line = fill(state.s ? t('foundIn') : t('found'), { n: fmt(n), q: esc(state.q), s: esc(secName(state.s)) });
    else if (state.s) line = fill(t('inSec'), { s: esc(secName(state.s)), n: fmt(n), links: plural(n, t('links')) });
    else line = fill(t('shown'), { k: fmt(k), n: fmt(n) });
    if (state.q && k < n) line += ' · ' + fill(t('shown'), { k: fmt(k), n: fmt(n) }).toLowerCase();
    if (layoutQ) line += ' · ' + fill(t('layout'), { q: esc(layoutQ) });
    if (view.partial) line += ' · ' + esc(t('partial'));
    count.innerHTML = line;
    var left = n - k;
    more.hidden = left <= 0;
    if (left > 0) more.textContent = fill(t('more'), { k: fmt(Math.min(STEP, left)) }) + ' · ' + fill(t('left'), { n: fmt(left) });
    var whole = !state.s && !state.q;
    $('#dlN').textContent = !n ? t('dlNone') : fill(whole ? t('dlAll') : t('dlSome'), { n: fmt(n), links: plural(n, t('links')) });
    ['#dlHtml', '#dlCsv', '#dlJson'].forEach(function (s) { $(s).disabled = !n; });
  }

  function sideBar() {
    var ol = $('#secs'), counts = {}, max = 0;
    cat.entries.forEach(function (e) { counts[e.section] = (counts[e.section] || 0) + 1; });
    var ids = Object.keys(cat.sections).filter(function (id) { return counts[id]; });
    ids.forEach(function (id) { if (counts[id] > max) max = counts[id]; });
    var items = [['', t('all'), cat.entries.length]].concat(ids.map(function (id) { return [id, secName(id), counts[id]]; }));
    ol.textContent = '';
    items.forEach(function (it) {
      var li = document.createElement('li'), b = document.createElement('button');
      b.type = 'button'; b.dataset.s = it[0];
      b.setAttribute('aria-pressed', String(state.s === it[0]));
      var w = it[0] ? Math.max(2, Math.round(it[2] / max * 100)) : 0;
      b.innerHTML = '<span class="nm">' + esc(it[1]) + '</span><span class="n">' + fmt(it[2]) + '</span>' +
        (it[0] ? '<span class="bar" aria-hidden="true"><i style="--w:' + w + '%"></i></span>' : '');
      b.onclick = function () { setSection(it[0]); };
      li.appendChild(b); ol.appendChild(li);
    });
  }

  function setSection(id) {
    state.s = id; state.n = STEP;
    Array.prototype.forEach.call(document.querySelectorAll('#secs button'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.s === id)); });
    compute(); render(); syncUrl();
  }

  function texts() {
    document.documentElement.lang = lang;
    Array.prototype.forEach.call(document.querySelectorAll('[data-t]'), function (el) {
      var v = T[lang][el.getAttribute('data-t')];
      if (typeof v === 'string') el.innerHTML = v;
    });
    var q = $('#q');
    q.placeholder = t('ph'); q.setAttribute('aria-label', t('phLabel'));
    $('.searchbar kbd').title = t('kbd');
    $('.cat').setAttribute('aria-label', t('catLabel'));
    $('#lang').textContent = lang === 'ru' ? 'EN' : 'RU';
    $('#lang').setAttribute('aria-label', lang === 'ru' ? 'English' : 'Русский');
    if (!cat) { $('#count').textContent = t('loading'); return; }
    var n = cat.entries.length, ts = Object.keys(cat.sections).length;
    var o = { n: fmt(n), t: ts, links: plural(n, t('links')), topics: plural(ts, t('topicsW')) };
    document.title = fill(t('title'), o);
    $('#h1').textContent = fill(t('h1'), o);
    var d = (cat.updated || '').split('-'), date = d.length === 3 ? (lang === 'ru' ? d[2] + '.' + d[1] + '.' + d[0] : cat.updated) : '';
    var fo = { n: fmt(n), t: ts, links: plural(n, t('links')), topics: plural(ts, t('topicsN')), d: date };
    $('#facts').innerHTML = t('facts').filter(function (f) { return date || f.indexOf('{d}') < 0; })
      .map(function (f) { return '<li>' + esc(fill(f, fo)) + '</li>'; }).join('');
  }

  // Скачивание
  function today() { return new Date().toISOString().slice(0, 10); }
  function save(name, type, body) {
    var url = URL.createObjectURL(new Blob([body], { type: type }));
    var a = document.createElement('a');
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }
  function bySection() {
    var groups = {}, ids = [];
    view.forEach(function (r) { var s = r.e.section; if (!groups[s]) { groups[s] = []; ids.push(s); } groups[s].push(r.e); });
    var known = Object.keys(cat.sections);
    ids.sort(function (a, b) { return known.indexOf(a) - known.indexOf(b); });
    return ids.map(function (id) { return [id, groups[id]]; });
  }
  function suffix() { return state.s ? '-' + state.s : (state.q ? '-search' : ''); }

  function dlHtml() {
    var now = Math.floor(Date.now() / 1000), out = [
      '<!DOCTYPE NETSCAPE-Bookmark-file-1>', '<!-- This is an automatically generated file. -->',
      '<META HTTP-EQUIV="Content-Type" CONTENT="text/html; charset=UTF-8">', '<TITLE>Bookmarks</TITLE>', '<H1>Bookmarks</H1>', '<DL><p>',
      '    <DT><H3 ADD_DATE="' + now + '">' + esc(t('folder')) + '</H3>', '    <DL><p>'];
    bySection().forEach(function (g) {
      out.push('        <DT><H3 ADD_DATE="' + now + '">' + esc(secName(g[0])) + '</H3>', '        <DL><p>');
      g[1].forEach(function (e) { out.push('            <DT><A HREF="' + esc(e.url) + '" ADD_DATE="' + now + '">' + esc(e.title) + '</A>'); });
      out.push('        </DL><p>');
    });
    out.push('    </DL><p>', '</DL><p>', '');
    save('links-artur-khant' + suffix() + '-' + today() + '.html', 'text/html;charset=utf-8', out.join('\n'));
  }
  function dlCsv() {
    var q = function (v) { v = String(v); return /[";\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
    var out = [t('csvHead').map(q).join(';')];
    view.forEach(function (r) { out.push([secName(r.e.section), r.e.title, r.e.url, r.h].map(q).join(';')); });
    save('links-artur-khant' + suffix() + '-' + today() + '.csv', 'text/csv;charset=utf-8', '﻿' + out.join('\r\n') + '\r\n');
  }
  function dlJson() {
    var used = {}, out = {};
    view.forEach(function (r) { used[r.e.section] = 1; });
    Object.keys(cat).forEach(function (k) { out[k] = cat[k]; });
    out.sections = {};
    Object.keys(cat.sections).forEach(function (id) { if (used[id]) out.sections[id] = cat.sections[id]; });
    out.entries = view.slice().sort(function (a, b) { return a.i - b.i; }).map(function (r) { return r.e; });
    save('links-artur-khant' + suffix() + '-' + today() + '.papka.json', 'application/json', JSON.stringify(out, null, 1));
  }

  function bind() {
    var q = $('#q'), timer = 0;
    q.value = state.q;
    q.addEventListener('input', function () {
      clearTimeout(timer);
      timer = setTimeout(function () { state.q = q.value.trim(); state.n = STEP; compute(); render(); syncUrl(); }, 80);
    });
    q.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') { q.value = ''; q.dispatchEvent(new Event('input')); } });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) { ev.preventDefault(); q.focus(); }
    });
    $('#more').onclick = function () { state.n += STEP; render(); };
    $('#dlHtml').addEventListener('click', dlHtml);
    $('#dlCsv').addEventListener('click', dlCsv);
    $('#dlJson').addEventListener('click', dlJson);
    $('#lang').onclick = function () {
      lang = lang === 'ru' ? 'en' : 'ru'; store('links.lang', lang);
      texts(); if (cat) { sideBar(); render(); } syncUrl();
    };
  }

  function start() {
    texts(); bind();
    fetch('catalog.json', { credentials: 'same-origin' }).then(function (r) {
      if (!r.ok) throw new Error(r.status); return r.json();
    }).then(function (data) {
      cat = data;
      if (state.s && !cat.sections[state.s]) state.s = '';
      prepare(); texts(); sideBar(); compute(); render();
    }).catch(function (err) {
      if (window.console) console.error(err);
      $('#count').innerHTML = esc(t('failed')) + '<a href="catalog.json">catalog.json</a>';
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
