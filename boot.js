/* satu dokumen, 5 halaman: pindah tanpa reload */
(function () {
  var P = ['index', 'about', 'works', 'workflow', 'contact'];
  var name = function (u) { var s = new URL(u, location.href).pathname.split('/').pop().replace('.html', ''); return s || 'index'; };
  var cur = name(location.href), mains = {}, titles = {}, token = 0;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var first = document.querySelector('main');
  mains[cur] = first; titles[cur] = document.title; first.dataset.page = cur;
  window.page = cur;

  function js(src) { return new Promise(function (ok) { var s = document.createElement('script'); s.src = src; s.async = false; s.onload = s.onerror = ok; document.body.appendChild(s); }); }

  var rest = P.filter(function (p) { return p !== cur; });
  Promise.all(rest.map(function (p) {
    return fetch(p === 'index' ? './' : p).then(function (r) { if (!r.ok) throw 0; return r.text(); })
      .then(function (h) { return new DOMParser().parseFromString(h, 'text/html'); })
      .catch(function () { return null; });
  })).then(function (docs) {
    var after = first;
    P.forEach(function (p) {
      if (p === cur) { after = first; return; }
      var d = docs[rest.indexOf(p)]; if (!d) return;
      var m = document.importNode(d.querySelector('main'), true);
      m.dataset.page = p; m.hidden = true; mains[p] = m; titles[p] = d.title;
      after.after(m); after = m;
    });
    return Promise.all(['app.js', 'extra.js', 'more.js', 'enhance.js', 'ryo.js', 'stack.js'].map(js));
  }).then(function () {
    document.body.classList.add('booted');
    window.go = go;
    addEventListener('popstate', function () { go(location.href, true); });
    mark(cur);
  });

  function mark(p) {
    document.querySelectorAll('#menu nav a').forEach(function (a) {
      if (name(a.href) === p) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    dispatchEvent(new CustomEvent('route', { detail: p }));
  }

  // judul naik per huruf, lalu teksnya dikembalikan utuh
  function letters(root) {
    var n = 0;
    var anim = function (i) {
      i.getAnimations().forEach(function (a) { a.cancel(); });
      i.animate([{ opacity: 0, translate: '0 .7em' }, { opacity: 1, translate: '0 0' }], { duration: 420, delay: 22 * n++, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
    };
    // huruf dipecah sekali aja dan dibiarkan, biar teks gak disusun ulang (nyentak)
    root.querySelectorAll('h1,h2.h-big,.bighead>span').forEach(function (h) {
      var done = h.querySelectorAll('.hrf');
      if (done.length) return done.forEach(anim);
      var walk = document.createTreeWalker(h, NodeFilter.SHOW_TEXT), list = [], t;
      while ((t = walk.nextNode())) if (t.textContent.trim()) list.push(t);
      list.forEach(function (t) {
        var box = document.createElement('span');
        t.textContent.split(/(\s+)/).forEach(function (w) {
          if (!w.trim()) return box.append(w);
          var ws = document.createElement('span'); ws.style.whiteSpace = 'nowrap'; ws.style.display = 'inline';
          w.split('').forEach(function (c) {
            var i = document.createElement('span'); i.className = 'hrf'; i.textContent = c; i.style.display = 'inline-block'; ws.append(i); anim(i);
          });
          box.append(ws);
        });
        box.style.display = 'inline';
        t.replaceWith(box);
      });
    });
  }

  function go(url, back) {
    var p = name(url);
    if (!mains[p]) { location.href = url; return; }
    if (p === cur) return;
    var old = mains[cur], next = mains[p], my = ++token;
    cur = window.page = p;
    if (!back) history.pushState(null, '', p === 'index' ? './' : p);
    mark(p);
    var show = function () {
      if (my !== token) return;
      P.forEach(function (k) { if (mains[k]) { mains[k].hidden = k !== p; mains[k].getAnimations().forEach(function (a) { a.cancel(); }); } });
      document.title = titles[p];
      scrollTo({ top: 0, behavior: 'instant' });
      dispatchEvent(new Event('resize'));
      dispatchEvent(new Event('scroll'));
      if (still) return;
      next.animate([{ opacity: 0, translate: '0 18px' }, { opacity: 1, translate: '0 0' }], { duration: 380, easing: 'cubic-bezier(.22,1,.36,1)' });
      letters(next);
    };
    if (still) show();
    else old.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 130, fill: 'forwards' }).finished.then(show, show);
  }
})();
