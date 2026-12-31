/* 음악·영상 관리자: GitHub Git Data API로 media/ 파일과 _data/media.yml 을 한 커밋으로 올립니다.
   (Contents API보다 큰 파일에 적합: blob 은 최대 100MB). 토큰은 자료실 관리와 같은 키로 이 브라우저에만 저장. */
(function () {
  'use strict';
  var T = window.GFT;                             // 화면 문구: _data/admin_i18n.yml
  var REPO = 'gaiquantum/gaiquantum-site-source', BRANCH = 'main', API = 'https://api.github.com';
  var YML = '_data/media.yml', DIR = 'media', MAX = 95 * 1024 * 1024, KEY = 'gfrc_admin_token';
  var AEXT = ['.mp3', '.m4a', '.aac', '.wav', '.ogg', '.oga', '.opus', '.flac'], VEXT = ['.mp4', '.m4v', '.webm', '.mov', '.ogv'];
  var HEAD = '# 음악·영상 목록 (최신을 위에). 관리 페이지(/media-admin.html)에서 올리면 자동으로 추가됩니다.\n';
  var $ = function (s) { return document.querySelector(s); };
  var token = null;

  function store() { try { return localStorage.getItem(KEY) || sessionStorage.getItem(KEY); } catch (e) { return null; } }
  function save(t, remember) { try { (remember ? localStorage : sessionStorage).setItem(KEY, t); } catch (e) {} }
  function forget() { try { localStorage.removeItem(KEY); sessionStorage.removeItem(KEY); } catch (e) {} }
  function msg(el, text, kind) { el.textContent = text; el.className = 'adm-msg' + (kind ? ' adm-msg--' + kind : ''); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function hdrs() { return { 'Authorization': 'Bearer ' + token, 'Accept': 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' }; }

  function gh(path, opts) {
    opts = opts || {};
    return fetch(API + path, { method: opts.method || 'GET', headers: hdrs(), body: opts.body ? JSON.stringify(opts.body) : undefined, cache: 'no-store' })
      .then(function (r) {
        if (r.status === 404 && opts.allow404) return null;
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (!r.ok) { var e = new Error((j && j.message) || ('HTTP ' + r.status)); e.status = r.status; throw e; }
          return j;
        });
      });
  }
  var enc = new TextEncoder(), dec = new TextDecoder();
  function b64ToText(b) { var s = atob(b.replace(/\n/g, '')), u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return dec.decode(u); }
  function bytesToB64(u) { var s = '', CH = 0x8000; for (var i = 0; i < u.length; i += CH) s += String.fromCharCode.apply(null, u.subarray(i, i + CH)); return btoa(s); }
  function cpath(p) { return p.split('/').map(encodeURIComponent).join('/'); }

  /* 큰 파일 blob 업로드: XHR 로 진행률 표시 */
  function uploadBlob(file, onProgress) {
    return file.arrayBuffer().then(function (ab) {
      var body = '{"encoding":"base64","content":"' + bytesToB64(new Uint8Array(ab)) + '"}';
      return new Promise(function (res, rej) {
        var x = new XMLHttpRequest();
        x.open('POST', API + '/repos/' + REPO + '/git/blobs');
        var h = hdrs(); Object.keys(h).forEach(function (k) { x.setRequestHeader(k, h[k]); });
        x.setRequestHeader('Content-Type', 'application/json');
        x.upload.onprogress = function (e) { if (e.lengthComputable) onProgress(e.loaded / e.total); };
        x.onload = function () {
          var j = {}; try { j = JSON.parse(x.responseText); } catch (e) {}
          if (x.status >= 200 && x.status < 300 && j.sha) res(j.sha);
          else rej(new Error((j && j.message) || ('HTTP ' + x.status)));
        };
        x.onerror = function () { rej(new Error(T('net_err'))); };
        x.send(body);
      });
    });
  }

  /* 파일 변경 + media.yml 수정을 한 커밋으로. 그 사이 다른 커밋이 끼면 다시 시도 */
  function commit(entries, mutateYml, message) {
    function attempt(n) {
      var base;
      return gh('/repos/' + REPO + '/git/ref/heads/' + BRANCH).then(function (ref) {
        base = ref.object.sha;
        return Promise.all([gh('/repos/' + REPO + '/git/commits/' + base), gh('/repos/' + REPO + '/contents/' + cpath(YML) + '?ref=' + base, { allow404: true })]);
      }).then(function (r) {
        var text = r[1] ? b64ToText(r[1].content) : HEAD;
        var tree = entries.slice();
        tree.push({ path: YML, mode: '100644', type: 'blob', content: mutateYml(text) });
        return gh('/repos/' + REPO + '/git/trees', { method: 'POST', body: { base_tree: r[0].tree.sha, tree: tree } });
      }).then(function (t) {
        return gh('/repos/' + REPO + '/git/commits', { method: 'POST', body: { message: message, tree: t.sha, parents: [base] } });
      }).then(function (c) {
        return gh('/repos/' + REPO + '/git/refs/heads/' + BRANCH, { method: 'PATCH', body: { sha: c.sha } });
      }).catch(function (e) { if (n < 3 && (e.status === 409 || e.status === 422)) return attempt(n + 1); throw e; });
    }
    return attempt(0);
  }

  /* media.yml: 항목은 "- id:" 로 시작하는 블록 */
  function blocks(text) {
    var head = [], items = [], cur = null;
    text.split('\n').forEach(function (l) {
      if (/^- id:/.test(l)) { cur = [l]; items.push(cur); } else if (cur) cur.push(l); else head.push(l);
    });
    return { head: head, items: items };
  }
  function join(y) { return y.head.concat([].concat.apply([], y.items)).join('\n').replace(/\n*$/, '\n'); }
  function field(block, name) {
    var m = block.join('\n').match(new RegExp('(?:^- |\\n  )' + name + ':\\s*(.*)'));
    return m ? m[1].trim().replace(/^"|"$/g, '') : '';
  }
  function titleOf(block) {                         // 현재 화면 언어의 제목, 없으면 한국어 제목
    var line = block.filter(function (l) { return /^  title:/.test(l); })[0] || '', t = {}, m, re = /"?\b(ko|en|ja|fr)"?:\s*("(?:[^"\\]|\\.)*")/g;
    while ((m = re.exec(line))) t[m[1]] = JSON.parse(m[2]);
    return t[window.GFLang] || t.ko || field(block, 'id');
  }

  function today() { return new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10); }   // KST
  function slug(name) {
    var s = name.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase().slice(0, 50);
    return s || 'media';
  }
  function human(n) { return n >= 1048576 ? (n / 1048576).toFixed(1) + 'MB' : Math.max(1, Math.round(n / 1024)) + 'KB'; }
  function extOf(n) { var m = n.match(/(\.[A-Za-z0-9]{1,5})$/); return m ? m[1].toLowerCase() : ''; }
  function ytId(u) { var m = String(u).match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{11})/); return m ? m[1] : null; }

  /* ── 로그인 ── */
  function login(t, remember) {
    token = t;
    return gh('/repos/' + REPO).then(function (r) {
      if (!r.permissions || !r.permissions.push) throw new Error(T('no_write'));
      if (remember !== undefined) save(t, remember);
      $('#adm-login').hidden = true; $('#adm-main').hidden = false;
      return refresh();
    }).catch(function (e) { token = null; throw e; });
  }

  /* ── 목록 ── */
  function refresh() {
    var box = $('#adm-list'); box.innerHTML = '<p class="muted">' + T('loading') + '</p>';
    return Promise.all([gh('/repos/' + REPO + '/contents/' + cpath(YML) + '?ref=' + BRANCH, { allow404: true }), gh('/repos/' + REPO + '/contents/' + DIR + '?ref=' + BRANCH, { allow404: true })]).then(function (res) {
      var y = res[0] ? blocks(b64ToText(res[0].content)) : { items: [] }, files = (res[1] || []).filter(function (f) { return f.type === 'file'; }), have = {}, total = 0;
      files.forEach(function (f) { have[f.name] = 1; total += f.size || 0; });
      $('#md-usage').textContent = T('usage', files.length, human(total));
      var rows = [], seen = {};
      y.items.forEach(function (b) {
        var file = field(b, 'file'); if (file) seen[file] = 1;
        rows.push({ id: field(b, 'id'), first: field(b, 'first') === 'true', file: file, url: field(b, 'url'), kind: field(b, 'kind'), title: titleOf(b), date: field(b, 'date'), exists: !!have[file] });
      });
      files.forEach(function (f) { if (!seen[f.name]) rows.push({ id: '', file: f.name, kind: AEXT.indexOf(extOf(f.name)) >= 0 ? 'audio' : 'video', title: f.name, date: '', exists: true }); });
      if (!rows.length) { box.innerHTML = '<p class="muted">' + T('md_empty') + '</p>'; return; }
      var lbl = { audio: '🎵 ' + T('k_audio'), video: '🎬 ' + T('k_video'), youtube: '▶ ' + T('k_youtube') };
      box.innerHTML = '<table class="board lib"><thead><tr><th>' + T('th_kind') + '</th><th>' + T('th_title') + '</th><th>' + T('th_date') + '</th><th></th></tr></thead><tbody>' +
        rows.map(function (r, i) {
          return '<tr><td>' + (lbl[r.kind] || r.kind) + '</td><td><strong>' + esc(r.title) + '</strong><br><span class="muted small">' + esc(r.file || r.url) +
            '</span></td><td class="c-date">' + esc(r.date || '–') + '</td><td class="adm-acts">' +
            (r.id ? (r.first ? '<span class="lib-badge lib-badge--password">' + T('first_badge') + '</span> ' : '<button type="button" class="btn btn--sm adm-first" data-i="' + i + '">' + T('first_btn') + '</button> ') : '') +
            '<button type="button" class="btn btn--sm adm-del" data-i="' + i + '">' + T('del') + '</button></td></tr>';
        }).join('') + '</tbody></table>';
      box.querySelectorAll('.adm-del').forEach(function (btn) { btn.addEventListener('click', function () { remove(rows[+btn.getAttribute('data-i')], btn); }); });
      box.querySelectorAll('.adm-first').forEach(function (btn) { btn.addEventListener('click', function () { setFirst(rows[+btn.getAttribute('data-i')], btn); }); });
    }).catch(function (e) { box.innerHTML = '<p class="adm-msg adm-msg--err">' + T('list_fail', esc(e.message)) + '</p>'; });
  }

  /* 첫 곡 지정: 모든 항목의 first 를 지우고 고른 항목에만 first: true */
  function setFirst(r, btn) {
    btn.disabled = true;
    commit([], function (text) {
      var y = blocks(text);
      y.items = y.items.map(function (b) {
        b = b.filter(function (l) { return !/^  first:/.test(l); });
        if (field(b, 'id') === r.id) b.splice(1, 0, '  first: true');
        return b;
      });
      return join(y);
    }, 'Media: first track ' + r.id)
      .then(function () { msg($('#adm-status'), T('first_done', r.title), 'ok'); return refresh(); })
      .catch(function (e) { btn.disabled = false; msg($('#adm-status'), T('first_fail', e.message), 'err'); });
  }

  function remove(r, btn) {
    if (!window.confirm(T('md_del_ask', r.title))) return;
    btn.disabled = true; btn.textContent = T('deleting');
    var entries = r.file && r.exists ? [{ path: DIR + '/' + r.file, mode: '100644', type: 'blob', sha: null }] : [];
    commit(entries, function (text) {
      var y = blocks(text);
      if (r.id) y.items = y.items.filter(function (b) { return field(b, 'id') !== r.id; });
      return join(y);
    }, 'Media: remove ' + (r.file || r.id))
      .then(function () { msg($('#adm-status'), T('md_deleted'), 'ok'); return refresh(); })
      .catch(function (e) { btn.disabled = false; btn.textContent = T('del'); msg($('#adm-status'), T('del_fail', e.message), 'err'); });
  }

  /* ── 올리기 ── */
  function upload(ev) {
    ev.preventDefault();
    var st = $('#adm-status'), prog = $('#md-prog'), src = document.querySelector('input[name="md-src"]:checked').value;
    var t = { ko: $('#adm-t-ko').value.trim(), en: $('#adm-t-en').value.trim(), ja: $('#adm-t-ja').value.trim(), fr: $('#adm-t-fr').value.trim() };
    var d = { ko: $('#adm-d-ko').value.trim(), en: $('#adm-d-en').value.trim(), ja: $('#adm-d-ja').value.trim(), fr: $('#adm-d-fr').value.trim() };
    var f = $('#md-file').files[0], url = $('#md-url').value.trim(), kind, ext = '';
    if (src === 'file') {
      if (!f) return msg(st, T('need_file'), 'err');
      ext = extOf(f.name);
      if (AEXT.indexOf(ext) < 0 && VEXT.indexOf(ext) < 0) return msg(st, T('bad_ext'), 'err');
      if (f.size > MAX) return msg(st, T('too_big95', human(f.size)), 'err');
      kind = $('#md-kind').value; if (kind === 'auto') kind = AEXT.indexOf(ext) >= 0 ? 'audio' : 'video';
    } else {
      if (!ytId(url)) return msg(st, T('bad_yt'), 'err');
      kind = 'youtube';
    }
    if (!t.ko) return msg(st, T('need_ko'), 'err');
    ['en', 'ja', 'fr'].forEach(function (l) { t[l] = t[l] || t.ko; d[l] = d[l] || d.ko; });

    var btn = $('#md-submit'); btn.disabled = true;
    var date = today(), base = date + '-' + slug(src === 'file' ? f.name.replace(/\.[^.]*$/, '') : t.en || t.ko) + '-' + Date.now().toString(36).slice(-4);
    var name = src === 'file' ? base + ext : '';
    var blobP = Promise.resolve(null);
    if (src === 'file') {
      prog.hidden = false; prog.value = 0;
      msg(st, T('md_uploading', 0, human(f.size)));
      blobP = uploadBlob(f, function (p) { prog.value = Math.round(p * 100); msg(st, T('md_uploading', Math.round(p * 100), human(f.size))); });
    }
    blobP.then(function (sha) {
      msg(st, T('md_listing'));
      var J = JSON.stringify, entry = ['- id: ' + J(base), '  kind: ' + kind];
      if (name) entry.push('  file: ' + J(name), '  size: ' + J(human(f.size))); else entry.push('  url: ' + J(url));
      entry.push('  date: ' + date, '  title: {"ko": ' + J(t.ko) + ', "en": ' + J(t.en) + ', "ja": ' + J(t.ja) + ', "fr": ' + J(t.fr) + '}');
      if (d.ko) entry.push('  desc: {"ko": ' + J(d.ko) + ', "en": ' + J(d.en) + ', "ja": ' + J(d.ja) + ', "fr": ' + J(d.fr) + '}');
      var entries = sha ? [{ path: DIR + '/' + name, mode: '100644', type: 'blob', sha: sha }] : [];
      return commit(entries, function (text) { var y = blocks(text); y.items.unshift(entry); return join(y); }, 'Media: add ' + (name || base));
    }).then(function () {
      msg(st, T('md_added', t[window.GFLang] || t.ko), 'ok');
      $('#md-form').reset(); toggle(); return refresh();
    }).catch(function (e) { msg(st, T('fail', e.message), 'err'); })
      .then(function () { btn.disabled = false; prog.hidden = true; });
  }

  function toggle() {
    var yt = document.querySelector('input[name="md-src"]:checked').value === 'youtube';
    $('#md-filebox').hidden = yt; $('#md-ytbox').hidden = !yt;
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (!$('#md-form')) return;
    $('#adm-login-form').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var t = $('#adm-token').value.trim(); if (!t) return;
      msg($('#adm-login-msg'), T('checking'));
      login(t, $('#adm-remember').checked).then(function () { $('#adm-token').value = ''; })
        .catch(function (e) { msg($('#adm-login-msg'), T('login_fail', e.message), 'err'); });
    });
    $('#adm-logout').addEventListener('click', function () { forget(); token = null; location.reload(); });
    $('#md-form').addEventListener('submit', upload);
    document.querySelectorAll('input[name="md-src"]').forEach(function (r) { r.addEventListener('change', toggle); });
    toggle();
    var saved = store(); if (saved) login(saved).catch(function () { forget(); });
  });
})();
