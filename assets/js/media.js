/* 음악·영상 플레이어: 목록에서 고르면 위쪽 무대에서 재생. 음악은 연속 재생. */
(function () {
  'use strict';
  function ytId(u) {
    var m = String(u).match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{11})/);
    return m ? m[1] : null;
  }
  /* 유튜브 IFrame API: 곡이 끝난 것을 알아야 연속 재생이 됩니다 */
  var ytApi = null;
  function loadYtApi() {
    if (ytApi) return ytApi;
    ytApi = new Promise(function (res, rej) {
      if (window.YT && window.YT.Player) return res(window.YT);
      var prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = function () { if (prev) prev(); res(window.YT); };
      var s = document.createElement('script');
      s.src = 'https://www.youtube.com/iframe_api'; s.async = true; s.onerror = rej;
      document.head.appendChild(s);
      setTimeout(function () { rej(new Error('timeout')); }, 8000);
    });
    return ytApi;
  }
  document.addEventListener('DOMContentLoaded', function () {
    var root = document.querySelector('[data-media]'); if (!root) return;
    var q = function (s) { return root.querySelector(s); };
    var audio = q('.mp-audio'), video = q('.mp-video'), yt = q('.mp-yt'), disc = q('.mp-disc');
    var title = q('.mp-title'), desc = q('.mp-desc'), err = q('.mp-err'), dl = q('.mp-dl'), auto = q('.mp-autobox');
    var items = [].slice.call(root.querySelectorAll('.mp-item')), cur = -1, filter = 'all';
    var ytPlayer = null, seq = 0;

    function visible() { return items.filter(function (li) { return !li.hidden; }); }
    function stopAll() {
      audio.pause(); video.pause();
      if (ytPlayer) { try { ytPlayer.destroy(); } catch (e) {} ytPlayer = null; }
      yt.innerHTML = ''; yt.hidden = true;
      root.classList.remove('is-playing');
    }
    function load(i, play) {
      var li = items[i]; if (!li) return;
      stopAll(); cur = i;
      items.forEach(function (x) { x.classList.toggle('is-current', x === li); x.querySelector('.mp-play').removeAttribute('aria-current'); });
      li.querySelector('.mp-play').setAttribute('aria-current', 'true');
      var kind = li.getAttribute('data-kind'), src = li.getAttribute('data-src');
      title.textContent = li.getAttribute('data-title');
      desc.textContent = li.getAttribute('data-desc') || '';
      err.hidden = true; dl.href = src;
      root.setAttribute('data-kind', kind);
      audio.hidden = kind !== 'audio'; video.hidden = kind !== 'video'; disc.hidden = kind !== 'audio';
      var my = ++seq;
      if (kind === 'youtube') {
        var id = ytId(src), safeTitle = title.textContent.replace(/"/g, '&quot;');
        yt.hidden = false;
        if (!id) { yt.innerHTML = '<p class="mp-ytbad"><a href="' + encodeURI(src) + '" target="_blank" rel="noopener">' + src + '</a></p>'; return; }
        var plain = function () {
          if (my !== seq) return;
          yt.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?rel=0&playsinline=1' + (play ? '&autoplay=1' : '') + '" title="' + safeTitle + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
        };
        yt.innerHTML = '<div class="mp-ytp"></div>';
        loadYtApi().then(function (YT) {
          if (my !== seq) return;
          ytPlayer = new YT.Player(yt.querySelector('.mp-ytp'), {
            videoId: id,
            host: 'https://www.youtube-nocookie.com',
            playerVars: { rel: 0, playsinline: 1, autoplay: play ? 1 : 0 },
            events: {
              onReady: function (e) { try { e.target.getIframe().title = title.textContent; } catch (x) {} if (play && my === seq) e.target.playVideo(); },
              onStateChange: function (e) {
                if (my !== seq) return;
                if (e.data === 1) root.classList.add('is-playing');
                else root.classList.remove('is-playing');
                if (e.data === 0 && auto.checked) step(1);          // 끝나면 다음 곡
              }
            }
          });
        }).catch(plain);
        return;
      }
      var el = kind === 'audio' ? audio : video;
      el.src = src;
      if (play) { var p = el.play(); if (p && p.catch) p.catch(function () {}); }
    }
    function step(d) {
      var vis = visible(); if (!vis.length) return;
      var pos = vis.indexOf(items[cur]);
      var nx = vis[(pos + d + vis.length) % vis.length];
      load(items.indexOf(nx), true);
    }

    items.forEach(function (li, i) {
      li.querySelector('.mp-play').addEventListener('click', function () {
        load(i, true);
        if (window.matchMedia('(max-width: 900px)').matches) root.querySelector('.mp-stage').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
    q('.mp-prev').addEventListener('click', function () { step(-1); });
    q('.mp-next').addEventListener('click', function () { step(1); });
    [audio, video].forEach(function (el) {
      el.addEventListener('play', function () { root.classList.add('is-playing'); });
      el.addEventListener('pause', function () { root.classList.remove('is-playing'); });
      el.addEventListener('ended', function () { root.classList.remove('is-playing'); if (auto.checked) step(1); });
      el.addEventListener('error', function () { if (el.getAttribute('src')) { err.hidden = false; root.classList.remove('is-playing'); } });
    });

    root.querySelectorAll('[data-mfilter]').forEach(function (b) {
      b.addEventListener('click', function () {
        filter = b.getAttribute('data-mfilter');
        root.querySelectorAll('[data-mfilter]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        items.forEach(function (li) { li.hidden = filter !== 'all' && li.getAttribute('data-cat') !== filter; });
        q('.mp-none').hidden = !items.length || visible().length > 0;
      });
    });

    /* 첫 항목을 무대에 올려 두기 (자동재생은 하지 않음) */
    if (items.length) load(0, false);
  });
})();
