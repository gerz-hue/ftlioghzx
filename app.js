/* pindah halaman: isi langsung tampil */
var navIn=false;
function diLayar(el){return navIn&&el.getBoundingClientRect().top<innerHeight}
/* alamat lama .html dirapikan */
if(/ghzxsx\.my\.id$/.test(location.hostname)&&/\.html$/.test(location.pathname))history.replaceState(null,'',location.pathname.replace(/(index)?\.html$/,'')+location.search+location.hash);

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
  var rvEls = Array.prototype.slice.call(document.querySelectorAll('.hero .codebox, .hero .lede, .hero .cta-row, .hero .ticker, .hero .status, #about .card, .work, .step, .head, .contact .card'))
    .filter(function (el) { return !diLayar(el); });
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
    var rz; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { if (PW === Math.round(window.innerWidth * dpr) && PH === Math.round(window.innerHeight * dpr)) return; seed(); paint(0); }, 200); });
  }
})();


(function(){
if(!document.getElementById('kstage'))return;
const S=document.getElementById('kstage'),K=document.getElementById('key'),C=document.getElementById('chain');
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* tebal: tumpukan lapisan */
for(let z=-1.5;z<=1.5;z+=1){const e=document.createElement('i');e.className='slab';e.style.transform=`translateZ(${z}px)`;e.style.background=`hsl(0 0% ${38+Math.abs(z)*8}%)`;K.prepend(e)}
const glares=[...K.querySelectorAll('.kface')].map(f=>{const g=document.createElement('i');g.className='glare';f.appendChild(g);return g});
const L=108,TOP=30,W=190;let x,y,vx=0,vy=0,rz=0,ry=0,rx=0,vr=0,spin=0,drag=null,ax;
function init(){ax=S.clientWidth/2;x=ax+70;y=TOP+L-25}
init();addEventListener('resize',init);
function drop(){x=ax+110;y=TOP-260;vx=-2;vy=0}
if(document.getElementById('intro')){y=-900;addEventListener('introdone',drop,{once:true})}else if(!still)drop();
K.addEventListener('pointerdown',e=>{K.setPointerCapture(e.pointerId);const r=S.getBoundingClientRect();
 drag={dx:e.clientX-r.left-x,dy:e.clientY-r.top-y,px:e.clientX};vr=0});
K.addEventListener('pointermove',e=>{if(!drag)return;const r=S.getBoundingClientRect();
 const nx=e.clientX-r.left-drag.dx,ny=e.clientY-r.top-drag.dy;vx=(nx-x)*.7;vy=(ny-y)*.7;x=nx;y=ny;
 const d=e.clientX-drag.px;drag.px=e.clientX;spin+=d*.8;vr=d*1.1});
const up=()=>drag=null;K.addEventListener('pointerup',up);K.addEventListener('pointercancel',up);
let last=0,acc=0,time=0;
function step(){time+=.016;
 if(!drag){const dx=x-ax,dy=y-TOP,d=Math.hypot(dx,dy)||1;
  if(d>L&&y>-800){const f=(d-L)*.045;vx-=dx/d*f;vy-=dy/d*f}
  if(y>-800)vy+=.7;vx*=.975;vy*=.95;x+=vx;y+=vy;
  spin+=vr;vr*=.97;if(Math.abs(vr)<3){const t=Math.round(spin/360)*360;vr+=(t-spin)*.006;vr*=.96}}
 const want=Math.max(-70,Math.min(70,Math.atan2(ax-x,y-TOP)*57.3));rz+=(want-rz)*.18;
 const idle=still?0:Math.sin(time*1.1)*10;
 ry+=(spin+idle+vx*2-ry)*.25;rx+=(Math.max(-25,Math.min(25,-vy*2.2))+(still?0:4+Math.sin(time*.8)*4)-rx)*.12;
}
function rope(cx,cy){
 const sag=Math.max(0,L-30-Math.hypot(cx-ax,cy-TOP)),p=`M${ax} ${TOP} Q${(ax+cx)/2+sag*.6} ${(TOP+cy)/2+sag*.5} ${cx} ${cy}`;
 return `<g fill="none"><path d="${p}" stroke="#000" stroke-opacity=".45" stroke-width="32" transform="translate(4 6)"/><path d="${p}" stroke="#888" stroke-width="31"/><path id="strap" d="${p}" stroke="#171717" stroke-width="28"/><path d="${p}" stroke="#fff" stroke-opacity=".35" stroke-width="22" stroke-dasharray="1 5"/><path d="${p}" stroke="#171717" stroke-width="18"/><text font-family="monospace" font-size="13" font-weight="700" letter-spacing="4" fill="#fff"><textPath href="#strap" startOffset="16" dominant-baseline="central">GHAZX • GHAZX • GHAZX</textPath></text></g>`}
function metal(cx,cy,r){return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#555" stroke-width="5"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#d9d9d9" stroke-width="3"/><circle cx="${cx-1}" cy="${cy-1}" r="${r}" fill="none" stroke="#fff" stroke-width="1" stroke-dasharray="${r*1.6} 99" stroke-dashoffset="${-r*3}"/>`}
function draw(t){if(!S.offsetParent){last=t;requestAnimationFrame(draw);return}acc+=Math.min(50,t-last);last=t;while(acc>16){step();acc-=16}
 K.style.transform=`translate(${x-W/2}px,${y}px) perspective(800px) rotateZ(${rz}deg) rotateX(${rx}deg) rotateY(${ry}deg)`;
 const a=rz*Math.PI/180,c=Math.cos(rx*Math.PI/180),hx=x-18*c*Math.sin(a),hy=y+18*c*Math.cos(a),ex=hx+16*Math.sin(a),ey=hy-16*Math.cos(a);
 const g=((ry%180)+180)%180;glares.forEach(e=>e.style.backgroundPosition=`${(g/180*300-100).toFixed(0)}% 0`);
 const kx=ex+22*Math.sin(a),ky=ey-22*Math.cos(a),deg=rz.toFixed(1);
 C.innerHTML=rope(kx,ky)+`<rect x="${ax-30}" y="${TOP-9}" width="60" height="16" rx="8" fill="#d9d9d9" stroke="#555"/><rect x="${ax-22}" y="${TOP-5}" width="44" height="3" rx="1.5" fill="#fff"/><circle cx="${ax}" cy="${TOP+1}" r="3" fill="#555"/>`+`<g transform="translate(${kx} ${ky}) rotate(${deg})"><rect x="-13" y="-7" width="26" height="16" rx="4" fill="#cfcfcf" stroke="#555"/><rect x="-9" y="-4" width="18" height="3" rx="1.5" fill="#fff"/><rect x="-5" y="9" width="10" height="9" rx="3" fill="#aaa" stroke="#555"/></g>`+metal((hx+ex)/2,(hy+ey)/2,10);
 requestAnimationFrame(draw)}
requestAnimationFrame(t=>{last=t;draw(t)});
})();
/* smooth menu close + page transitions */
(function(){
  var menu=document.getElementById('menu'),mb=document.getElementById('menuBtn'),busy=false;
  function close(done){
    if(menu.hidden){if(done)done();return;}
    menu.classList.add('closing');
    setTimeout(function(){menu.hidden=true;menu.classList.remove('closing');mb.setAttribute('aria-expanded','false');document.body.style.overflow='';if(done)done();else mb.focus({preventScroll:true});},340);
  }
  document.addEventListener('click',function(e){
    if(e.target.closest('#menuClose')){e.stopPropagation();e.preventDefault();close();return;}
    var a=e.target.closest('a[href]');
    if(!a||a.target==='_blank'||e.ctrlKey||e.metaKey||e.shiftKey)return;
    var url=a.getAttribute('href');
    if(!/^(\.\/|about|works|workflow|contact)$/.test(url))return;
    e.preventDefault();e.stopPropagation();
    if(busy)return;
    if(a.getAttribute('aria-current')){close();return;}
    busy=true;
    close(function(){busy=false;if(window.go)go(url);else location.href=url;});
  },true);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!menu.hidden){e.stopPropagation();close();}},true);
  window.addEventListener('pageshow',function(){busy=false;document.body.classList.remove('leaving');});
})();

/* efek teks & cahaya */
(function(){
  var still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function words(){
    document.querySelectorAll('.lede,.sec-lede').forEach(function(el){
      var t=el.textContent.trim().split(/\s+/);el.textContent='';
      t.forEach(function(w,i){var s=document.createElement('span');s.className='wd';s.textContent=w;s.style.animationDelay=(.25+i*.045)+'s';el.appendChild(s);el.appendChild(document.createTextNode(' '));});
    });
  }
  function mark(){
    document.querySelectorAll('.h-big').forEach(function(el){
      var t=el.textContent.trim().split(' '),last=t.pop(),s=document.createElement('span');
      s.className='mk';s.textContent=last;el.textContent=t.length?t.join(' ')+' ':'';el.appendChild(s);el.classList.add('fx-blur');
    });
  }
  function scramble(){
    var n=document.querySelector('.stage .name');if(!n)return;
    var txt=n.textContent,set='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&',f=0;
    var iv=setInterval(function(){
      f++;n.textContent=txt.split('').map(function(c,i){return i<(f-6)/4?c:set[Math.random()*set.length|0];}).join('');
      if((f-6)/4>=txt.length){n.textContent=txt;clearInterval(iv);}
    },45);
  }
  if(!still){words();mark();if(!navIn)scramble();
    document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){words();mark();});});}
  document.querySelectorAll('.card').forEach(function(c){
    var g=document.createElement('i');g.className='glow';g.setAttribute('aria-hidden','true');
    if(c.parentNode.matches('.steps'))c.style.position='';c.appendChild(g);
    function move(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px');c.classList.add('lit');}
    function off(){c.classList.remove('lit');}
    c.addEventListener('pointermove',move);c.addEventListener('pointerdown',move);
    c.addEventListener('pointerleave',off);c.addEventListener('pointerup',off);c.addEventListener('pointercancel',off);
  });
  var p=document.createElement('div');p.id='prog';document.body.appendChild(p);
  function prog(){var m=document.documentElement.scrollHeight-innerHeight;p.style.transform='scaleX('+(m>0?scrollY/m:0)+')';}
  addEventListener('scroll',prog,{passive:true});prog();
})();

/* intro */
(function(){
  var el=document.getElementById('intro');
  function ready(){document.body.classList.add('ready');dispatchEvent(new Event('introdone'));}
  if(!el){ready();return;}
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var word=el.querySelector('.word'),bar=el.querySelector('.bar i'),num=el.querySelector('small');
  'Portfolio'.split('').forEach(function(c,i){var s=document.createElement('span');s.textContent=c;if(i>3)s.className='it';
    s.style.setProperty('--x',((Math.random()-.5)*220)+'px');s.style.setProperty('--y',((Math.random()-.5)*320)+'px');s.style.setProperty('--r',((Math.random()-.5)*180)+'deg');s.style.animationDelay=(i*.07)+'s';word.appendChild(s);});
  ['JS','PY','HTML','CSS'].forEach(function(t,i){var s=document.createElement('b');var c=document.createElement('u');for(var f=0;f<9;f++){var q=document.createElement('em');if(f===8)q.innerHTML=["<svg viewBox=\"0 0 24 24\"><path d=\"M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z\"/></svg>", "<svg viewBox=\"0 0 24 24\"><path d=\"M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z\"/></svg>", "<svg viewBox=\"0 0 24 24\"><path d=\"M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z\"/></svg>", "<svg viewBox=\"0 0 24 24\"><path d=\"M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z\"/></svg>"][i];c.appendChild(q)}s.appendChild(c);s.className='tile t'+i;el.appendChild(s);});
  document.body.style.overflow='hidden';
  var dur=still?300:2600,t0=performance.now();
  (function tick(t){
    var p=Math.min(1,Math.max(0,(t-t0)/dur));bar.style.transform='scaleX('+p+')';num.textContent=Math.round(p*100)+'%';
    if(p<1)return requestAnimationFrame(tick);
    el.classList.add('out');document.body.style.overflow='';
    try{sessionStorage.setItem('intro','1')}catch(e){}
    setTimeout(ready,350);setTimeout(function(){el.remove()},900);
  })(t0);
})();
;(function(){
var cur=window.page||'index';
var items=[['index','./','i-web','Home'],['about','about','i-hand','About'],['works','works','i-code','Works'],['workflow','workflow','i-term','Workflow'],['contact','contact','i-send','Contact']];
var r=document.createElement('nav');r.className='rail';
r.innerHTML='<a class="logo2" href="./"><img src="img/g-putih.png" alt="G"></a><i class="dot"></i>'+items.map(function(a){return '<a data-p="'+a[0]+'" href="'+a[1]+'" aria-label="'+a[3]+'"><svg class="i"><use href="#'+a[2]+'"/></svg></a>'}).join('')+'<a class="wa" href="https://t.me/rinesx" aria-label="Telegram"><svg class="i"><use href="#i-send"/></svg></a>';
document.body.appendChild(r);
var dot=r.querySelector('.dot'),main=document.querySelector('main');
function on(a,tip){r.querySelectorAll('a').forEach(function(x){x.classList.toggle('on',x===a);var t=x.querySelector('.tip');if(t)t.remove()});dot.style.transform='translateX('+a.offsetLeft+'px)';
 if(tip){var s=document.createElement('span');s.className='tip';s.textContent=a.getAttribute('aria-label');a.appendChild(s);setTimeout(function(){s.style.opacity=0},1300)}}
var me=r.querySelector('[data-p="'+cur+'"]');if(me){dot.style.transition='none';on(me,true);dot.offsetHeight;dot.style.transition=''}
r.addEventListener('click',function(e){var a=e.target.closest('a[data-p]');if(!a)return;e.preventDefault();e.stopPropagation();on(a,true);if(window.go)go(a.getAttribute('href'));else location.href=a.getAttribute('href')},true);
r.querySelector('.logo2').addEventListener('click',function(e){if(window.go){e.preventDefault();e.stopPropagation();go('./')}});
addEventListener('route',function(e){var a=r.querySelector('[data-p="'+e.detail+'"]');if(a&&!a.classList.contains('on'))on(a,true);r.classList.remove('hide');document.body.classList.remove('wide','down')});
var last=scrollY;addEventListener('scroll',function(){var y=scrollY;if(Math.abs(y-last)<6)return;var h=y>last&&y>80;r.classList.toggle('hide',h);document.body.classList.toggle('wide',h);last=y},{passive:true});
})();
