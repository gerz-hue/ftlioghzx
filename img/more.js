(function () {
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var spring = 'cubic-bezier(.34,1.56,.64,1)';
  var texts = []; // [element, english, indonesian]
  function lang(l) { texts.forEach(function (t) { t[0].textContent = l === 'id' ? t[2] : t[1]; }); }
  function words(el, en, id) { texts.push([el, en, id]); el.textContent = en; }
  function seen(el, fn) {
    new IntersectionObserver(function (list, o) { if (list[0].isIntersecting) { o.disconnect(); fn(); } }, { threshold: .4 }).observe(el);
  }

  // judul besar di About dan Contact
  [['#about', ['About', 'me'], ['Tentang', 'aku']], ['#contact', ['Say', 'hello'], ['Sapa', 'aku']]].forEach(function (c) {
    var wrap = document.querySelector(c[0] + ' .wrap'); if (!wrap) return;
    var h = document.createElement('h2'); h.className = 'bighead'; h.innerHTML = '<span></span><span></span>';
    wrap.prepend(h);
    words(h.children[0], c[1][0], c[2][0]); words(h.children[1], c[1][1], c[2][1]);
    if (!still) Array.prototype.forEach.call(h.children, function (s, i) {
      s.animate([{ translate: (i ? 60 : -60) + 'px 0', opacity: 0 }, { translate: '0 0', opacity: 1 }], { duration: 800, delay: 150 + i * 120, easing: spring, fill: 'backwards' });
    });
  });

  // demo: satu baris dialog diterjemahkan
  var steps = document.querySelector('#workflow .steps');
  if (steps) {
    var demo = document.createElement('div'); demo.className = 'demo';
    demo.innerHTML = '<small></small><div class="box"><b></b><p></p></div>';
    steps.before(demo);
    words(demo.querySelector('small'), 'Sample line', 'Contoh baris');
    var tag = demo.querySelector('b'), line = demo.querySelector('p');
    var pairs = [['The door is locked. Maybe the key is nearby.', 'Pintunya kekunci. Mungkin kuncinya di sekitar sini.'],
                 ['Do you want to save your progress?', 'Mau simpan progresmu dulu?']];
    var n = 0, i = 0, id = false;
    var tick = function () {
      var full = pairs[n][id ? 1 : 0];
      tag.textContent = id ? 'ID' : 'EN';
      line.textContent = full.slice(0, ++i);
      if (i < full.length) return setTimeout(tick, 32);
      setTimeout(function () {
        i = 0; if (id) n = (n + 1) % pairs.length; id = !id;
        demo.querySelector('.box').animate({ transform: ['rotateX(0)', 'rotateX(90deg)', 'rotateX(0)'] }, { duration: 450 });
        setTimeout(tick, 230);
      }, 1300);
    };
    tick();
  }

  // nama raksasa di atas footer, hurufnya naik satu-satu
  var foot = document.querySelector('footer');
  if (foot) {
    var name = document.createElement('div'); name.className = 'footname'; name.setAttribute('aria-hidden', 'true');
    name.innerHTML = 'GHAZX'.split('').map(function (c) { return '<i>' + c + '</i>'; }).join('');
    foot.prepend(name);
    if (!still) {
      var letters = name.querySelectorAll('i');
      letters.forEach(function (l) { l.style.translate = '0 110%'; });
      seen(name, function () {
        letters.forEach(function (l, k) {
          l.style.translate = '';
          l.animate([{ translate: '0 110%' }, { translate: '0 0' }], { duration: 700, delay: k * 90, easing: spring, fill: 'backwards' });
        });
      });
    }
  }

  document.querySelectorAll('[data-lang]').forEach(function (b) { b.addEventListener('click', function () { lang(b.dataset.lang); }); });
  if (document.querySelector('[data-lang="id"].on')) lang('id');
})();

/* bar TL ngisi pas kelihatan */
(function(){var l=document.querySelectorAll('.tl');if(!l.length||!window.IntersectionObserver)return;
var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.remove('wait');o.unobserve(e.target)}})},{threshold:1});
l.forEach(function(t){t.classList.add('wait');o.observe(t)});})();
