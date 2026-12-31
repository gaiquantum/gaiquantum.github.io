/* © 2026 Lee Hong Jae. 무단 복제·변형·배포 금지 — 홈 상단 시세 띠. 거시지표: market-data 브랜치의 ticker.json, 시세: 구글 Apps Script(_data/tape.yml 의 gas) */
(function () {
  var box = document.querySelector('[data-tape]'); if (!box) return;
  var T = JSON.parse(box.dataset.tape), L = document.documentElement.lang, track = box.querySelector('.tape__track'), stamp = box.querySelector('.tape__stamp');
  var MACRO = ['fed', 'us2y', 'us10y', 'uscpi', 'uspce', 'usun', 'krcall', 'krcpi', 'krun'];
  var ZONES = [['index', ['^KS11', '^KQ11', '^GSPC', '^IXIC', '^DJI', '^RUT', '^N225', '^HSI', '000001.SS', '^STOXX50E', '^GDAXI', '^FTSE']], ['vol', ['^VIX', '^VXN', '^VVIX']],
    ['macro', ['KRW=X', 'JPY=X', 'EURUSD=X', '^TNX', 'BTC-USD', 'GC=F', 'CL=F', 'BZ=F']], ['us', ['SPY', 'QQQ', 'DIA', 'IWM', 'SOXX', 'TLT', 'GLD', 'EWY']], ['kr', ['069500.KS', '229200.KS', '122630.KS', '091160.KS', '360750.KS', '133690.KS']]];
  var D = { q: {}, c: {}, m: {}, at: 0, qt: 0 }, last = '';
  var RATE = { '^TNX': 1 };                                                     // 금리는 %p 로 변화를 적는다
  function num(v, d) { return v.toLocaleString(L, { minimumFractionDigits: d, maximumFractionDigits: d }); }
  function el(cls, text) { var e = document.createElement('span'); e.className = cls; if (text != null) e.textContent = text; return e; }
  function item(name, val, diff, unit, note) {
    var e = el('tape__i'), up = diff > 0 ? 1 : diff < 0 ? -1 : 0; e.append(el('tape__n', name), el('tape__v', val));
    e.append(el('tape__c ' + (up > 0 ? 'is-up' : up < 0 ? 'is-dn' : ''), (up > 0 ? '▲' : up < 0 ? '▼' : '–') + ' ' + num(Math.abs(diff), 2) + unit));
    if (note) e.append(el('tape__d', note)); return e;
  }
  function build() {
    var g = el('tape__set');
    ZONES.forEach(function (Z) {
      var z = Z[0], n = 0;
      var s = el('tape__z tape__z--' + z); s.append(el('tape__h', T.zones[z]));
      Z[1].forEach(function (k) {
        var live = D.q[k], q = live || D.c[k]; if (!q || !(q.p > 0) || !(q.c > 0)) return; n++; var r = RATE[k];
        s.append(item(T.names[k] || k, num(q.p, q.p < 10 && !r ? 4 : 2) + (r ? '%' : ''), r ? q.p - q.c : (q.p / q.c - 1) * 100, r ? '%p' : '%', live ? '' : q.d.slice(5).replace('-', '/')));
      });
      if (z === 'macro') MACRO.forEach(function (k) { var m = D.m[k]; if (m && !(k === 'us10y' && D.q['^TNX'])) { n++; s.append(item(T.names[k], num(m.p, 2) + '%', m.p - m.c, '%p', /^(fed|us2y|us10y)$/.test(k) ? m.d.slice(5).replace('-', '/') : m.d.slice(2, 7).replace('-', '.'))); } });
      if (n) g.append(s);
    });
    return g;
  }
  function show() {
    var key = JSON.stringify([D.q, D.c, D.m]); if (key === last) return; last = key;
    var a = build(); if (!a.firstChild) return;
    var run = track.getAnimations ? track.getAnimations()[0] : null, frac = run && run.effect ? run.effect.getComputedTiming().progress || 0 : 0;   // 새 값으로 바꿔도 흐르던 자리에서 이어 간다
    track.replaceChildren(a); box.hidden = false; document.documentElement.classList.add('has-tape');
    var one = Array.prototype.slice.call(a.children); for (var k = 0; k < 8 && a.offsetWidth > 0 && a.offsetWidth < innerWidth; k++) one.forEach(function (z) { a.append(z.cloneNode(true)); });   // 넓은 화면에서도 빈틈이 없게. 숨겨져 폭이 0이면 멈춘다(무한 반복 방지)
    var b = a.cloneNode(true); b.setAttribute('aria-hidden', 'true'); track.append(b);
    var sec = (a.offsetWidth || 3200) / 32; track.style.animationDuration = sec + 's'; track.style.animationDelay = -frac * sec + 's';   // 초당 32px
    stamp.textContent = D.qt ? T.asof.replace('%', new Date(D.qt * 1000).toLocaleTimeString(L, { hour: '2-digit', minute: '2-digit' })) : Object.keys(D.c).length ? T.close : T.release;
  }
  function get(url, use) { fetch(url, { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { if (j) { use(j); show(); } }).catch(function () {}); }
  var macroAt = 0;
  function load() {
    if (document.hidden) return;
    if (Date.now() - macroAt > 18e5) { macroAt = Date.now(); get(box.dataset.src, function (j) { D.m = j.m || {}; D.c = j.c || {}; }); }
    if (box.dataset.gas) get(box.dataset.gas, function (j) { if (j.q && j.at) { D.q = j.q; D.qt = j.at; } });
  }
  box.addEventListener('click', function () { box.classList.toggle('is-paused'); });
  load(); setInterval(load, 60000); document.addEventListener('visibilitychange', load);
})();
