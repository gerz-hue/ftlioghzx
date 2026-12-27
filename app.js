
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;
  var yr = document.getElementById('yr'); if (yr) yr.textContent = new Date().getFullYear();

  /* theme */
  function setTheme(t) { root.setAttribute('data-theme', t); try { localStorage.setItem('ghazx-theme', t); } catch (e) {} }
  var st = null; try { st = localStorage.getItem('ghazx-theme'); } catch (e) {}
  if (st === 'light') root.setAttribute('data-theme', 'light');
  document.getElementById('themeBtn').addEventListener('click', function () { setTheme(root.getAttribute('data-theme') === 'light' ? 'dark' : 'light'); });

  /* language */
  var els = Array.prototype.slice.call(document.querySelectorAll('[data-id]'));
  els.forEach(function (e) { e.setAttribute('data-en', e.textContent); });
  var btns = Array.prototype.slice.call(document.querySelectorAll('[data-lang]'));
  var todayEl = document.getElementById('today');
  function setDate(l) {
    if (!todayEl) return;
    try { todayEl.textContent = new Date().toLocaleDateString(l === 'id' ? 'id-ID' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).toUpperCase(); }
    catch (e) { todayEl.textContent = String(new Date().getFullYear()); }
  }
  function setLang(l) {
    els.forEach(function (e) { e.textContent = e.getAttribute(l === 'id' ? 'data-id' : 'data-en'); });
    btns.forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-lang') === l); });
    root.lang = l; setDate(l); refitPills();
    try { localStorage.setItem('ghazx-lang', l); } catch (e) {}
  }
  btns.forEach(function (b) { b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); }); });
  var sl = null; try { sl = localStorage.getItem('ghazx-lang'); } catch (e) {}
  setLang(sl === 'id' ? 'id' : 'en');

  /* menu */
  var menu = document.getElementById('menu'), mb = document.getElementById('menuBtn'), mc = document.getElementById('menuClose');
  function openMenu() { menu.hidden = false; mb.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden'; mc.focus(); }
  function closeMenu() { menu.hidden = true; mb.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; mb.focus(); }
  mb.addEventListener('click', openMenu); mc.addEventListener('click', closeMenu);
  menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { menu.hidden = true; mb.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; }); });
  document.addEventListener('keydown', function (e) {
    if (menu.hidden) return;
    if (e.key === 'Escape') { closeMenu(); return; }
    if (e.key !== 'Tab') return;
    var f = menu.querySelectorAll('button, a[href]'), first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* copy handle */
  var cb = document.getElementById('copyBtn');
  if (cb) cb.addEventListener('click', function () {
    var span = cb.querySelector('span'), id = root.lang === 'id';
    var done = function (ok) {
      span.textContent = ok ? (id ? 'Tersalin!' : 'Copied!') : (id ? 'Gagal menyalin' : 'Copy failed');
      setTimeout(function () { span.textContent = span.getAttribute(id ? 'data-id' : 'data-en'); }, 1600);
    };
    try { navigator.clipboard.writeText(cb.getAttribute('data-copy')).then(function () { done(true); }, function () { done(false); }); } catch (e) { done(false); }
  });

  /* physics pills (Matter.js): gravity, rotation, pile up on the name */
  var M = window.Matter, engine, world, statics = [], bodies = null, SW = 0, SH = 0, topY = 0;
  var stage = document.querySelector('.stage'), nameEl = stage && stage.querySelector('.name');

  function makeShape(el, x, y, ang) {
    var w = el.offsetWidth, h = el.offsetHeight;
    var opt = { restitution: 0.35, friction: 0.5, frictionAir: 0.012, density: 0.002, sleepThreshold: 90 };
    var body = el.classList.contains('round-pf')
      ? M.Bodies.circle(x, y, w / 2, opt)
      : M.Bodies.rectangle(x, y, w, h, Object.assign(opt, { chamfer: { radius: h / 2 } }));
    M.Body.setAngle(body, ang || 0);
    return { el: el, body: body, w: w, h: h, drawn: false };
  }
  function buildStatics() {
    statics.forEach(function (b) { M.Composite.remove(world, b); });
    var sr = stage.getBoundingClientRect(), nr = nameEl.getBoundingClientRect();
    var rg = document.createRange(); rg.selectNodeContents(nameEl);
    var tr = rg.getBoundingClientRect();
    SW = stage.clientWidth; SH = stage.clientHeight;
    var top = nr.top - sr.top + nr.height * 0.1, bottom = nr.bottom - sr.top;
    var st = { isStatic: true, friction: 0.6, restitution: 0.2 };
    statics = [
      M.Bodies.rectangle(SW / 2, bottom + 30, SW + 400, 60, st),
      M.Bodies.rectangle(-30, SH / 2 - 500, 60, SH + 2000, st),
      M.Bodies.rectangle(SW + 30, SH / 2 - 500, 60, SH + 2000, st),
      M.Bodies.rectangle(SW / 2, -280, SW + 400, 60, st),
      M.Bodies.rectangle(tr.left - sr.left + tr.width / 2, (top + bottom) / 2, tr.width * 0.98, bottom - top, st)
    ];
    statics.forEach(function (x) { x.collisionFilter.category = 4; });
    topY = top;
    M.Composite.add(world, statics);
  }
  function draw() {
    bodies.forEach(function (b) {
      var d = b.body;
      if (d.isSleeping && b.drawn) return;
      b.drawn = true;
      b.el.style.transform = 'translate3d(' + (d.position.x - b.w / 2).toFixed(1) + 'px,' + (d.position.y - b.h / 2).toFixed(1) + 'px,0) rotate(' + d.angle.toFixed(3) + 'rad)';
    });
  }
  function refitPills() {
    if (!bodies) return;
    bodies.forEach(function (b) {
      var w = b.el.offsetWidth, h = b.el.offsetHeight;
      if (Math.abs(w - b.w) < 1 && Math.abs(h - b.h) < 1) return;
      var old = b.body, nb = makeShape(b.el, old.position.x, old.position.y, old.angle);
      M.Composite.remove(world, old); M.Composite.add(world, nb.body);
      b.body = nb.body; b.w = nb.w; b.h = nb.h; b.drawn = false;
    });
  }
  function relayout() {
    if (!bodies) return;
    buildStatics(); refitPills();
    bodies.forEach(function (b) {
      var p = b.body.position, nx = Math.min(Math.max(p.x, b.w / 2 + 2), SW - b.w / 2 - 2);
      if (nx !== p.x) M.Body.setPosition(b.body, { x: nx, y: p.y });
      M.Sleeping.set(b.body, false); b.drawn = false;
    });
  }
  function bindDrag(b) {
    var el = b.el, con = null;
    el.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      var r = stage.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top, bd = b.body;
      var dx = px - bd.position.x, dy = py - bd.position.y, c = Math.cos(-bd.angle), sn = Math.sin(-bd.angle);
      M.Sleeping.set(bd, false); bd.collisionFilter.mask = 1; b.ret = false;
      if (b.home) { M.Composite.remove(world, b.home); b.home = null; }
      con = M.Constraint.create({ pointA: { x: px, y: py }, bodyB: bd, pointB: { x: dx * c - dy * sn, y: dx * sn + dy * c }, stiffness: 0.2, damping: 0.1, length: 0 });
      M.Composite.add(world, con); el.classList.add('dragging');
      try { el.setPointerCapture(e.pointerId); } catch (x) {}
    });
    el.addEventListener('pointermove', function (e) {
      if (!con) return;
      var r = stage.getBoundingClientRect();
      con.pointA.x = Math.min(Math.max(e.clientX - r.left, b.w / 2), SW - b.w / 2); con.pointA.y = Math.min(e.clientY - r.top, SH + 140);
      M.Sleeping.set(b.body, false);
    });
    function end() {
      if (!con) return;
      M.Composite.remove(world, con); con = null; el.classList.remove('dragging');
      var bd = b.body; M.Sleeping.set(bd, false);
      if (bd.position.y + b.h / 2 > topY) {
        var hx = Math.min(Math.max(SW * el._hl / 100 + b.w / 2, b.w / 2 + 4), SW - b.w / 2 - 4);
        var hy = Math.max(b.h / 2 + 4, Math.min(SH * el._ht / 100 + b.h / 2, topY - b.h / 2 - 6));
        b.home = M.Constraint.create({ pointA: { x: hx, y: hy }, bodyB: bd, pointB: { x: 0, y: 0 }, stiffness: 0.05, damping: 0.2, length: 0 });
        M.Composite.add(world, b.home);
        b.ret = true; b.rt = 0;
      } else bd.collisionFilter.mask = 0xFFFFFFFF;
    }
    el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
  }
  var running = false, acc = 0, lastT = 0;
  function frame(t) {
    if (!running) return;
    acc += Math.min(t - lastT, 50); lastT = t;
    while (acc >= 16.667) {
      bodies.forEach(function (b) {
        if (b.ret && b.home) {
          var dxh = b.home.pointA.x - b.body.position.x, dyh = b.home.pointA.y - b.body.position.y;
          b.rt = (b.rt || 0) + 1;
          if (dxh * dxh + dyh * dyh < 784 || b.rt > 150) { M.Composite.remove(world, b.home); b.home = null; b.ret = false; b.body.collisionFilter.mask = 0xFFFFFFFF; }
        }
        if (!b.home && b.body.position.y > SH + 400) {
          M.Body.setPosition(b.body, { x: b.w / 2 + 20 + Math.random() * Math.max(1, SW - b.w - 40), y: -b.h });
          M.Body.setVelocity(b.body, { x: 0, y: 0 }); b.body.collisionFilter.mask = 0xFFFFFFFF;
        }
        var v = b.body.velocity, sp = Math.sqrt(v.x * v.x + v.y * v.y);
        if (sp > 40) M.Body.setVelocity(b.body, { x: v.x * 40 / sp, y: v.y * 40 / sp });
      });
      M.Engine.update(engine, 16.667); acc -= 16.667;
    }
    draw();
    requestAnimationFrame(frame);
  }
  function run(on) { if (on && !running) { running = true; lastT = performance.now(); requestAnimationFrame(frame); } else if (!on) running = false; }

  if (M && !reduce && stage) {
    engine = M.Engine.create({ enableSleeping: true }); world = engine.world; engine.gravity.y = 1;
    stage.classList.add('phys');
    buildStatics();
    bodies = [];
    Array.prototype.slice.call(stage.querySelectorAll('.pf')).forEach(function (el, i) {
      el._hl = parseFloat(el.style.left); el._ht = parseFloat(el.style.top);
      el.style.left = '0px'; el.style.top = '0px'; el.style.visibility = 'hidden';
      setTimeout(function () {
        var b = makeShape(el, 0, 0, 0);
        M.Body.setPosition(b.body, { x: b.w / 2 + 8 + Math.random() * Math.max(1, SW - b.w - 16), y: -b.h });
        M.Body.setAngle(b.body, (Math.random() - 0.5) * 1.2);
        M.Body.setAngularVelocity(b.body, (Math.random() - 0.5) * 0.15);
        M.Composite.add(world, b.body); bodies.push(b); bindDrag(b);
        el.style.visibility = 'visible';
      }, 250 + i * 170);
    });
    var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(relayout, 150); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { run(en[0].isIntersecting); }).observe(stage);
    else run(true);
  }

  /* scroll animation: reveal + timeline progress */
  var rvEls = Array.prototype.slice.call(document.querySelectorAll('.hero .codebox, .hero .lede, .hero .cta-row, .hero .ticker, .hero .status, #about .card, .work, .step, .head, .contact .card'));
  rvEls.forEach(function (el) {
    el.classList.add('rv');
    el.style.transitionDelay = (Array.prototype.indexOf.call(el.parentNode.children, el) % 4) * 90 + 'ms';
  });
  var flip = 0, DW = document.documentElement.clientWidth;
  rvEls.forEach(function (el) {
    var r = el.getBoundingClientRect(), off = (r.left + r.width / 2) - DW / 2, right;
    if (Math.abs(off) > DW * 0.12) right = off > 0; else right = (flip++ % 2) === 1;
    if (right) el.classList.add('r');
  });
  if ('IntersectionObserver' in window && !reduce) {
    var rio = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); rio.unobserve(x.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    rvEls.forEach(function (el) { rio.observe(el); });
  } else rvEls.forEach(function (el) { el.classList.add('in'); });

  /* timelines */
  var tls = [], tb = false;
  function tlInit() {
    tls = [];
    [['.steps', true], ['.works', false]].forEach(function (g) {
      var box = document.querySelector(g[0]); if (!box) return;
      var on = g[1] || window.matchMedia('(max-width: 900px)').matches, head = box.querySelector('.tlhead');
      var cards = Array.prototype.slice.call(box.children).filter(function (el) { return el.classList.contains('card'); });
      box.classList.toggle('tlx', on);
      if (!on) { if (head) box.removeChild(head); cards.forEach(function (c) { c.classList.remove('on'); }); box.style.removeProperty('--p'); return; }
      if (!head) { head = document.createElement('i'); head.className = 'tlhead'; head.setAttribute('aria-hidden', 'true'); box.appendChild(head); }
      tls.push({ box: box, cards: cards });
    });
  }
  function tlUpdate() {
    tb = false;
    var trig = window.innerHeight * 0.6;
    tls.forEach(function (st) {
      var r = st.box.getBoundingClientRect();
      st.box.style.setProperty('--p', Math.max(0, Math.min(r.height, trig - r.top)).toFixed(1) + 'px');
      st.cards.forEach(function (c) { c.classList.toggle('on', c.getBoundingClientRect().top + 34 < trig); });
    });
  }
  function tlReq() { if (!tb) { tb = true; requestAnimationFrame(tlUpdate); } }
  tlInit(); tlUpdate();
  window.addEventListener('scroll', tlReq, { passive: true });
  window.addEventListener('resize', function () { tlInit(); tlUpdate(); });

  /* typed code row */
  var cl = document.getElementById('codeline');
  if (cl) {
    var SEG = [['k','const'],['',' '],['f','ghazx'],['',' = '],['k','async'],['',' () => {\n  '],['k','const'],['',' profile = { '],['p','name'],['',': '],['s','"GhAzx"'],['',', '],['p','role'],['',': '],['s','"Game_Translator"'],['',',\n    '],['p','channel'],['',': '],['s','"GhAzxGame"'],['',', '],['p','lang'],['',': '],['s','"Indonesian"'],['',' };\n  '],['k','await'],['',' translate(games).'],['f','to'],['','(profile.lang);\n};']];
    var total = SEG.reduce(function (a, g) { return a + g[1].length; }, 0);
    var esc = function (t) { return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
    var render = function (n) {
      var out = '', left = n;
      for (var i = 0; i < SEG.length && left > 0; i++) {
        var t = SEG[i][1].slice(0, left); left -= t.length;
        out += SEG[i][0] ? '<span class="' + SEG[i][0] + '">' + esc(t) + '</span>' : esc(t);
      }
      return out + '<span class="cur"></span>';
    };
    cl.innerHTML = render(total);
    cl.style.minHeight = cl.offsetHeight + 'px';
    if (!reduce) {
      var cn = 0; cl.innerHTML = render(0);
      setTimeout(function tick() {
        cn = Math.min(total, cn + 2); cl.innerHTML = render(cn);
        if (cn < total) setTimeout(tick, 24);
      }, 900);
    }
  }

  /* soft drifting stars */
  var cv = document.getElementById('stars');
  if (cv && cv.getContext) {
    var cx = cv.getContext('2d'), dpr = Math.min(window.devicePixelRatio || 1, 2), PW = 0, PH = 0, dots = [];
    var seed = function () {
      PW = cv.width = Math.round(window.innerWidth * dpr); PH = cv.height = Math.round(window.innerHeight * dpr);
      dots = []; var n = Math.round(window.innerWidth * window.innerHeight / 16000);
      for (var i = 0; i < n; i++) dots.push({ x: Math.random() * PW, y: Math.random() * PH, r: (Math.random() * 1.2 + 0.4) * dpr, v: (Math.random() * 0.15 + 0.03) * dpr, a: Math.random() * 6.28 });
    };
    var paint = function (t) {
      cx.clearRect(0, 0, PW, PH);
      dots.forEach(function (d) {
        if (!reduce) { d.y -= d.v; if (d.y < -4) d.y = PH + 4; }
        cx.fillStyle = 'rgba(255, 255, 255,' + (0.25 + 0.4 * Math.abs(Math.sin(t / 1600 + d.a))).toFixed(2) + ')';
        cx.beginPath(); cx.arc(d.x, d.y, d.r, 0, 6.2832); cx.fill();
      });
    };
    var loop = function (t) { if (root.getAttribute('data-theme') !== 'light') paint(t); requestAnimationFrame(loop); };
    seed(); paint(0);
    if (!reduce) requestAnimationFrame(loop);
    var rz; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { seed(); paint(0); }, 200); });
  }
})();


(function(){
if(!document.getElementById('kstage'))return;
const S=document.getElementById('kstage'),K=document.getElementById('key'),C=document.getElementById('chain');
const L=90,TOP=8;let x,y,vx=0,vy=0,rz=0,ry=0,vr=0,drag=null,ax;
function init(){ax=S.clientWidth/2;x=ax+70;y=TOP+L-25}
init();addEventListener('resize',init);
K.addEventListener('pointerdown',e=>{K.setPointerCapture(e.pointerId);const r=S.getBoundingClientRect();
 drag={dx:e.clientX-r.left-x,dy:e.clientY-r.top-y,px:e.clientX,sx:e.clientX,sy:e.clientY};vr=0});
K.addEventListener('pointermove',e=>{if(!drag)return;const r=S.getBoundingClientRect();
 const nx=e.clientX-r.left-drag.dx,ny=e.clientY-r.top-drag.dy;vx=(nx-x)*.7;vy=(ny-y)*.7;x=nx;y=ny;
 const d=e.clientX-drag.px;drag.px=e.clientX;ry+=d*.6;vr=d*.9});
const up=()=>drag=null;K.addEventListener('pointerup',up);K.addEventListener('pointercancel',up);
let last=0,acc=0;
function step(){
 if(!drag){const dx=x-ax,dy=y-TOP,d=Math.hypot(dx,dy)||1;
  if(d>L){const f=(d-L)*.045;vx-=dx/d*f;vy-=dy/d*f}
  vy+=.7;vx*=.975;vy*=.95;x+=vx;y+=vy;
  ry+=vr;vr*=.97;if(Math.abs(vr)<3){const t=Math.round(ry/360)*360;vr+=(t-ry)*.006;vr*=.96}}
 const want=Math.max(-70,Math.min(70,Math.atan2(ax-x,y-TOP)*57.3));rz+=(want-rz)*.18;
}
function draw(t){acc+=Math.min(50,t-last);last=t;while(acc>16){step();acc-=16}
 K.style.transform=`translate(${x-95}px,${y}px) rotateZ(${rz}deg) rotateY(${ry}deg)`;
 const a=rz*Math.PI/180,hx=x-18*Math.sin(a),hy=y+18*Math.cos(a);
 const dx=hx-ax,dy=hy-TOP,d=Math.hypot(dx,dy),n=9,ang=Math.atan2(dy,dx)*57.3;
 let s=`<circle cx="${ax}" cy="${TOP}" r="9" fill="none" stroke="currentColor" stroke-width="4"/>`;
 for(let i=0;i<n;i++){const p=(i+.5)/n;s+=`<ellipse cx="${ax+dx*p}" cy="${TOP+dy*p}" rx="${Math.max(7,d/n*.65)}" ry="${i%2?2:5}" transform="rotate(${ang} ${ax+dx*p} ${TOP+dy*p})" fill="none" stroke="currentColor" stroke-width="2.5"/>`}
 C.innerHTML=s;C.parentNode.style.zIndex=2;requestAnimationFrame(draw)}
requestAnimationFrame(t=>{last=t;draw(t)});
})();
