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
    var ytPlayer = null, ytReady = false, ytPlain = false, seq = 0;

    function visible() { return items.filter(function (li) { return !li.hidden; }); }
    function stopAll() {
      audio.pause(); video.pause();
      /* 유튜브 플레이어는 지우지 않고 멈춰 둡니다: 아이폰은 새로 만든 플레이어의 자동 재생을 막지만,
         이미 재생한 플레이어에서 다음 곡을 불러오는 것(loadVideoById)은 허용합니다 */
      if (ytPlayer && ytPlayer.pauseVideo) { try { ytPlayer.pauseVideo(); } catch (e) {} }
      if (ytPlain) { yt.innerHTML = ''; ytPlain = false; }
      yt.hidden = true;
      root.classList.remove('is-playing');
    }
    function show(i) {                                               // 제목·강조만 바꾸기
      var li = items[i]; if (!li) return; cur = i;
      if (typeof session === 'function') session(li);
      items.forEach(function (x) { x.classList.toggle('is-current', x === li); x.querySelector('.mp-play').removeAttribute('aria-current'); });
      li.querySelector('.mp-play').setAttribute('aria-current', 'true');
      var kind = li.getAttribute('data-kind'), src = li.getAttribute('data-src');
      title.textContent = li.getAttribute('data-title');
      desc.textContent = li.getAttribute('data-desc') || '';
      err.hidden = true; dl.href = src;
      root.setAttribute('data-kind', kind);
      audio.hidden = kind !== 'audio'; video.hidden = kind !== 'video'; disc.hidden = kind !== 'audio';
      return li;
    }
    /* 지금 곡부터 이어지는 유튜브 곡들 (목록 순서) — 유튜브 재생목록으로 한꺼번에 넘겨서
       곡이 끝나면 유튜브 플레이어가 스스로 다음 곡을 틀게 합니다 (아이패드·아이폰 자동재생 제한 회피) */
    function ytRunFrom(i) {
      var vis = visible(), pos = vis.indexOf(items[i]), run = [];
      for (var k = pos; k >= 0 && k < vis.length; k++) {
        var li = vis[k]; if (li.getAttribute('data-kind') !== 'youtube' || !ytId(li.getAttribute('data-src'))) break;
        run.push(items.indexOf(li));
      }
      return run;
    }
    var ytRun = [];
    function ytStart(play) {
      var ids = ytRun.map(function (i) { return ytId(items[i].getAttribute('data-src')); });
      if (play) ytPlayer.loadPlaylist(ids, 0); else ytPlayer.cuePlaylist(ids, 0);
    }
    function load(i, play) {
      var li = items[i]; if (!li) return;
      stopAll(); show(i);
      var kind = li.getAttribute('data-kind'), src = li.getAttribute('data-src');
      var my = ++seq;
      if (kind === 'youtube') {
        var id = ytId(src), safeTitle = title.textContent.replace(/"/g, '&quot;');
        yt.hidden = false;
        if (!id) { yt.innerHTML = '<p class="mp-ytbad"><a href="' + encodeURI(src) + '" target="_blank" rel="noopener">' + src + '</a></p>'; return; }
        var plain = function () {
          if (my !== seq) return;
          ytPlain = true;
          yt.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?rel=0&playsinline=1' + (play ? '&autoplay=1' : '') + '" title="' + safeTitle + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
        };
        ytRun = ytRunFrom(i);
        if (ytPlayer && ytReady) { ytStart(play); return; }             // 같은 플레이어 재사용
        if (ytPlayer) { ytPlayer._next = play; return; }                 // 아직 준비 중
        yt.innerHTML = '<div class="mp-ytp"></div>';
        loadYtApi().then(function (YT) {
          if (ytPlayer) return;
          ytPlayer = new YT.Player(yt.querySelector('.mp-ytp'), {
            host: 'https://www.youtube-nocookie.com',
            playerVars: { rel: 0, playsinline: 1, autoplay: play ? 1 : 0 },
            events: {
              onReady: function (e) {
                ytReady = true;
                try { e.target.getIframe().title = title.textContent; e.target.getIframe().setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture; fullscreen'); } catch (x) {}
                var nx = ytPlayer._next; ytPlayer._next = null;
                if (items[cur] && items[cur].getAttribute('data-kind') === 'youtube') ytStart(nx != null ? nx : play);
              },
              onStateChange: function (e) {
                if (!items[cur] || items[cur].getAttribute('data-kind') !== 'youtube') return;
                var k = -1; try { k = e.target.getPlaylistIndex(); } catch (x) {}
                if ((e.data === 1 || e.data === -1 || e.data === 3) && k >= 0 && ytRun[k] !== undefined && ytRun[k] !== cur) show(ytRun[k]);   // 유튜브가 다음 곡으로 넘어감
                if (e.data === 1) { root.classList.add('is-playing'); appState(true); }
                else { root.classList.remove('is-playing'); if (e.data === 2 || e.data === 0) appState(false); }
                if (e.data === 0) {
                  if (k >= 0 && k < ytRun.length - 1) {                // 재생목록 중간: 보통 유튜브가 스스로 넘김
                    if (!auto.checked) { e.target.stopVideo(); return; }
                    var tp = e.target;
                    setTimeout(function () {                           // 1.5초 뒤에도 그대로면 직접 넘기기
                      try { if (tp.getPlayerState() === 0 && tp.getPlaylistIndex() === k) tp.playVideoAt(k + 1); } catch (x) {}
                    }, 1500);
                  } else if (auto.checked) step(1);                    // 재생목록 끝: 목록의 다음 항목(파일)
                }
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
    /* 아이폰: 사용자가 처음 누를 때 오디오·비디오 요소를 한 번 깨워 두면 이후 자동으로 다음 곡을 틀 수 있습니다 */
    var unlocked = false;
    function unlock() {
      if (unlocked) return; unlocked = true;
      [audio, video].forEach(function (el) {
        if (el.getAttribute('src')) return;
        try { el.muted = true; var p = el.play(); if (p && p.catch) p.catch(function () {}); el.pause(); el.muted = false; } catch (e) {}
      });
    }
    /* 잠금화면·알림창 재생 컨트롤 (안드로이드 크롬 등): 화면이 꺼져도 다음 곡으로 넘어가도록 돕습니다 */
    var MS = navigator.mediaSession;
    function session(li) {
      if (!MS || !window.MediaMetadata || !li) return;
      try {
        MS.metadata = new MediaMetadata({ title: li.getAttribute('data-title') || '', artist: 'GLOBAL AIQUANTUM', album: document.title,
          artwork: [{ src: '/assets/img/emblem.svg', sizes: '512x512', type: 'image/svg+xml' }] });
      } catch (e) {}
    }
    if (MS) {
      try {
        MS.setActionHandler('nexttrack', function () { step(1); });
        MS.setActionHandler('previoustrack', function () { step(-1); });
      } catch (e) {}
    }
    /* 안드로이드 앱(AIQUANTUM)에서는 재생 중임을 알려, 화면이 꺼져도 앱이 멈추지 않게 합니다 */
    var appT = null;
    function appState(on) {
      var A = window.AIQuantumApp; if (!A || !A.playing) return;
      clearTimeout(appT);
      if (on) { try { A.playing(true, title.textContent || ''); } catch (e) {} }
      else appT = setTimeout(function () { try { A.playing(false, ''); } catch (e) {} }, 5000);   // 다음 곡으로 넘어가는 사이에는 끄지 않음
    }
    function step(d) {
      var vis = visible(); if (!vis.length) return;
      var pos = vis.indexOf(items[cur]);
      var nx = items.indexOf(vis[(pos + d + vis.length) % vis.length]);
      var a = ytRun.indexOf(cur), b = ytRun.indexOf(nx);
      if (ytPlayer && ytReady && a >= 0 && b >= 0 && !yt.hidden) { show(nx); ytPlayer.playVideoAt(b); return; }
      load(nx, true);
    }

    items.forEach(function (li, i) {
      li.querySelector('.mp-play').addEventListener('click', function () {
        unlock();
        load(i, true);
        if (window.matchMedia('(max-width: 900px)').matches) root.querySelector('.mp-stage').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
    q('.mp-prev').addEventListener('click', function () { unlock(); step(-1); });
    q('.mp-next').addEventListener('click', function () { unlock(); step(1); });
    [audio, video].forEach(function (el) {
      el.addEventListener('play', function () { root.classList.add('is-playing'); appState(true); });
      el.addEventListener('pause', function () { root.classList.remove('is-playing'); appState(false); });
      el.addEventListener('ended', function () { root.classList.remove('is-playing'); if (auto.checked) step(1); });
      el.addEventListener('error', function () {
        if (!el.getAttribute('src')) return;
        err.hidden = false; root.classList.remove('is-playing');
        if (auto.checked && visible().length > 1) { var at = cur; setTimeout(function () { if (cur === at) step(1); }, 2500); }   // 못 여는 파일은 건너뛰기
      });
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
