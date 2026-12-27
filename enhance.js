/* poles animasi, tanpa library luar */
(function () {
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var body = document.body, home = !!document.getElementById('kstage');
  var spring = 'cubic-bezier(.34,1.56,.64,1)', out = 'cubic-bezier(.22,1,.36,1)';
  var all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  // tombol bulat sembunyi pas scroll ke bawah, muncul lagi pas ke atas
  var lastY = scrollY;
  function scrolled() {
    var y = scrollY;
    body.classList.toggle('scrolled', y > 30);
    body.classList.toggle('top-home', home && y < 40);
    if (Math.abs(y - lastY) > 6) { body.classList.toggle('down', y > lastY && y + innerHeight < document.documentElement.scrollHeight - 40); lastY = y; }
  }
  addEventListener('scroll', scrolled, { passive: true }); scrolled();

  // zoom screenshot project
  all('.work .art.shots img').forEach(function (img) {
    img.addEventListener('click', function () {
      var z = document.createElement('div'); z.id = 'zoom';
      var big = img.cloneNode(); big.removeAttribute('width'); big.removeAttribute('height'); big.style.cssText = '';
      z.appendChild(big); body.appendChild(z);
      z.animate({ opacity: [0, 1] }, { duration: 250 });
      big.animate({ transform: ['scale(.6) rotate(-6deg)', 'none'] }, { duration: 550, easing: spring });
      z.onclick = function () { z.animate({ opacity: [1, 0] }, { duration: 220, fill: 'forwards' }).onfinish = function () { z.remove(); }; };
    });
  });
  if (still) return;

  // isi kartu muncul satu per satu
  var items = all('.card h2,.card h3,.card p,.card .chips>*,.card a.btn,.socials a,.hero .cta-row>*,.status>div');
  var seen = new IntersectionObserver(function (list) {
    var n = 0;
    list.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target; seen.unobserve(el);
      el.animate([{ opacity: 0, translate: '0 26px', scale: '.94' }, { opacity: 1, translate: '0 0', scale: '1' }],
        { duration: 650, delay: 70 * n++, easing: spring, fill: 'backwards' });
      el.style.opacity = '';
    });
  }, { rootMargin: '0px 0px -6% 0px' });
  items.forEach(function (el) { el.style.opacity = '0'; seen.observe(el); });

  // ikon dan gambar di kartu karya "mekar", lalu ikut gerak pas scroll
  var arts = all('.work .art');
  var bloom = new IntersectionObserver(function (list) {
    list.forEach(function (e) {
      if (!e.isIntersecting) return;
      bloom.unobserve(e.target);
      Array.prototype.forEach.call(e.target.querySelectorAll('img,svg'), function (el, i) {
        el.animate([{ opacity: 0, translate: '0 60px', rotate: (i ? 14 : -14) + 'deg', scale: '.7' }, { opacity: 1, translate: '0 0', rotate: '0deg', scale: '1' }],
          { duration: 800, delay: 120 * i, easing: spring, fill: 'backwards' });
      });
    });
  }, { threshold: .3 });
  arts.forEach(function (a) { bloom.observe(a); });

  // kartu miring ikut jari
  all('.card').forEach(function (c) {
    var tilt = null;
    c.addEventListener('pointerdown', function (e) {
      var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      if (tilt) tilt.cancel();
      tilt = c.animate([{ transform: 'none' }, { transform: 'perspective(900px) rotateX(' + (-y * 5) + 'deg) rotateY(' + (x * 7) + 'deg) scale(.985)', offset: .35 }, { transform: 'none' }],
        { duration: 700, easing: out, composite: 'add' });
    });
  });

  // gelombang di titik tap
  addEventListener('pointerdown', function (e) {
    if (!e.target.closest('a,button')) return;
    var d = document.createElement('i'); d.className = 'ripple';
    d.style.left = e.clientX + 'px'; d.style.top = e.clientY + 'px'; body.appendChild(d);
    d.animate([{ scale: '.4', opacity: .9 }, { scale: '4', opacity: 0 }], { duration: 550, easing: out }).onfinish = function () { d.remove(); };
  });

  // tirai dengan nama halaman
  var names = { 'index.html': 'Home', 'about.html': 'About', 'works.html': 'Works', 'workflow.html': 'Workflow', 'contact.html': 'Contact' };
  var next = '';
  function curtain(name) {
    var c = document.createElement('div'); c.id = 'curtain'; c.innerHTML = '<span></span>';
    c.firstChild.textContent = name; body.appendChild(c); return c;
  }
  window.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]');
    if (a) next = names[a.getAttribute('href')] || '';
  }, true);
  new MutationObserver(function () {
    if (!body.classList.contains('leaving') || !next || document.getElementById('curtain')) return;
    var c = curtain(next);
    c.animate({ clipPath: ['circle(0% at 90% 92%)', 'circle(150% at 90% 92%)'] }, { duration: 280, easing: 'ease-in', fill: 'forwards' });
    try { sessionStorage.setItem('curtain', next); } catch (e) {}
  }).observe(body, { attributes: true, attributeFilter: ['class'] });
  var from = '';
  try { from = sessionStorage.getItem('curtain'); sessionStorage.removeItem('curtain'); } catch (e) {}
  if (from) {
    var c = curtain(from);
    c.firstChild.animate({ translate: ['0 0', '0 -40px'], opacity: [1, 0] }, { duration: 420, delay: 180, fill: 'forwards' });
    c.animate({ clipPath: ['inset(0 0 0% 0)', 'inset(0 0 100% 0)'] }, { duration: 650, delay: 230, easing: 'cubic-bezier(.76,0,.24,1)', fill: 'forwards' }).onfinish = function () { c.remove(); };
  }
  addEventListener('pageshow', function (e) { if (e.persisted) { var c = document.getElementById('curtain'); if (c) c.remove(); } });
})();
