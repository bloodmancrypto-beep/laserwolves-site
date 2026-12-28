/* Навигатор «внутри страницы»:
   клики по внутренним ссылкам .html не идут на домен (его режет провайдер),
   а тянут нужную страницу с jsDelivr и подставляют её без нового запроса к домену.
   При любой ошибке — обычный переход. */
(function () {
  if (window.__spaRouter) return;
  window.__spaRouter = true;

  var CDN = 'https://cdn.jsdelivr.net/gh/bloodmancrypto-beep/laserwolves-site@main/';
  var MAIN_SEL = 'main.content-wrapper';

  function revealAll() {
    var els = document.querySelectorAll('.reveal');
    for (var i = 0; i < els.length; i++) els[i].classList.add('active');
  }

  function copyHeadStyles(doc) {
    // переносим стили и css-ссылки из <head> загруженной страницы, если их ещё нет
    var nodes = doc.querySelectorAll('head style, head link[rel="stylesheet"]');
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (n.tagName === 'LINK') {
        var href = n.getAttribute('href');
        if (href && document.querySelector('head link[rel="stylesheet"][href="' + href.replace(/"/g, '\\"') + '"]')) continue;
        document.head.appendChild(document.importNode(n, true));
      } else {
        var txt = n.textContent;
        var exists = false;
        var cur = document.querySelectorAll('head style');
        for (var j = 0; j < cur.length; j++) if (cur[j].textContent === txt) { exists = true; break; }
        if (!exists) document.head.appendChild(document.importNode(n, true));
      }
    }
  }

  function runScripts(root) {
    var scripts = root.querySelectorAll('script');
    for (var i = 0; i < scripts.length; i++) {
      var old = scripts[i];
      var src = old.getAttribute('src') || '';
      if (src.indexOf('script.js') !== -1 || src.indexOf('nav.js') !== -1) { old.parentNode.removeChild(old); continue; }
      var s = document.createElement('script');
      for (var k = 0; k < old.attributes.length; k++) s.setAttribute(old.attributes[k].name, old.attributes[k].value);
      s.textContent = old.textContent;
      old.parentNode.replaceChild(s, old);
    }
  }

  function swap(html, href, push) {
    var doc = new DOMParser().parseFromString(html, 'text/html');
    var newMain = doc.querySelector(MAIN_SEL);
    var curMain = document.querySelector(MAIN_SEL);
    if (newMain && curMain) {
      var imported = document.importNode(newMain, true);
      curMain.parentNode.replaceChild(imported, curMain);
      runScripts(imported);
    } else {
      document.body.innerHTML = doc.body.innerHTML;
      runScripts(document.body);
    }
    copyHeadStyles(doc);
    var t = doc.querySelector('title');
    if (t) document.title = t.textContent;
    revealAll();
    window.scrollTo(0, 0);
    if (push) history.pushState({ href: href }, '', href);
  }

  function nav(href, push) {
    fetch(CDN + href, { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (html) { swap(html, href, push); })
      .catch(function () { location.href = href; });
  }

  // для скриптов страниц, которые сами делают window.location.href = '...'
  window.__spaGo = function (href) { nav(href, true); };

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target && e.target.closest ? e.target.closest('a') : null;
    if (!a) return;
    var tgt = a.getAttribute('target');
    if (tgt && tgt !== '' && tgt !== '_self') return;
    var href = a.getAttribute('href');
    if (!href) return;
    if (/^(https?:|mailto:|tel:|#|\/\/|\/)/i.test(href)) return;
    if (!/\.html($|[?#])/.test(href)) return;
    e.preventDefault();
    nav(href, true);
  });

  window.addEventListener('popstate', function () {
    var h = location.pathname.replace(/^\/+/, '');
    if (/\.html$/.test(h)) nav(h, false);
    else if (h === '') nav('index.html', false);
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', revealAll);
  else revealAll();
})();
