/* 공용 언어 선택 + 구글 번역 (모든 페이지에서 같은 언어 유지) */
(function () {
  var KEY = 'trizLang';
  var LANGS = [
    ['en', 'English'], ['ko', '한국어'], ['ja', '日本語'], ['zh-CN', '中文(简体)'],
    ['zh-TW', '中文(繁體)'], ['es', 'Español'], ['fr', 'Français'], ['de', 'Deutsch'],
    ['ru', 'Русский'], ['pt', 'Português'], ['vi', 'Tiếng Việt'], ['th', 'ไทย'],
    ['id', 'Bahasa Indonesia'], ['ar', 'العربية'], ['hi', 'हिन्दी']
  ];

  function getSaved() {
    try { var v = localStorage.getItem(KEY); if (v) return v; } catch (e) {}
    var m = document.cookie.match(/googtrans=\/[^\/]*\/([^;]+)/);
    return m ? decodeURIComponent(m[1]) : 'en';
  }
  function setCookie(lang) {
    var host = location.hostname;
    if (lang === 'en') {
      var exp = '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/';
      document.cookie = 'googtrans' + exp;
      if (host) document.cookie = 'googtrans' + exp + ';domain=' + host;
      if (host) document.cookie = 'googtrans' + exp + ';domain=.' + host;
    } else {
      document.cookie = 'googtrans=/en/' + lang + ';path=/';
    }
  }
  function save(lang) {
    try { if (lang === 'en') localStorage.removeItem(KEY); else localStorage.setItem(KEY, lang); } catch (e) {}
    setCookie(lang);
  }
  function applyToCombo(lang, tries) {
    var combo = document.querySelector('.goog-te-combo');
    if (combo && combo.options.length > 1) {
      if (combo.value !== lang) {
        combo.value = lang;
        combo.dispatchEvent(new Event('change'));
      }
      return;
    }
    if ((tries || 0) < 50) setTimeout(function () { applyToCombo(lang, (tries || 0) + 1); }, 200);
  }

  var current = getSaved();
  // 번역 중이면 <html>에 표시 (번역 글씨 크기 키우는 CSS용)
  function markLang(lang) {
    document.documentElement.classList.toggle('trz-tr', lang !== 'en');
  }
  markLang(current);
  if (current !== 'en') setCookie(current); // 하위 페이지에서도 쿠키 다시 세팅

  // 하단 중앙 언어 목록 만들기
  var bar = document.createElement('div');
  bar.className = 'lang-bar notranslate';
  bar.setAttribute('translate', 'no');
  bar.innerHTML = '<label for="langSelect">🌐 LANGUAGE</label><select id="langSelect"></select>';
  var sel = bar.querySelector('select');
  LANGS.forEach(function (l) {
    var o = document.createElement('option');
    o.value = l[0]; o.textContent = l[1];
    sel.appendChild(o);
  });
  sel.value = current;
  // data-lang-slot 있는 페이지는 제목 줄 오른쪽 끝에, 없으면 하단 중앙에
  var slot = document.querySelector('[data-lang-slot]');
  if (slot) {
    bar.classList.add('lang-inline');
    document.body.classList.add('lang-in-header');
    slot.appendChild(bar);
  } else {
    document.body.appendChild(bar);
  }

  var holder = document.createElement('div');
  holder.id = 'google_translate_element';
  holder.style.display = 'none';
  document.body.appendChild(holder);


  /* 버튼 눌러서 새로 바뀐 글자도 계속 번역되게 */
  var cache = {};
  var mine = new WeakMap();
  var pending = new Set();
  var timer = null;
  function skip(node) {
    var el = node.parentElement;
    if (!el) return true;
    if (el.closest('script,style,noscript,font,.notranslate:not([data-mytr]),.skiptranslate,#google_translate_element,.lang-bar')) return true;
    var t = node.nodeValue;
    if (!t || !/[A-Za-z]/.test(t)) return true;
    if (mine.get(node) === t) return true;
    return false;
  }
  // 버튼으로 바뀌는 부분은 구글 번역 대신 이 코드가 직접 번역 (서로 겹쳐서 영어로 남는 문제 방지)
  function add(node) {
    var el = node.parentElement;
    if (!el.hasAttribute('data-mytr')) {
      el.setAttribute('data-mytr', '');
      el.classList.add('notranslate');
    }
    pending.add(node);
  }
  function collect(node) {
    if (node.nodeType === 3) { if (!skip(node)) add(node); return; }
    if (node.nodeType !== 1) return;
    var w = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    var n;
    while ((n = w.nextNode())) if (!skip(n)) add(n);
  }
  function translateText(text, lang) {
    var key = lang + '|' + text;
    if (cache[key]) return cache[key];
    cache[key] = fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=' +
      encodeURIComponent(lang) + '&dt=t&q=' + encodeURIComponent(text))
      .then(function (r) { return r.json(); })
      .then(function (d) { return d[0].map(function (x) { return x[0]; }).join(''); })
      .catch(function () { delete cache[key]; return null; });
    return cache[key];
  }
  function flush() {
    timer = null;
    var lang = sel.value;
    if (lang === 'en') { pending.clear(); return; }
    pending.forEach(function (node) {
      var original = node.nodeValue;
      var lead = original.match(/^\s*/)[0], trail = original.match(/\s*$/)[0];
      translateText(original.trim(), lang).then(function (tr) {
        if (!tr || node.nodeValue !== original || sel.value !== lang) return;
        var v = lead + tr + trail;
        mine.set(node, v);
        node.nodeValue = v;
      });
    });
    pending.clear();
  }
  var started = false;
  function watch() {
    if (started) return;
    started = true;
    new MutationObserver(function (list) {
      if (sel.value === 'en') return;
      list.forEach(function (m) {
        if (m.type === 'characterData') collect(m.target);
        else m.addedNodes.forEach(collect);
      });
      if (pending.size && !timer) timer = setTimeout(flush, 120);
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  // 구글 번역이 처음 페이지를 다 번역한 뒤부터 감시 시작
  if (current !== 'en') setTimeout(watch, 2500);

  sel.addEventListener('change', function () {
    var lang = sel.value;
    save(lang);
    markLang(lang);
    if (lang === 'en') { location.reload(); return; }
    applyToCombo(lang, 0);
    setTimeout(watch, 2500);
  });

  window.googleTranslateElementInit = function () {
    new google.translate.TranslateElement({ pageLanguage: 'en', autoDisplay: false }, 'google_translate_element');
    if (current !== 'en') applyToCombo(current, 0);
  };
  var s = document.createElement('script');
  s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
  document.body.appendChild(s);
})();
