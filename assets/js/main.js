/* GLOBAL AIQUANTUM FINANCIAL RESEARCH CENTER — site scripts */
(function () {
  'use strict';
  var LANG = (document.documentElement.lang || 'ko').slice(0, 2);
  var I18N = {
    ko: { open: '메뉴 열기', close: '메뉴 닫기', prev: '‹ 이전', next: '다음 ›' },
    en: { open: 'Open menu', close: 'Close menu', prev: '‹ Prev', next: 'Next ›' },
    ja: { open: 'メニューを開く', close: 'メニューを閉じる', prev: '‹ 前へ', next: '次へ ›' },
    fr: { open: 'Ouvrir le menu', close: 'Fermer le menu', prev: '‹ Préc.', next: 'Suiv. ›' }
  };
  var TX = I18N[LANG] || I18N.ko;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Golden mist & diamond sparkle header ---------- */
  function GoldMist(canvas) {
    var ctx = canvas.getContext('2d');
    var host = canvas.parentElement;
    var bar = canvas.hasAttribute('data-bar');      // 헤더 줄: 낮은 높이에 맞춰 작고 촘촘하게
    var W = 0, H = 0, dpr = 1, parts = [], running = false, visible = true, last = 0, t = 0;
    var TAU = Math.PI * 2;

    function rand(a, b) { return a + Math.random() * (b - a); }

    // 세 종류: mist(크고 흐릿한 물안개), dust(작은 금가루), gem(다이아몬드처럼 반짝이는 알갱이)
    function spawn(p, initial) {
      var r = Math.random();
      p.kind = r < (bar ? 0.4 : 0.14) ? 'mist' : (r < (bar ? 0.84 : 0.56) ? 'dust' : 'gem');
      p.hue = ['255,255,255', '255,240,196', '255,222,140', '255,232,170', '255,248,226'][Math.floor(Math.random() * 5)]; // 금빛 섞인 다이아몬드
      p.big = Math.random() < 0.12;
      p.x = rand(-0.05, 1.05) * W;
      p.y = initial ? rand(0.1, 1.1) * H : H + rand(0, 0.15) * H;
      if (p.kind === 'mist') {
        p.size = bar ? rand(26, 70) : rand(50, 130) * (W < 640 ? 0.6 : 1);
        p.vy = rand(0.12, 0.35); p.alpha = bar ? rand(0.16, 0.32) : rand(0.12, 0.26);
      } else if (p.kind === 'dust') {
        p.size = rand(0.6, 2.2);
        p.vy = rand(0.25, 0.9); p.alpha = rand(0.45, 0.9);
      } else {
        p.size = (p.big ? rand(3.2, 5.2) : rand(1.5, 3.4)) * (bar ? 0.5 : 0.8);
        p.vy = rand(0.3, 0.8); p.alpha = 1;
      }
      p.vx = rand(-0.15, 0.15);
      p.wob = rand(0.4, 1.4); p.phase = rand(0, TAU);
      p.tw = rand(1.5, 4.5);               // 반짝임 속도
      p.life = 0;
      p.maxLife = rand(0.45, 1.0) * (H / p.vy) / 60 * (p.kind === 'mist' ? 0.9 : 1); // 초 단위
      if (initial) p.life = rand(0, p.maxLife * 0.8);
      return p;
    }

    function resize() {
      var rect = host.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.max(1, rect.width); H = Math.max(1, rect.height);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var target = Math.round(bar ? Math.min(110, Math.max(36, W * H / 1100)) : Math.min(180, Math.max(50, W * H / 6500)));
      while (parts.length < target) parts.push(spawn({}, true));
      parts.length = target;
    }

    function drawMist(p, a) {
      var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
      g.addColorStop(0, 'rgba(255,212,112,' + (a) + ')');
      g.addColorStop(0.45, 'rgba(240,178,62,' + (a * 0.45) + ')');
      g.addColorStop(1, 'rgba(214,150,40,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, TAU); ctx.fill();
    }

    function drawDust(p, a) {
      ctx.fillStyle = 'rgba(255,190,80,' + (a * 0.2) + ')';
      ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 2, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255,221,140,' + a + ')';
      ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, TAU); ctx.fill();
    }

    function drawGem(p, a, tw) {
      var s = p.size;
      // 부드러운 광채
      var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, s * 5);
      g.addColorStop(0, 'rgba(255,255,255,' + (0.85 * a) + ')');
      g.addColorStop(0.3, 'rgba(255,226,150,' + (0.35 * a) + ')');
      g.addColorStop(1, 'rgba(240,190,90,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(p.x, p.y, s * 5, 0, TAU); ctx.fill();
      // 다이아몬드 십자 광선 (반짝일 때 길어짐)
      var L = s * (3 + (p.big ? 14 : 9) * tw * tw);
      ctx.strokeStyle = 'rgba(' + p.hue + ',' + (0.95 * a * tw) + ')';
      ctx.lineWidth = Math.max(0.6, s * 0.35);
      ctx.beginPath();
      ctx.moveTo(p.x - L, p.y); ctx.lineTo(p.x + L, p.y);
      ctx.moveTo(p.x, p.y - L); ctx.lineTo(p.x, p.y + L);
      ctx.stroke();
      var l2 = L * 0.38;
      ctx.lineWidth = Math.max(0.4, s * 0.2);
      ctx.beginPath();
      ctx.moveTo(p.x - l2, p.y - l2); ctx.lineTo(p.x + l2, p.y + l2);
      ctx.moveTo(p.x + l2, p.y - l2); ctx.lineTo(p.x - l2, p.y + l2);
      ctx.stroke();
      // 다이아몬드 코어
      ctx.fillStyle = 'rgba(255,255,255,' + a + ')';
      ctx.beginPath();
      ctx.moveTo(p.x, p.y - s * 1.3); ctx.lineTo(p.x + s * 0.8, p.y);
      ctx.lineTo(p.x, p.y + s * 1.3); ctx.lineTo(p.x - s * 0.8, p.y);
      ctx.closePath(); ctx.fill();
    }

    function frame(dt) {
      ctx.clearRect(0, 0, W, H);
      var step = dt * 60;
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        p.life += dt;
        p.y -= p.vy * step;
        p.x += (p.vx + Math.sin(t * p.wob + p.phase) * 0.25) * step;
        var k = p.life / p.maxLife;
        if (k >= 1 || p.y < -p.size * 2) { spawn(p, false); continue; }
        // 피어올라(fade in) → 사라짐(fade out)
        var env = Math.sin(Math.PI * Math.min(1, k));
        env = env * env * (3 - 2 * env);
        var a = p.alpha * env;
        if (p.kind === 'mist') {
          p.size += 0.04 * step;        // 퍼지며 흩어지는 물안개
          ctx.globalCompositeOperation = 'lighter';
          drawMist(p, a);
          ctx.globalCompositeOperation = 'source-over';
        } else if (p.kind === 'dust') {
          var tw1 = 0.55 + 0.45 * Math.sin(t * p.tw + p.phase);
          drawDust(p, a * tw1);
        } else {
          var s = Math.sin(t * p.tw + p.phase);
          var tw = Math.pow(Math.max(0, s), 6);   // 짧고 강한 섬광
          drawGem(p, a * (0.35 + 0.65 * tw), tw);
        }
      }
      ctx.globalCompositeOperation = 'source-over';
    }

    function loop(now) {
      if (!running) return;
      var dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
      last = now; t += dt;
      frame(dt);
      requestAnimationFrame(loop);
    }
    function start() { if (running || reduceMotion) return; running = true; last = 0; requestAnimationFrame(loop); }
    function stop() { running = false; }

    resize();
    if (reduceMotion) { t = 1.3; frame(0); }
    var ro;
    if ('ResizeObserver' in window) { ro = new ResizeObserver(function () { resize(); if (reduceMotion) frame(0); }); ro.observe(host); }
    else window.addEventListener('resize', resize);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; visible && !document.hidden ? start() : stop(); }).observe(host);
    }
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : (visible && start()); });
    start();
  }

  /* ---------- 전체 화면 메뉴 (헤더 오른쪽 버튼) ---------- */
  function initNav() {
    var btn = document.querySelector('.nav-toggle'), dlg = document.getElementById('full-menu');
    if (!btn || !dlg || !dlg.showModal) return;
    var root = document.documentElement, x = dlg.querySelector('.fmenu__close'), timer;
    function close() {
      if (!dlg.open || !dlg.classList.contains('is-open')) return;
      dlg.classList.remove('is-open'); clearTimeout(timer);
      timer = setTimeout(function () { dlg.close(); }, reduceMotion ? 0 : 380);
    }
    btn.addEventListener('click', function () {
      clearTimeout(timer);
      if (!dlg.open) dlg.showModal();
      root.classList.add('menu-open'); btn.setAttribute('aria-expanded', 'true');
      dlg.offsetWidth; dlg.classList.add('is-open');
    });
    x.addEventListener('click', close);
    dlg.addEventListener('cancel', function (e) { e.preventDefault(); close(); });
    dlg.addEventListener('close', function () { dlg.classList.remove('is-open'); root.classList.remove('menu-open'); btn.setAttribute('aria-expanded', 'false'); btn.focus(); });
    dlg.addEventListener('click', function (e) { if (e.target.closest('a')) { clearTimeout(timer); dlg.close(); } });
  }
  function initBar() {
    function bar() { document.documentElement.classList.toggle('scrolled', window.scrollY > 24); }
    window.addEventListener('scroll', bar, { passive: true }); bar();
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || reduceMotion) { els.forEach(function (e) { e.classList.add('is-in'); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- Math ---------- */
  function initMath() {
    if (typeof renderMathInElement !== 'function') return;
    renderMathInElement(document.getElementById('main'), {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '\\[', right: '\\]', display: true },
        { left: '\\(', right: '\\)', display: false }
      ],
      throwOnError: false
    });
  }

  /* ---------- Board search / filter ---------- */
  function initBoard() {
    var wrap = document.querySelector('[data-board]');
    if (!wrap) return;
    var input = wrap.querySelector('input[type="search"]');
    var tabs = wrap.querySelectorAll('[data-filter]');
    var rows = Array.prototype.slice.call(wrap.querySelectorAll('[data-item]'));
    var empty = wrap.querySelector('.empty-row');
    var pager = wrap.querySelector('.pager');
    var size = parseInt(wrap.getAttribute('data-page-size'), 10) || 0;
    var cat = 'all', page = 1;
    function apply() {
      var q = (input && input.value || '').trim().toLowerCase();
      var match = rows.filter(function (r) {
        return (cat === 'all' || r.getAttribute('data-cat') === cat) && (!q || r.textContent.toLowerCase().indexOf(q) > -1);
      });
      var pages = size ? Math.max(1, Math.ceil(match.length / size)) : 1;
      if (page > pages) page = pages;
      rows.forEach(function (r) { r.hidden = true; });
      match.forEach(function (r, i) { if (!size || (i >= (page - 1) * size && i < page * size)) r.hidden = false; });
      if (empty) empty.hidden = match.length > 0;
      if (pager) {
        pager.innerHTML = '';
        if (pages > 1) {
          var mk = function (label, p, cur, dis) {
            var b = document.createElement('button'); b.type = 'button'; b.textContent = label;
            if (cur) b.setAttribute('aria-current', 'page');
            if (dis) b.disabled = true;
            b.addEventListener('click', function () { page = p; apply(); wrap.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
            pager.appendChild(b);
          };
          mk(TX.prev, page - 1, false, page === 1);
          for (var i = 1; i <= pages; i++) mk(String(i), i, i === page, false);
          mk(TX.next, page + 1, false, page === pages);
        }
      }
    }
    if (input) input.addEventListener('input', function () { page = 1; apply(); });
    tabs.forEach(function (b) {
      b.addEventListener('click', function () {
        tabs.forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
        b.setAttribute('aria-pressed', 'true'); cat = b.getAttribute('data-filter'); page = 1; apply();
      });
    });
    apply();
  }

  function initPhotoSwitch() {
    var box = document.querySelector('[data-photo-switch]');
    if (!box) return;
    var imgs = box.querySelectorAll('img.ph'), btns = box.querySelectorAll('[data-ph-btn]');
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var n = b.getAttribute('data-ph-btn');
        imgs.forEach(function (im) { im.hidden = im.getAttribute('data-ph') !== n; });
        btns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      });
    });
  }
  document.querySelectorAll('.mist').forEach(function (c) { try { GoldMist(c); } catch (e) { /* 배경만 표시 */ } });
  /* 상단 로고: RESEARCH CENTER 줄을 윗줄(GLOBAL AIQUANTUM FINANCIAL) 폭에 맞게 자간 조정 */
  function fitBrand() {
    var st = document.querySelector('.brand__text strong'), em = document.querySelector('.brand__text em');
    if (!st || !em) return;
    em.style.letterSpacing = '0px'; em.style.marginRight = '';
    var tw = function (el) { var r = document.createRange(); r.selectNodeContents(el); return r.getBoundingClientRect().width; };
    var n = em.textContent.length, gap = (tw(st) - tw(em)) / Math.max(1, n - 1);
    if (gap > 0) { em.style.letterSpacing = gap + 'px'; em.style.marginRight = (-gap) + 'px'; } else { em.style.letterSpacing = ''; em.style.marginRight = ''; }
  }
  fitBrand();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitBrand);
  window.addEventListener('resize', fitBrand);
  initNav(); initBar(); initReveal(); initBoard(); initPhotoSwitch();
  if (document.readyState === 'complete') initMath(); else window.addEventListener('load', initMath);
})();

/* 홈 화면 앱: 안드로이드 앱(자체 오프라인 화면 있음) 안에서는 설치 버튼을 숨기고, 그 밖에는 오프라인 안내를 등록 */
(function () {
  if (navigator.userAgent.indexOf('AIQuantumApp') > -1) document.documentElement.classList.add('in-app');
  else if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(function () {});
})();
