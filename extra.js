(function () {
  var hero = document.querySelector('.hero .wrap');
  if (hero) {
    var giant = document.createElement('div'); giant.className = 'giant'; giant.setAttribute('aria-hidden', 'true');
    var row = 'UNITY • RPG MAKER • GODOT • ';
    giant.innerHTML = '<div>' + row + row + '</div><div>' + row + row + '</div>';
    var phone = document.createElement('div'); phone.className = 'phonebox';
    var shots = [['xy-zip', 'GhAzxy'], ['code-editor', 'GhAzx Code'], ['xy-host', 'GhAzxy Hosting']];
    phone.innerHTML = '<h2>Built on<br>a phone.</h2><div class="fan">' + shots.map(function (s) {
      return '<button type="button" class="phone" aria-label="' + s[1] + '"><img src="img/' + s[0] + '.webp" alt="' + s[1] + '" loading="lazy"></button>';
    }).join('') + '</div><p></p>';
    var at = hero.querySelector('.codebox');
    hero.insertBefore(giant, at); hero.insertBefore(phone, at);
    var phones = Array.prototype.slice.call(phone.querySelectorAll('.phone')), label = phone.querySelector('p'), front = 1, open = false;
    // left, front, right: the tapped phone swaps to the front
    var place = function () {
      phones.forEach(function (el, n) {
        var pos = (n - front + 4) % 3 - 1;
        el.style.transform = open ? 'translateX(' + pos * 74 + '%) translateY(' + Math.abs(pos) * 34 + 'px) rotate(' + pos * 13 + 'deg) scale(' + (pos ? .84 : 1) + ')' : 'scale(.9)';
        el.style.zIndex = pos ? 1 : 2;
      });
      label.textContent = shots[front][1];
    };
    phones.forEach(function (el, n) { el.addEventListener('click', function () { front = n; place(); }); });
    place();
    new IntersectionObserver(function (list) { open = list[0].isIntersecting; place(); }, { threshold: .45 }).observe(phone.querySelector('.fan'));
    var head = phone.querySelector('h2');
    var say = function (lang) { head.innerHTML = lang === 'id' ? 'Dibuat dari<br>HP.' : 'Built on<br>a phone.'; };
    say(document.documentElement.lang === 'id' && document.querySelector('[data-lang="id"].on') ? 'id' : 'en');
    document.querySelectorAll('[data-lang]').forEach(function (btn) { btn.addEventListener('click', function () { say(btn.dataset.lang); }); });
    var slide = function () {
      var y = giant.getBoundingClientRect().top;
      giant.children[0].style.transform = 'translateX(' + (y * .6 - 420) + 'px)';
      giant.children[1].style.transform = 'translateX(' + (-y * .6 - 180) + 'px)';
    };
    addEventListener('scroll', slide, { passive: true }); slide();
  }
  var works = document.querySelector('.works');
  if (works) {
    var cards = Array.prototype.slice.call(works.querySelectorAll(':scope > .card'));
    var head = works.querySelector('.tlhead'); if (head) head.remove();
    works.classList.remove('tlx'); works.classList.add('flow');
    cards.forEach(function (c) { c.classList.remove('rv', 'r', 'in'); c.style.transitionDelay = ''; });
    var dots = document.createElement('div'); dots.className = 'dots'; dots.innerHTML = cards.map(function () { return '<i></i>'; }).join('');
    works.after(dots);
    var turn = function () {
      var mid = works.getBoundingClientRect().left + works.clientWidth / 2, best = 0, near = 9;
      cards.forEach(function (c, n) {
        var w = c.offsetWidth, k = (works.getBoundingClientRect().left + c.offsetLeft - works.offsetLeft - works.scrollLeft + w / 2 - mid) / w;
        var a = Math.min(1, Math.abs(k)), s = Math.max(-1, Math.min(1, k));
        c.style.transform = 'translateX(' + (-s * 26) + 'px) rotateY(' + (-s * 38) + 'deg) scale(' + (1 - a * .16) + ')';
        c.style.opacity = 1 - a * .45; c.style.zIndex = String(10 - Math.round(a * 5));
        if (Math.abs(k) < near) { near = Math.abs(k); best = n; }
      });
      Array.prototype.forEach.call(dots.children, function (d, n) { d.classList.toggle('on', n === best); });
    };
    works.addEventListener('scroll', turn, { passive: true }); addEventListener('resize', turn); turn();
  }
})();
