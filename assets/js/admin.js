/* 자료실 관리자: GitHub API로 downloads/ 와 _data/library.yml 을 직접 커밋합니다.
   토큰은 이 브라우저에만 저장되며(선택), 사이트·저장소 어디에도 기록되지 않습니다. */
(function () {
  'use strict';
  var T = window.GFT;                             // 화면 문구: _data/admin_i18n.yml
  var REPO = 'gaiquantum/gaiquantum-site-source', BRANCH = 'main', API = 'https://api.github.com';
  var YML = '_data/library.yml', DIR = 'downloads', MAX = 50 * 1024 * 1024, KEY = 'gfrc_admin_token';
  var $ = function (s) { return document.querySelector(s); };
  var token = null;

  function store() { try { return localStorage.getItem(KEY) || sessionStorage.getItem(KEY); } catch (e) { return null; } }
  function save(t, remember) { try { (remember ? localStorage : sessionStorage).setItem(KEY, t); } catch (e) {} }
  function forget() { try { localStorage.removeItem(KEY); sessionStorage.removeItem(KEY); } catch (e) {} }
  function msg(el, text, kind) { el.textContent = text; el.className = 'adm-msg' + (kind ? ' adm-msg--' + kind : ''); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  function gh(path, opts) {
    opts = opts || {};
    return fetch(API + path, {
      method: opts.method || 'GET',
      headers: { 'Authorization': 'Bearer ' + token, 'Accept': 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' },
      body: opts.body ? JSON.stringify(opts.body) : undefined,
      cache: 'no-store'
    }).then(function (r) {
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
  function textToB64(t) { return bytesToB64(enc.encode(t)); }
  function blobToB64(blob) { return blob.arrayBuffer().then(function (ab) { return bytesToB64(new Uint8Array(ab)); }); }
  function cpath(p) { return p.split('/').map(encodeURIComponent).join('/'); }
  function getFile(p) { return gh('/repos/' + REPO + '/contents/' + cpath(p) + '?ref=' + BRANCH, { allow404: true }); }
  function putFile(p, b64, message, sha) {
    var body = { message: message, content: b64, branch: BRANCH }; if (sha) body.sha = sha;
    return gh('/repos/' + REPO + '/contents/' + cpath(p), { method: 'PUT', body: body });
  }
  function delFile(p, sha, message) { return gh('/repos/' + REPO + '/contents/' + cpath(p), { method: 'DELETE', body: { message: message, sha: sha, branch: BRANCH } }); }

  /* library.yml: 항목은 "- id:" 로 시작하는 블록 */
  function blocks(text) {
    var lines = text.split('\n'), head = [], items = [], cur = null;
    lines.forEach(function (l) {
      if (/^- id:/.test(l)) { cur = [l]; items.push(cur); }
      else if (cur) cur.push(l); else head.push(l);
    });
    return { head: head, items: items };
  }
  function field(block, name) {
    var j = block.join('\n'), m = j.match(new RegExp('(?:^- |\\n  )' + name + ':\\s*(.*)'));
    return m ? m[1].trim().replace(/^"|"$/g, '') : '';
  }
  function titleOf(block) {                         // 현재 화면 언어의 제목, 없으면 한국어 제목
    var line = block.filter(function (l) { return /^  title:/.test(l); })[0] || '', t = {}, m, re = /"?\b(ko|en|ja|fr)"?:\s*("(?:[^"\\]|\\.)*")/g;
    while ((m = re.exec(line))) t[m[1]] = JSON.parse(m[2]);
    return t[window.GFLang] || t.ko || field(block, 'id');
  }
  function updateYml(mutate, message) {                       // 동시 수정 충돌 시 한 번 재시도
    function attempt(n) {
      return getFile(YML).then(function (f) {
        var text = f ? b64ToText(f.content) : '# 자료실 목록\n';
        return putFile(YML, textToB64(mutate(text)), message, f && f.sha);
      }).catch(function (e) { if (n < 2 && (e.status === 409 || e.status === 422)) return attempt(n + 1); throw e; });
    }
    return attempt(0);
  }

  function today() { return new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10); }   // KST
  function slug(name) {
    var s = name.normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase().slice(0, 50);
    return s || 'file';
  }
  function human(n) { return n >= 1048576 ? (n / 1048576).toFixed(1) + 'MB' : Math.max(1, Math.round(n / 1024)) + 'KB'; }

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
    return Promise.all([getFile(YML), gh('/repos/' + REPO + '/contents/' + DIR + '?ref=' + BRANCH, { allow404: true })]).then(function (res) {
      var y = res[0] ? blocks(b64ToText(res[0].content)) : { items: [] }, files = res[1] || [], shas = {};
      files.forEach(function (f) { shas[f.name] = f.sha; });
      var rows = [], seen = {};
      y.items.forEach(function (b) {
        var file = field(b, 'file'); seen[file] = 1;
        rows.push({ id: field(b, 'id'), file: file, title: titleOf(b), access: field(b, 'access'), date: field(b, 'date'), sha: shas[file] });
      });
      files.forEach(function (f) { if (!seen[f.name] && f.type === 'file') rows.push({ id: '', file: f.name, title: f.name, access: /_pw\./.test(f.name) ? 'password' : 'public', date: '', sha: f.sha }); });
      if (!rows.length) { box.innerHTML = '<p class="muted">' + T('lib_empty') + '</p>'; return; }
      box.innerHTML = '<table class="board lib"><thead><tr><th>' + T('th_kind') + '</th><th>' + T('th_title') + '</th><th>' + T('th_date') + '</th><th></th></tr></thead><tbody>' +
        rows.map(function (r, i) {
          return '<tr><td>' + (r.access === 'password' ? '🔒 ' + T('a_pw') : '🔓 ' + T('a_public')) + '</td><td><strong>' + esc(r.title) + '</strong><br><span class="muted small">' + esc(r.file) +
            '</span></td><td class="c-date">' + esc(r.date || '–') + '</td><td><button type="button" class="btn btn--sm adm-del" data-i="' + i + '">' + T('del') + '</button></td></tr>';
        }).join('') + '</tbody></table>';
      box.querySelectorAll('.adm-del').forEach(function (btn) {
        btn.addEventListener('click', function () { remove(rows[+btn.getAttribute('data-i')], btn); });
      });
    }).catch(function (e) { box.innerHTML = '<p class="adm-msg adm-msg--err">' + T('list_fail', esc(e.message)) + '</p>'; });
  }

  function remove(r, btn) {
    if (!window.confirm(T('del_ask', r.title))) return;
    btn.disabled = true; btn.textContent = T('deleting');
    var p = r.sha ? delFile(DIR + '/' + r.file, r.sha, 'Library: remove ' + r.file) : Promise.resolve();
    p.then(function () {
      if (!r.id) return;
      return updateYml(function (text) {
        var y = blocks(text);
        y.items = y.items.filter(function (b) { return field(b, 'id') !== r.id; });
        return y.head.concat([].concat.apply([], y.items)).join('\n').replace(/\n*$/, '\n');
      }, 'Library: remove ' + r.id);
    }).then(function () { msg($('#adm-status'), T('deleted'), 'ok'); return refresh(); })
      .catch(function (e) { btn.disabled = false; btn.textContent = T('del'); msg($('#adm-status'), T('del_fail', e.message), 'err'); });
  }

  /* ── 업로드 ── */
  function makeZip(file, password) {
    var Z = window.zip; Z.configure({ useWebWorkers: false });
    var w = new Z.ZipWriter(new Z.BlobWriter('application/zip'), { password: password, encryptionStrength: 3 });
    return w.add(file.name, new Z.BlobReader(file)).then(function () { return w.close(); });
  }

  function upload(ev) {
    ev.preventDefault();
    var st = $('#adm-status'), f = $('#adm-file').files[0], acc = document.querySelector('input[name="adm-acc"]:checked').value;
    var t = { ko: $('#adm-t-ko').value.trim(), en: $('#adm-t-en').value.trim(), ja: $('#adm-t-ja').value.trim(), fr: $('#adm-t-fr').value.trim() };
    var d = { ko: $('#adm-d-ko').value.trim(), en: $('#adm-d-en').value.trim(), ja: $('#adm-d-ja').value.trim(), fr: $('#adm-d-fr').value.trim() };
    var pw = $('#adm-pw').value, pw2 = $('#adm-pw2').value, master = $('#adm-master') ? $('#adm-master').value : '';
    if (!f) return msg(st, T('need_file'), 'err');
    if (f.size > MAX) return msg(st, T('too_big50'), 'err');
    if (!t.ko) return msg(st, T('need_ko'), 'err');
    if (acc === 'password' && pw.length < 8) return msg(st, T('pw_short'), 'err');
    if (acc === 'password' && pw !== pw2) return msg(st, T('pw_mismatch'), 'err');
    ['en', 'ja', 'fr'].forEach(function (l) { t[l] = t[l] || t.ko; d[l] = d[l] || d.ko; });

    var btn = $('#adm-submit'); btn.disabled = true;
    var date = today(), m = f.name.match(/(\.[A-Za-z0-9]{1,8})$/), ext = acc === 'password' ? '.zip' : (m ? m[1].toLowerCase() : '');
    var base = date + '-' + slug(f.name.replace(/\.[^.]*$/, '')), name = base + ext;
    msg(st, acc === 'password' ? T('zipping') : T('reading'));
    var blobP = acc === 'password' ? makeZip(f, pw) : Promise.resolve(f);
    var size;
    blobP.then(function (blob) {
      size = blob.size;
      return getFile(DIR + '/' + name).then(function (ex) {          // 같은 이름이 있으면 번호 붙이기
        if (ex) { base += '-' + Date.now().toString(36).slice(-4); name = base + ext; }
        msg(st, T('uploading', human(size)));
        return blobToB64(blob);
      });
    }).then(function (b64) {
      return putFile(DIR + '/' + name, b64, 'Library: add ' + name);
    }).then(function () {
      msg(st, T('listing'));
      var J = JSON.stringify, entry = [
        '- id: ' + J(base),
        '  file: ' + J(name),
        '  size: ' + J(human(size)),
        '  date: ' + date,
        '  access: ' + acc,
        '  title: {"ko": ' + J(t.ko) + ', "en": ' + J(t.en) + ', "ja": ' + J(t.ja) + ', "fr": ' + J(t.fr) + '}'
      ];
      if (d.ko) entry.push('  desc: {"ko": ' + J(d.ko) + ', "en": ' + J(d.en) + ', "ja": ' + J(d.ja) + ', "fr": ' + J(d.fr) + '}');
      return updateYml(function (text) {
        var y = blocks(text);
        y.items.unshift(entry);                                        // 최신 자료를 맨 위에
        return y.head.concat([].concat.apply([], y.items)).join('\n').replace(/\n*$/, '\n');
      }, 'Library: list ' + name);
    }).then(function () {
      return acc === 'password' && master ? recordInVault(name, pw, date, master) : null;
    }).then(function (vmsg) {
      msg(st, T('added', name) + (acc === 'password' ? ' ' + (vmsg || T('pw_keep')) : ''), 'ok');
      $('#adm-form').reset(); togglePw(); return refresh();
    }).catch(function (e) { msg(st, T('fail', e.message), 'err'); })
      .then(function () { btn.disabled = false; });
  }

  /* 암호 금고(_vault/library-passwords.json)에 새 자료의 비밀번호를 등록일과 함께 암호화해 기록 */
  function recordInVault(name, pw, date, master) {
    var V = window.GFVault; if (!V) return Promise.resolve('');
    function attempt(n) {
      return getFile(V.PATH).then(function (f) {
        if (!f) return T('v_none');
        return V.open(JSON.parse(b64ToText(f.content)), master).then(function (v) {
          V.setPw(v, name, pw, '', date);
          return V.seal(v);
        }).then(function (text) { return putFile(V.PATH, textToB64(text), 'Library passwords: record ' + name + ' (encrypted)', f.sha); })
          .then(function () { return T('v_done'); });
      }).catch(function (e) {
        if (n < 2 && (e.status === 409 || e.status === 422)) return attempt(n + 1);
        return T('v_fail', e.message);
      });
    }
    return attempt(0);
  }

  function togglePw() {
    var on = document.querySelector('input[name="adm-acc"]:checked').value === 'password';
    $('#adm-pwbox').hidden = !on;
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (!$('#adm-login')) return;
    $('#adm-login-form').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var t = $('#adm-token').value.trim(); if (!t) return;
      msg($('#adm-login-msg'), T('checking'));
      login(t, $('#adm-remember').checked).then(function () { $('#adm-token').value = ''; })
        .catch(function (e) { msg($('#adm-login-msg'), T('login_fail', e.message), 'err'); });
    });
    $('#adm-logout').addEventListener('click', function () { forget(); token = null; location.reload(); });
    $('#adm-form').addEventListener('submit', upload);
    document.querySelectorAll('input[name="adm-acc"]').forEach(function (r) { r.addEventListener('change', togglePw); });
    togglePw();
    var saved = store(); if (saved) login(saved).catch(function () { forget(); });
  });
})();
