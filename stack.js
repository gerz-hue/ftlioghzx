/* Tech Stack (About) */
(function () {
  var host = document.querySelector('main[data-page=about]'); if (!host) return;
  var ICONS = ["<svg viewBox=\"0 0 24 24\" class=\"fi\"><path d=\"M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z\"/></svg>", "<svg viewBox=\"0 0 24 24\" class=\"fi\"><path d=\"M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z\"/></svg>", "<svg viewBox=\"0 0 24 24\" class=\"fi\"><path d=\"M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z\"/></svg>", "<svg viewBox=\"0 0 24 24\" class=\"ln\"><path d=\"M3 4h18v16H3zM7 9l3 3-3 3M12 15h5\"/></svg>", "<svg viewBox=\"0 0 24 24\" class=\"fi\"><path d=\"m12.9288 4.2939 3.7997 2.1929c.1366.077.1415.2905 0 .3675l-4.515 2.6076a.4192.4192 0 0 1-.4246 0L7.274 6.8543c-.139-.0745-.1415-.293 0-.3675l3.7972-2.193V0L1.3758 5.5977V16.793l3.7177-2.1456v-4.3858c-.0025-.1565.1813-.2682.318-.1838l4.5148 2.6076a.4252.4252 0 0 1 .2136.3676v5.2127c.0025.1565-.1813.2682-.3179.1838l-3.7996-2.1929-3.7178 2.1457L12 24l9.6954-5.5977-3.7178-2.1457-3.7996 2.1929c-.1341.082-.3229-.0248-.3179-.1838V13.053c0-.1565.087-.2956.2136-.3676l4.5149-2.6076c.134-.082.3228.0224.3179.1838v4.3858l3.7177 2.1456V5.5977L12.9288 0Z\"/></svg>", "<svg viewBox=\"0 0 24 24\" class=\"ln\"><path d=\"M12 3 4 7v10l8 4 8-4V7zM4 7l8 4 8-4M12 11v10\"/></svg>", "<svg viewBox=\"0 0 24 24\" class=\"ln\"><path d=\"M7 8h10a5 5 0 0 1 4 7c-1 3-3 2-5 0H8c-2 2-4 3-5 0a5 5 0 0 1 4-7zM8 10v4M6 12h4M16 11h.01M18 13h.01\"/></svg>", "<svg viewBox=\"0 0 24 24\" class=\"fi\"><path d=\"M18.4395 5.5586c-.675 1.1664-1.352 2.3318-2.0274 3.498-.0366-.0155-.0742-.0286-.1113-.043-1.8249-.6957-3.484-.8-4.42-.787-1.8551.0185-3.3544.4643-4.2597.8203-.084-.1494-1.7526-3.021-2.0215-3.4864a1.1451 1.1451 0 0 0-.1406-.1914c-.3312-.364-.9054-.4859-1.379-.203-.475.282-.7136.9361-.3886 1.5019 1.9466 3.3696-.0966-.2158 1.9473 3.3593.0172.031-.4946.2642-1.3926 1.0177C2.8987 12.176.452 14.772 0 18.9902h24c-.119-1.1108-.3686-2.099-.7461-3.0683-.7438-1.9118-1.8435-3.2928-2.7402-4.1836a12.1048 12.1048 0 0 0-2.1309-1.6875c.6594-1.122 1.312-2.2559 1.9649-3.3848.2077-.3615.1886-.7956-.0079-1.1191a1.1001 1.1001 0 0 0-.8515-.5332c-.5225-.0536-.9392.3128-1.0488.5449zm-.0391 8.461c.3944.5926.324 1.3306-.1563 1.6503-.4799.3197-1.188.0985-1.582-.4941-.3944-.5927-.324-1.3307.1563-1.6504.4727-.315 1.1812-.1086 1.582.4941zM7.207 13.5273c.4803.3197.5506 1.0577.1563 1.6504-.394.5926-1.1038.8138-1.584.4941-.48-.3197-.5503-1.0577-.1563-1.6504.4008-.6021 1.1087-.8106 1.584-.4941z\"/></svg>", "<svg viewBox=\"0 0 24 24\" class=\"fi\"><path d=\"M9.5598.683c-1.096.244-2.1812.5831-3.1983 1.0951.023.8981.081 1.7582.199 2.6323-.395.253-.81.47-1.178.766-.375.288-.7581.564-1.0971.9011-.6781-.448-1.3962-.869-2.1352-1.2411C1.3532 5.6934.608 6.6186 0 7.6546c.458.7411.936 1.4352 1.4521 2.0942h.014v6.3565c.012 0 .023 0 .035.003l3.8963.376c.204.02.364.184.378.3891l.12 1.7201 3.3994.242.234-1.587c.03-.206.207-.358.415-.358h4.1114c.208 0 .385.152.415.358l.234 1.587 3.3993-.242.12-1.72a.4196.4196 0 01.378-.3891l3.8954-.376c.012 0 .023-.003.035-.003v-.5071h.002V9.7498h.014c.516-.659.994-1.3531 1.4521-2.0942-.608-1.036-1.3541-1.9611-2.1512-2.8192-.739.372-1.4571.793-2.1352 1.2411-.339-.337-.721-.613-1.096-.901-.369-.296-.7841-.5131-1.1781-.7661.117-.8741.175-1.7342.199-2.6323-1.0171-.512-2.1012-.851-3.1983-1.095-.438.736-.838 1.533-1.1871 2.3121-.414-.069-.829-.094-1.2461-.099h-.016c-.417.005-.832.03-1.2461.099-.349-.779-.749-1.576-1.1881-2.3121l.001-.001zM6.4765 9.9889c1.2971 0 2.3492 1.0511 2.3492 2.3482s-1.052 2.3482-2.3492 2.3482c-1.296 0-2.3482-1.051-2.3482-2.3482 0-1.297 1.0511-2.3482 2.3482-2.3482zm11.049 0c1.296 0 2.3482 1.0511 2.3482 2.3482s-1.0511 2.3482-2.3482 2.3482-2.3492-1.051-2.3492-2.3482c0-1.297 1.051-2.3482 2.3492-2.3482zm-10.824.9301c-.861 0-1.559.698-1.559 1.5591s.698 1.5582 1.559 1.5582c.8611 0 1.5592-.698 1.5592-1.5582 0-.86-.697-1.559-1.5591-1.559zm10.598 0c-.8611 0-1.5582.698-1.5582 1.5591s.697 1.5582 1.5581 1.5582c.8611 0 1.5592-.698 1.5592-1.5582 0-.86-.697-1.559-1.5592-1.559zm-5.2985.453c.417 0 .757.308.757.6871v2.1622c0 .379-.339.687-.757.687s-.756-.308-.756-.687V12.059c0-.379.339-.687.756-.687zM1.4601 16.9464c.002.377.006.789.006.871 0 3.7014 4.6944 5.4795 10.5269 5.5005h.014c5.8325-.02 10.5259-1.7991 10.5259-5.5004 0-.084.005-.495.007-.871l-3.5023.338-.121 1.729a.421.421 0 01-.389.3901l-4.1814.296a.4203.4203 0 01-.415-.358l-.238-1.6141h-3.3863l-.238 1.6141a.4192.4192 0 01-.4451.357l-4.1513-.296c-.208-.015-.375-.181-.389-.389l-.12-1.7292-3.5044-.337z\"/></svg>", "<svg viewBox=\"0 0 24 24\" class=\"fi\"><path d=\"M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12\"/></svg>", "<svg viewBox=\"0 0 24 24\" class=\"ln\"><path d=\"M8 3C4 3 7 12 3 12c4 0 1 9 5 9M16 3c4 0 1 9 5 9-4 0-1 9-5 9\"/></svg>"];
  var ID = {"Game data": "Data game", "Web structure": "Struktur web", "Automation": "Otomatisasi", "Web logic": "Logika web", "Phone terminal": "Terminal di HP", "Game text": "Teks game", "Asset tools": "Olah aset", "APK editing": "Edit APK", "Code hosting": "Simpan kode"};
  var list = [['HTML & CSS','Web structure'],['Python','Automation'],['JavaScript','Web logic'],['Termux','Phone terminal'],['Unity','Game text'],['UnityPy','Asset tools'],['RPG Maker','Game text'],['MT Manager','APK editing'],['Godot','Game text'],['GitHub','Code hosting'],['JSON','Game data']];
  var s = document.createElement('div'); s.className = 'ts';
  s.innerHTML = '<h2>Tech <span>stack</span></h2><p data-en="Tools I use, all on a phone." data-id="Alat yang gw pakai, semua dari HP.">Tools I use, all on a phone.</p><div class="net"><svg></svg><div class="tschip">&lt;/&gt;<b>TECH<br>STACK</b></div><div class="grid">' + list.map(function (t, i) { return '<div class="it"><em>' + ICONS[i] + '</em><b>' + t[0] + '</b><small data-en="' + t[1] + '" data-id="' + ID[t[1]] + '">' + t[1] + '</small></div>'; }).join('') + '</div></div>';
  host.append(s);
  var st = document.createElement('style'); st.textContent = `
.ts{padding:110px 16px 130px;text-align:center;color:#fff} .ts h2{margin:0;font-size:38px;text-transform:uppercase} .ts h2 span{font-family:"GZ Outline",system-ui} .ts>p{color:#888;margin:6px 0 24px}
.ts .net{position:relative} .ts .net>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible} .ts .net path{fill:none;stroke:#555;stroke-width:1.5} .ts .net path.f{stroke:#fff;stroke-dasharray:14 400;animation:flow 2.6s linear infinite} @keyframes flow{from{stroke-dashoffset:414}to{stroke-dashoffset:0}}
.ts .tschip{position:relative;width:88px;height:88px;margin:0 auto 26px;border:1px solid #888;border-radius:20px;background:#101010;display:flex;flex-direction:column;align-items:center;justify-content:center;font:700 16px monospace;box-shadow:0 0 34px #fff3} .ts .tschip b{font-size:11px;margin-top:4px}
.ts .grid{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:14px 44px} .ts .it{text-align:left;background:#121212;border:1px solid #333;border-radius:16px;padding:12px;transition:.6s cubic-bezier(.22,1,.36,1);opacity:0;translate:-30px 0} .ts .it:nth-child(even){translate:30px 0} .ts .it.in{opacity:1;translate:0 0}
.ts .it em{display:flex;width:32px;height:32px;align-items:center;justify-content:center;border-radius:8px;background:#fff;color:#000;font:900 14px system-ui;margin-bottom:8px} .ts .it em svg{width:18px;height:18px} .ts .it em .fi,.ts .it em .fi path{fill:#000;stroke:none} .ts .it em .ln,.ts .it em .ln path{stroke-width:2.2;stroke:#000;fill:none} .ts .it em .ln{fill:none;stroke:#000;stroke-width:2;stroke-linecap:round;stroke-linejoin:round} .ts .it b{display:block;font-size:14px} .ts .it small{color:#888;font-size:11px}`;
  document.head.appendChild(st);
  var net = s.querySelector('.net'), svg = net.firstChild, items = [].slice.call(s.querySelectorAll('.it'));
  var lit = [];
  function wire() {
    if (!net.offsetWidth) return; var mid = net.offsetWidth / 2, g = net.querySelector('.grid').offsetTop;
    svg.innerHTML = items.map(function (c, i) { var y = g + c.offsetTop + c.offsetHeight / 2, left = i % 2 === 0, x = left ? c.offsetLeft + c.offsetWidth : c.offsetLeft, o = left ? -1 : 1, lane = mid + o * (4 + Math.floor(i / 2) * 3);
      var d = 'M' + mid + ' 88 V96 H' + lane + ' V' + (y - 10) + ' Q' + lane + ' ' + y + ' ' + (lane + o * 8) + ' ' + y + ' H' + x;
      if (i === items.length - 1 && items.length % 2) d = 'M' + mid + ' 88 V' + (g + c.offsetTop);
      return '<g data-i="' + i + '" class="' + (lit[i] || '') + '"><path pathLength="1" d="' + d + '"/><path class="f" style="animation-delay:' + (-i * .37) + 's" d="' + d + '"/></g>'; }).join('');
  }
  addEventListener('resize', wire); addEventListener('route', function () { setTimeout(wire, 200); }); setTimeout(wire, 100);
  // panjang kabel = posisi scroll, jadi gak pake nunggu
  function ikut() {
    if (!net.offsetWidth) return;
    var tr = innerHeight * .88, mentok = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
    items.forEach(function (c, i) {
      var g = svg.querySelector('g[data-i="' + i + '"]'); if (!g) return;
      var y = net.getBoundingClientRect().top + net.querySelector('.grid').offsetTop + c.offsetTop;
      var p = mentok ? 1 : Math.max(0, Math.min(1, (tr - y) / 90));
      lit[i] = p >= 1 ? 'on' : ''; g.setAttribute('class', lit[i]);
      g.firstChild.style.strokeDashoffset = 1 - p;
      c.classList.toggle('in', p >= 1);
    });
  }
  addEventListener('scroll', ikut, { passive: true });
  var w0 = wire; wire = function () { w0(); ikut(); };
})();

/* Works: daftar buka-tutup */
(function () {
  var box = document.querySelector('.works'); if (!box) return;
  var wk = document.createElement('div'); wk.className = 'wk';
  [].forEach.call(box.querySelectorAll(':scope>.card'), function (c, n) {
    var it = document.createElement('article'), head = document.createElement('button'), pan = document.createElement('div'), isi = document.createElement('div');
    head.type = 'button'; head.className = 'kep'; head.setAttribute('aria-expanded', 'false');
    pan.className = 'pan';
    var salin = function (q) {
      var e = c.querySelector(q); if (!e) return null;
      var x = e.cloneNode(true);
      [x].concat([].slice.call(x.querySelectorAll('*'))).forEach(function (y) { y.removeAttribute('style'); });
      return x;
    };
    var num = document.createElement('i'); num.textContent = ('0' + (n + 1)).slice(-2);
    head.append(num, salin('h2,h3'), document.createElement('b'));
    ['.art', 'p', '.chips', 'a.btn'].forEach(function (q) { var x = salin(q); if (!x) return; if (q === '.art') x.className = 'shot'; isi.appendChild(x); });
    pan.appendChild(isi); it.append(head, pan); wk.appendChild(it);
  });
  var buka = function (it, ya) {
    it.classList.toggle('on', ya);
    it.firstChild.setAttribute('aria-expanded', ya);
    it.lastChild.inert = !ya;
  };
  [].forEach.call(wk.children, function (it, n) { buka(it, n === 0); });
  wk.addEventListener('click', function (e) {
    var img = e.target.closest('.shot img'); if (img) return img.classList.toggle('warna');
    var head = e.target.closest('.kep'); if (!head) return;
    var it = head.parentNode, ya = !it.classList.contains('on');
    [].forEach.call(wk.children, function (x) { buka(x, x === it && ya); });
    if (ya) setTimeout(function () {
      var t = it.getBoundingClientRect().top;
      if (t < 70) scrollBy({ top: t - 80, behavior: 'smooth' });
      dispatchEvent(new Event('resize'));
    }, 460);
  });
  box.after(wk); box.style.setProperty('display', 'none', 'important');
  var st = document.createElement('style'); st.textContent = `
.wk{padding:14px 0 50px;border-bottom:1px solid var(--line,#333)}
.wk article{border-top:1px solid var(--line,#333);transition:background .3s,color .3s}
.wk article.on{border-radius:18px}
.wk .kep{display:flex;width:100%;align-items:center;gap:12px;padding:20px 12px;background:none;border:0;color:inherit;text-align:left;cursor:pointer;font:inherit}
.wk .kep i{font:700 11px var(--mono,monospace);font-style:normal;opacity:.5}
.wk .kep h2,.wk .kep h3{flex:1;margin:0;font-size:19px;line-height:1.15;text-transform:uppercase;letter-spacing:-.02em}
.wk .kep b:before{content:"+";font:700 22px/1 system-ui}
.wk article.on .kep b:before{content:"\\2212"}
.wk .pan{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s cubic-bezier(.22,1,.36,1)}
.wk article.on .pan{grid-template-rows:1fr}
.wk .pan>div{overflow:hidden;min-height:0;padding:0 12px}
.wk article.on .pan>div:after{content:"";display:block;height:18px}
.wk article.on{background:var(--fg);color:var(--bg)}
.wk .shot{display:flex;justify-content:center;align-items:center;gap:10px;min-height:150px;margin-bottom:14px;border-radius:14px}
.wk .shot img{width:44%;max-width:150px;height:auto;border-radius:16px;filter:grayscale(1) contrast(1.1);transition:filter .5s;cursor:pointer}
.wk .shot img.warna{filter:none}
.wk .shot svg{width:80px;height:80px}
.wk p{margin:0 0 12px;font-size:14px;line-height:1.5;color:inherit;opacity:.75}
.wk .chips{margin-bottom:14px}
.wk article.on .chip{color:inherit;background:transparent;border-color:currentColor}
.wk article.on .tag,.wk article.on a.btn{background:var(--bg);color:var(--fg)}
.wk a.btn{width:100%;box-sizing:border-box;justify-content:center}`;
  document.head.appendChild(st);
})();
/* teks tambahan ikut tombol EN/ID */
(function () {
  function lang(l) { document.querySelectorAll('.wk [data-id],.ts [data-id]').forEach(function (e) { if (!e.getAttribute('data-en')) e.setAttribute('data-en', e.textContent); e.textContent = e.getAttribute('data-' + l); }); }
  document.querySelectorAll('[data-lang]').forEach(function (b) { b.addEventListener('click', function () { lang(b.getAttribute('data-lang')); }); });
  lang(document.documentElement.lang === 'id' ? 'id' : 'en');
})();
/* label di pojok, screenshot dibagi rata di dalam kotak */
(function () {
  var st = document.createElement('style'); st.textContent = `
.wk .shot{position:relative;overflow:hidden;box-sizing:border-box;flex-wrap:nowrap;padding:46px 14px 14px}
.wk .shot>:not(img):not(svg){position:absolute;top:10px;left:10px;width:auto;height:auto;margin:0}
.wk .shot>img{position:static;flex:0 1 44%;width:44%;min-width:0;margin:0;transform:none;translate:none;rotate:none;scale:1}`;
  document.head.appendChild(st);
})();

(function () {
  var st = document.createElement('style'); st.textContent = `
.ts .net path{stroke:#aaa;stroke-dasharray:1 1;stroke-dashoffset:1;transition:stroke-dashoffset .7s ease-in-out}
.ts .net g.on path{stroke-dashoffset:0}
.ts .net path.f{stroke:#fff;stroke-dasharray:14 400;stroke-dashoffset:414;opacity:0;transition:opacity .3s .7s}
.ts .net g.on path.f{opacity:1}
.ts .it,.ts .it:nth-child(even){translate:0 0;scale:.6;transition:.45s cubic-bezier(.2,1.5,.4,1)}
.ts .it.in{scale:1}`;
  document.head.appendChild(st);
})();

(function () {
  var st = document.createElement('style'); st.textContent = `
.ts .net path{transition:none}
.ts .grid{gap:10px 44px}
.ts .it{display:grid;grid-template-columns:28px 1fr;column-gap:8px;align-items:center;padding:8px;border-radius:12px;transition:.2s}
.ts .it em{grid-row:span 2;width:28px;height:28px;margin:0}
.ts .it em svg{width:15px;height:15px}
.ts .it b{font-size:12px}.ts .it small{font-size:10px}
.ts .it:last-child:nth-child(odd){grid-column:1/-1;justify-self:center;width:calc(50% - 4px)}`;
  document.head.appendChild(st);
})();
