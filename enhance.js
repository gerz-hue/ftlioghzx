/* poles animasi, tanpa library luar */
(function () {
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var body = document.body, home = function () { return (window.page || 'index') === 'index'; };
  var spring = 'cubic-bezier(.34,1.56,.64,1)', out = 'cubic-bezier(.22,1,.36,1)';
  var all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  // tombol bulat sembunyi pas scroll ke bawah, muncul lagi pas ke atas
  var lastY = scrollY;
  function scrolled() {
    var y = scrollY;
    body.classList.toggle('scrolled', y > 30);
    body.classList.toggle('top-home', home() && y < 40);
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
  items = items.filter(function (el) { return !diLayar(el); });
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
  arts = arts.filter(function (a) { return !diLayar(a); });
  arts.forEach(function (a) { bloom.observe(a); });

  // kartu miring ikut jari
  all('.card:not(.photo-card)').forEach(function (c) {
    var tilt = null;
    c.addEventListener('pointerdown', function (e) {
      var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      if (tilt) tilt.cancel();
      tilt = c.animate([{ transform: 'none' }, { transform: 'perspective(900px) rotateX(' + (-y * 5) + 'deg) rotateY(' + (x * 7) + 'deg) scale(.985)', offset: .35 }, { transform: 'none' }],
        { duration: 700, easing: out, composite: 'add' });
    });
  });

  // percikan pixel: pas dipencet dan ngikutin jari pas digeser
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var hidup = 0, akhir = 0;
    var px = function (x, y, jarak, besar, lama) {
      if (hidup > 40) return; hidup++;
      var d = document.createElement('i'); d.className = 'px';
      d.style.cssText = 'left:' + x + 'px;top:' + y + 'px;width:' + besar + 'px;height:' + besar + 'px';
      body.appendChild(d);
      var a = Math.random() * 6.283, r = jarak * (.6 + Math.random() * .7);
      d.animate([{ translate: '0 0', opacity: 1, scale: 1 }, { translate: Math.cos(a) * r + 'px ' + Math.sin(a) * r + 'px', opacity: 0, scale: .2 }],
        { duration: lama, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' }).onfinish = function () { d.remove(); hidup--; };
    };
    addEventListener('pointerdown', function (e) {
      for (var i = 0; i < 10; i++) px(e.clientX, e.clientY, 46, i % 2 ? 5 : 8, 550);
    }, { passive: true });
    var ikut = function (x, y) {
      var t = performance.now(); if (t - akhir < 45) return; akhir = t;
      px(x, y, 26, 6, 480); px(x, y, 34, 4, 420);
    };
    // touchmove tetap jalan walau halaman lagi di-scroll
    addEventListener('touchmove', function (e) { var t = e.touches[0]; ikut(t.clientX, t.clientY); }, { passive: true });
    addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse' && e.buttons) ikut(e.clientX, e.clientY); }, { passive: true });
  }

})();

;if(navIn&&document.getAnimations)document.getAnimations().forEach(function(a){try{if(isFinite(a.effect.getComputedTiming().endTime))a.finish()}catch(e){}});

/* suara pencet: beda tiap halaman, dibikin langsung pakai kode */
(function () {
  var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  var ctx, mati = false;
  try { mati = localStorage.getItem('mute') === '1'; } catch (e) {}
  // [mulai, durasi, nada awal, nada akhir, bentuk, volume]
  var S = {
    index: [[0, .08, 600, 180, 'square', .12]],
    about: [[0, .07, 700, 1100, 'sine', .3], [.07, .08, 1100, 900, 'sine', .22]],
    works: [[0, .05, 523, 523, 'square', .1], [.05, .05, 659, 659, 'square', .1], [.1, .1, 784, 784, 'square', .1]],
    workflow: [[0, .035, 220, 220, 'square', .14], [.07, .05, 330, 330, 'square', .14]],
    contact: [[0, .08, 880, 880, 'sine', .3], [.08, .18, 1175, 1175, 'sine', .28]]
  };
  function bunyi(p) {
    if (mati) return;
    ctx = ctx || new AC(); if (ctx.state === 'suspended') ctx.resume();
    (S[p] || S.index).forEach(function (n) {
      var t = ctx.currentTime + n[0], o = ctx.createOscillator(), g = ctx.createGain();
      o.type = n[4]; o.frequency.setValueAtTime(n[2], t); o.frequency.linearRampToValueAtTime(n[3], t + n[1]);
      g.gain.setValueAtTime(n[5], t); g.gain.exponentialRampToValueAtTime(.001, t + n[1]);
      o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + n[1]);
    });
  }
  var tools = document.querySelector('header.nav .tools'), tombol;
  var ikon = function () {
    tombol.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/>' +
      (mati ? '<path d="m16 9 6 6M22 9l-6 6"/>' : '<path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>') + '</svg>';
    tombol.setAttribute('aria-label', mati ? 'Nyalakan suara' : 'Matikan suara');
    tombol.setAttribute('aria-pressed', mati);
  };
  if (tools) {
    tombol = document.createElement('button'); tombol.type = 'button'; tombol.className = 'round snd';
    tools.insertBefore(tombol, tools.firstChild); ikon();
  }
  // capture di window: tetap kedengeran walau dock menghentikan event-nya
  addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('a,button,[role=button],.photo-card,.phone,.card');
    if (!el) return;
    if (el === tombol) { mati = !mati; try { localStorage.setItem('mute', mati ? '1' : '0'); } catch (x) {} ikon(); }
    var d = el.closest('[data-p]');
    bunyi(d ? d.dataset.p : window.page);
  }, true);
})();
