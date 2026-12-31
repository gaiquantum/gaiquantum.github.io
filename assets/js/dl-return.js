/* 자료 내려받기 후 홈으로 돌아가기: 새 창으로 열기 + 안내 토스트 + 앱(홈 화면) 모드의 홈 버튼 */
(function () {
  'use strict';
  var LANG = (document.documentElement.lang || 'ko').slice(0, 2);
  var T = {
    ko: { msg: '내려받기를 시작했습니다.', home: '홈으로', back: '이전 화면', close: '닫기', fab: '홈으로 가기' },
    en: { msg: 'Your download has started.', home: 'Home', back: 'Back', close: 'Close', fab: 'Go to home page' },
    ja: { msg: 'ダウンロードを開始しました。', home: 'ホームへ', back: '前の画面', close: '閉じる', fab: 'ホームへ戻る' },
    fr: { msg: 'Le téléchargement a commencé.', home: 'Accueil', back: 'Retour', close: 'Fermer', fab: 'Aller à l’accueil' }
  }[LANG] || null;
  if (!T) T = { msg: '내려받기를 시작했습니다.', home: '홈으로', back: '이전 화면', close: '닫기', fab: '홈으로 가기' };
  var HOME = LANG === 'ko' ? '/' : '/' + LANG + '/';
  var standalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  var path = location.pathname.replace(/index\.html$/, '');
  var isHome = path === '/' || path === '/en/' || path === '/ja/' || path === '/fr/';

  function isFile(a) {
    var h = a.getAttribute('href') || '';
    if (/\/viewer\.html/.test(h)) return false;
    return a.hasAttribute('download') || /\/downloads\//.test(h) || /\.(pdf|zip|xlsx?|csv|apk|py)(\?|#|$)/i.test(h);
  }
  function prep(root) {
    var as = (root || document).querySelectorAll('a[href]');
    for (var i = 0; i < as.length; i++) {
      var a = as[i];
      if (a.hasAttribute('data-dl') || a.hasAttribute('data-view')) continue;
      var h = a.getAttribute('href') || '';
      var m = h.match(/^(?:https?:\/\/gaiquantum\.github\.io)?(\/downloads\/[\w.\-]+\.pdf(?:\?v=\d+)?)$/);
      if (m && !a.hasAttribute('download')) {
        // PDF는 사이트 안 보기 화면(확대·축소, 홈·뒤로 버튼)으로 연다
        a.setAttribute('data-view', '');
        a.setAttribute('href', '/viewer.html?file=' + encodeURIComponent(m[1]) + '&lang=' + LANG);
        a.removeAttribute('target');
        continue;
      }
      if (!isFile(a)) continue;
      a.setAttribute('data-dl', '');
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noopener');
    }
  }

  var toast;
  function show() {
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'dl-toast';
      toast.setAttribute('role', 'status');
      toast.innerHTML = '<span class="dl-toast__msg"></span><a class="dl-toast__home"></a><button type="button" class="dl-toast__back"></button><button type="button" class="dl-toast__x" aria-label=""></button>';
      toast.querySelector('.dl-toast__msg').textContent = '⬇ ' + T.msg;
      var h = toast.querySelector('.dl-toast__home'); h.href = HOME; h.textContent = '⌂ ' + T.home;
      var b = toast.querySelector('.dl-toast__back'); b.textContent = '‹ ' + T.back;
      b.addEventListener('click', function () { if (history.length > 1) history.back(); else location.href = HOME; });
      if (isHome) b.hidden = true;
      var x = toast.querySelector('.dl-toast__x'); x.textContent = '×'; x.setAttribute('aria-label', T.close);
      x.addEventListener('click', function () { toast.classList.remove('is-on'); });
      document.body.appendChild(toast);
    }
    clearTimeout(toast._t);
    toast.classList.add('is-on');
    toast._t = setTimeout(function () { toast.classList.remove('is-on'); }, 9000);
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.hasAttribute('data-view') || /\/viewer\.html/.test(a.getAttribute('href') || '') || !isFile(a)) return;
    if (!a.hasAttribute('data-dl')) prep(a.parentNode);
    setTimeout(show, 300);
  }, true);

  function fab() {
    if (!standalone || isHome) return;
    var f = document.createElement('a');
    f.className = 'home-fab'; f.href = HOME; f.setAttribute('aria-label', T.fab); f.title = T.fab; f.textContent = '⌂';
    document.body.appendChild(f);
  }
  function init() { prep(document); fab(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  // 스스로 다시 보이는 경우(새 창에서 돌아옴) 토스트를 다시 띄우지 않음
})();
