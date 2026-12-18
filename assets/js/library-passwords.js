/* 자료실 암호 관리: 자료별·일자별 암호를 보고, 기록하고, 바꿉니다.
   - 금고(_vault/library-passwords.json)는 pw-vault.js 가 마스터 암호로 암호화/복호화
   - 암호 변경 = 브라우저에서 zip 을 풀어 새 암호로 다시 잠그고, zip·금고·library.yml(크기)을 한 커밋으로 저장 */
(function () {
  'use strict';
  var REPO = 'gaiquantum/gaiquantum.github.io', BRANCH = 'main', API = 'https://api.github.com';
  var YML = '_data/library.yml', DIR = 'downloads', KEY = 'gfrc_admin_token', IDLE = 10 * 60e3;
  var $ = function (s) { return document.querySelector(s); };
  var V = window.GFVault;
  var token = null, vault = null, vaultExists = false, rows = [], idleTimer = null;

  function store() { try { return localStorage.getItem(KEY) || sessionStorage.getItem(KEY); } catch (e) { return null; } }
  function save(t, remember) { try { (remember ? localStorage : sessionStorage).setItem(KEY, t); } catch (e) {} }
  function forget() { try { localStorage.removeItem(KEY); sessionStorage.removeItem(KEY); } catch (e) {} }
  function msg(el, text, kind) { el.textContent = text; el.className = 'adm-msg' + (kind ? ' adm-msg--' + kind : ''); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function hdrs(accept) { return { 'Authorization': 'Bearer ' + token, 'Accept': accept || 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' }; }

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
  var dec = new TextDecoder();
  function b64ToText(b) { var s = atob(b.replace(/\n/g, '')), u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return dec.decode(u); }
  function bytesToB64(u) { var s = '', CH = 0x8000; for (var i = 0; i < u.length; i += CH) s += String.fromCharCode.apply(null, u.subarray(i, i + CH)); return btoa(s); }
  function cpath(p) { return p.split('/').map(encodeURIComponent).join('/'); }
  function getFile(p, ref) { return gh('/repos/' + REPO + '/contents/' + cpath(p) + '?ref=' + (ref || BRANCH), { allow404: true }); }
  function human(n) { return n >= 1048576 ? (n / 1048576).toFixed(1) + 'MB' : Math.max(1, Math.round(n / 1024)) + 'KB'; }

  /* zip 원본 바이트: blob API (100MB 까지) */
  function fetchBytes(sha) {
    return fetch(API + '/repos/' + REPO + '/git/blobs/' + sha, { headers: hdrs('application/vnd.github.raw'), cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error('파일을 내려받지 못했습니다 (HTTP ' + r.status + ')');
      return r.arrayBuffer();
    }).then(function (ab) { return new Uint8Array(ab); });
  }

  /* 여러 파일 + 금고 + library.yml 을 한 커밋으로. 중간에 다른 커밋이 끼면 다시 시도 */
  function commit(blobs, mutateYml, message) {
    function attempt(n) {
      var base;
      return gh('/repos/' + REPO + '/git/ref/heads/' + BRANCH).then(function (ref) {
        base = ref.object.sha;
        return Promise.all([gh('/repos/' + REPO + '/git/commits/' + base), V.seal(vault), mutateYml ? getFile(YML, base) : null]);
      }).then(function (r) {
        var tree = blobs.map(function (b) { return { path: DIR + '/' + b.file, mode: '100644', type: 'blob', sha: b.sha }; });
        tree.push({ path: V.PATH, mode: '100644', type: 'blob', content: r[1] });
        if (mutateYml && r[2]) tree.push({ path: YML, mode: '100644', type: 'blob', content: mutateYml(b64ToText(r[2].content)) });
        return gh('/repos/' + REPO + '/git/trees', { method: 'POST', body: { base_tree: r[0].tree.sha, tree: tree } });
      }).then(function (t) {
        return gh('/repos/' + REPO + '/git/commits', { method: 'POST', body: { message: message, tree: t.sha, parents: [base] } });
      }).then(function (c) {
        return gh('/repos/' + REPO + '/git/refs/heads/' + BRANCH, { method: 'PATCH', body: { sha: c.sha } });
      }).catch(function (e) { if (n < 3 && (e.status === 409 || e.status === 422)) return attempt(n + 1); throw e; });
    }
    return attempt(0).then(function () { vaultExists = true; });
  }

  /* library.yml: "- id:" 로 시작하는 블록 */
  function blocks(text) {
    var head = [], items = [], cur = null;
    text.split('\n').forEach(function (l) { if (/^- id:/.test(l)) { cur = [l]; items.push(cur); } else if (cur) cur.push(l); else head.push(l); });
    return { head: head, items: items };
  }
  function join(y) { return y.head.concat([].concat.apply([], y.items)).join('\n').replace(/\n*$/, '\n'); }
  function field(block, name) {
    var m = block.join('\n').match(new RegExp('(?:^- |\\n  )' + name + ':\\s*(.*)'));
    return m ? m[1].trim().replace(/^"|"$/g, '') : '';
  }
  function koTitle(block) {
    var m = block.join('\n').match(/title:\s*\{\s*"?ko"?:\s*"((?:[^"\\]|\\.)*)"/);
    return m ? JSON.parse('"' + m[1] + '"') : field(block, 'id');
  }
  function setSizes(sizes) {                       // 다시 잠근 zip 의 크기를 목록에 반영
    return function (text) {
      var y = blocks(text);
      y.items.forEach(function (b) {
        var f = field(b, 'file');
        if (!sizes[f]) return;
        for (var i = 0; i < b.length; i++) if (/^  size:/.test(b[i])) { b[i] = '  size: "' + sizes[f] + '"'; return; }
      });
      return join(y);
    };
  }

  /* ── zip 처리 (zip.js) ── */
  function Z() { var z = window.zip; z.configure({ useWebWorkers: false }); return z; }
  function badPw(e) { return /password/i.test(String(e && e.message)); }
  /* 암호가 맞는지: 가장 작은 암호화 항목 하나를 끝까지 풀어 무결성(HMAC/CRC)까지 확인 */
  function testZip(bytes, pw) {
    var z = Z(), r = new z.ZipReader(new z.Uint8ArrayReader(bytes));
    return r.getEntries().then(function (es) {
      var enc = es.filter(function (e) { return !e.directory && e.encrypted; }).sort(function (a, b) { return a.compressedSize - b.compressedSize; });
      if (!enc.length) throw new Error('이 zip 에는 암호가 걸려 있지 않습니다.');
      return enc[0].getData(new z.Uint8ArrayWriter(), { password: pw, checkSignature: true });
    }).then(function () { r.close(); return true; }, function (e) {
      r.close();
      if (badPw(e)) return false;
      throw e;
    });
  }
  /* 현재 암호로 풀어 새 암호(AES-256)로 다시 잠금. 파일 이름·폴더·수정 시각은 그대로 */
  function reencrypt(bytes, oldPw, newPw) {
    var z = Z(), r = new z.ZipReader(new z.Uint8ArrayReader(bytes)), w = new z.ZipWriter(new z.Uint8ArrayWriter(), { password: newPw, encryptionStrength: 3 });
    return r.getEntries().then(function (es) {
      return es.reduce(function (p, e) {
        return p.then(function () {
          if (e.directory) return w.add(e.filename, null, { directory: true, lastModDate: e.lastModDate });
          return e.getData(new z.Uint8ArrayWriter(), { password: oldPw, checkSignature: true }).then(function (data) {
            return w.add(e.filename, new z.Uint8ArrayReader(data), { lastModDate: e.lastModDate, comment: e.comment });
          });
        });
      }, Promise.resolve());
    }).then(function () { r.close(); return w.close(); }).catch(function (e) {
      r.close();
      if (badPw(e)) throw new Error('현재 암호가 맞지 않아 zip 을 풀 수 없습니다.');
      throw e;
    });
  }

  /* ── 로그인 → 금고 열기 ── */
  function login(t, remember) {
    token = t;
    return gh('/repos/' + REPO).then(function (r) {
      if (!r.permissions || !r.permissions.push) throw new Error('이 토큰에는 저장소 쓰기 권한이 없습니다.');
      if (remember !== undefined) save(t, remember);
      $('#pwm-login').hidden = true;
      return showUnlock();
    }).catch(function (e) { token = null; throw e; });
  }
  var storedVault = null;
  function showUnlock() {
    return getFile(V.PATH).then(function (f) {
      storedVault = f ? JSON.parse(b64ToText(f.content)) : null; vaultExists = !!f;
      var first = !f;
      $('#pwm-master2-wrap').hidden = !first; $('#pwm-create-note').hidden = !first;
      $('#pwm-unlock-btn').textContent = first ? '금고 만들기' : '금고 열기';
      $('#pwm-master').setAttribute('autocomplete', first ? 'new-password' : 'current-password');
      if (first) $('#pwm-unlock-lead').innerHTML = '아직 암호 금고가 없습니다. 앞으로 자료별 암호를 잠가 둘 <b>마스터 암호</b>를 정해 주세요. 저장소에는 풀 수 없는 암호문만 올라갑니다.';
      $('#pwm-unlock').hidden = false; $('#pwm-master').focus();
    });
  }
  function unlock(ev) {
    ev.preventDefault();
    var m = $('#pwm-master').value, st = $('#pwm-unlock-msg');
    if (!m) return;
    var p;
    if (!vaultExists) {
      if (m.length < 10) return msg(st, '마스터 암호는 10자 이상으로 정해 주세요.', 'err');
      if (m !== $('#pwm-master2').value) return msg(st, '마스터 암호 확인이 일치하지 않습니다.', 'err');
      msg(st, '금고를 만드는 중…');
      p = V.create(m).then(function (v) { vault = v; return commit([], null, 'Library passwords: create encrypted vault'); });
    } else {
      msg(st, '여는 중…');
      p = V.open(storedVault, m).then(function (v) { vault = v; });
    }
    p.then(function () {
      $('#pwm-master').value = ''; $('#pwm-master2').value = ''; msg(st, '');
      $('#pwm-unlock').hidden = true; $('#pwm-main').hidden = false; touch();
      return refresh();
    }).catch(function (e) { msg(st, e.message, 'err'); });
  }
  function lock() {
    vault = null; rows = []; $('#pwm-list').innerHTML = ''; $('#pwm-main').hidden = true;
    if ($('#pwm-dlg').open) $('#pwm-dlg').close();
    clearTimeout(idleTimer);
    if (token) showUnlock();
  }
  function touch() { clearTimeout(idleTimer); if (vault) idleTimer = setTimeout(function () { lock(); msg($('#pwm-unlock-msg'), '10분 동안 조작이 없어 금고를 잠갔습니다.', ''); }, IDLE); }

  /* ── 목록 ── */
  function refresh() {
    var box = $('#pwm-list'); box.innerHTML = '<p class="muted">불러오는 중…</p>';
    return Promise.all([getFile(YML), gh('/repos/' + REPO + '/contents/' + DIR + '?ref=' + BRANCH, { allow404: true })]).then(function (res) {
      var y = res[0] ? blocks(b64ToText(res[0].content)) : { items: [] }, files = (res[1] || []).filter(function (f) { return f.type === 'file'; }), by = {}, seen = {};
      files.forEach(function (f) { by[f.name] = f; });
      rows = [];
      y.items.forEach(function (b) {
        var file = field(b, 'file'); seen[file] = 1;
        rows.push({ file: file, title: koTitle(b), access: field(b, 'access') || 'public', date: field(b, 'date'), size: field(b, 'size'), sha: by[file] && by[file].sha, exists: !!by[file] });
      });
      files.forEach(function (f) {
        if (seen[f.name]) return;
        var dm = f.name.match(/^(\d{4}-\d{2}-\d{2})-/);
        rows.push({ file: f.name, title: f.name, access: /_pw\./.test(f.name) ? 'password' : 'public', date: dm ? dm[1] : '', size: human(f.size), sha: f.sha, exists: true });
      });
      Object.keys(vault.data.files).forEach(function (fn) {    // 자료는 지워졌지만 금고에 남은 기록
        if (!rows.some(function (r) { return r.file === fn; })) rows.push({ file: fn, title: fn, access: 'password', date: vault.data.files[fn].since || '', exists: false, orphan: true });
      });
      // 확장자가 .zip 이 아닌 파일은 암호를 걸 수 없는 공개 자료
      rows.forEach(function (r) { if (r.access === 'password' && !/\.zip$/i.test(r.file)) r.access = 'public'; });
      rows.sort(function (a, b) { return (b.date || '').localeCompare(a.date || '') || a.file.localeCompare(b.file); });
      fillDates(); render();
    }).catch(function (e) { box.innerHTML = '<p class="adm-msg adm-msg--err">목록을 불러오지 못했습니다: ' + esc(e.message) + '</p>'; });
  }
  function fillDates() {
    var sel = $('#pwm-date'), cur = sel.value, ds = [];
    rows.forEach(function (r) { var d = r.date || '날짜 없음'; if (ds.indexOf(d) < 0) ds.push(d); });
    sel.innerHTML = '<option value="">전체 날짜</option>' + ds.map(function (d) { return '<option>' + esc(d) + '</option>'; }).join('');
    if (ds.indexOf(cur) >= 0) sel.value = cur;
  }
  function visible() {
    var d = $('#pwm-date').value, q = $('#pwm-q').value.trim().toLowerCase(), pub = $('#pwm-showpub').checked;
    return rows.filter(function (r) {
      if (!pub && r.access !== 'password') return false;
      if (d && (r.date || '날짜 없음') !== d) return false;
      if (q && (r.title + ' ' + r.file).toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
  }
  function render() {
    var box = $('#pwm-list'), list = visible(), groups = [], g = {};
    var pw = rows.filter(function (r) { return r.access === 'password' && !r.orphan; });
    var missing = pw.filter(function (r) { return !vault.data.files[r.file]; }).length;
    $('#pwm-summary').innerHTML = '🔒 암호 자료 <b>' + pw.length + '</b>건 · 금고에 기록됨 <b>' + (pw.length - missing) + '</b>건' +
      (missing ? ' · <span class="pwm-warn">기록 안 됨 ' + missing + '건 — “암호 기록”으로 현재 암호를 넣어 주세요</span>' : '');
    if (!list.length) { box.innerHTML = '<p class="muted">해당하는 자료가 없습니다.</p>'; return; }
    list.forEach(function (r) { var d = r.date || '날짜 없음'; if (!g[d]) { g[d] = []; groups.push(d); } g[d].push(r); });
    box.innerHTML = groups.map(function (d) {
      var n = g[d].filter(function (r) { return r.access === 'password' && r.exists; }).length;
      return '<div class="pwm-group"><div class="pwm-ghead"><h3>📅 ' + esc(d) + ' <span class="muted small">' + g[d].length + '건</span></h3>' +
        (n > 1 ? '<button type="button" class="btn btn--sm" data-act="batch" data-date="' + esc(d) + '">이 날짜 ' + n + '건 암호 일괄 변경</button>' : '') + '</div>' +
        '<table class="board lib pwm-table"><thead><tr><th>자료</th><th>현재 암호</th><th>적용일</th><th></th></tr></thead><tbody>' +
        g[d].map(rowHtml).join('') + '</tbody></table></div>';
    }).join('');
  }
  function rowHtml(r) {
    var i = rows.indexOf(r), e = vault.data.files[r.file], h = (e && e.history) || [];
    var who = '<strong>' + esc(r.title) + '</strong><br><span class="muted small">' + esc(r.file) + (r.size ? ' · ' + esc(r.size) : '') + '</span>';
    if (r.access !== 'password') return '<tr class="pwm-pub"><td>' + who + '</td><td colspan="3" class="muted small">🔓 공개 자료 (암호 없음)</td></tr>';
    var pwCell = e ? '<code class="pwm-pw" data-i="' + i + '">••••••••</code> <button type="button" class="btn btn--xs" data-act="show" data-i="' + i + '">보기</button> <button type="button" class="btn btn--xs" data-act="copy" data-i="' + i + '">복사</button>' +
      (e.note ? '<br><span class="muted small">' + esc(e.note) + '</span>' : '') : '<span class="pwm-warn small">기록 안 됨</span>';
    var acts = r.orphan
      ? '<span class="muted small">자료 삭제됨</span> <button type="button" class="btn btn--xs" data-act="drop" data-i="' + i + '">기록 지우기</button>'
      : (r.exists ? '<button type="button" class="btn btn--xs btn--gold" data-act="change" data-i="' + i + '">암호 변경</button> ' +
          '<button type="button" class="btn btn--xs" data-act="record" data-i="' + i + '">' + (e ? '기록 수정' : '암호 기록') + '</button> ' +
          (e ? '<button type="button" class="btn btn--xs" data-act="test" data-i="' + i + '">확인</button>' : '')
        : '<span class="muted small">파일 없음</span>');
    var hist = h.length ? '<tr class="pwm-hist" data-i="' + i + '" hidden><td colspan="4"><b class="small">지난 암호</b><ul class="small">' + h.map(function (x, k) {
      return '<li>' + esc(x.from || '?') + ' ~ ' + esc(x.to || '?') + ' : <code class="pwm-old" data-i="' + i + '" data-k="' + k + '">••••••••</code>' + (x.note ? ' — ' + esc(x.note) : '') + '</li>';
    }).join('') + '</ul></td></tr>' : '';
    return '<tr><td>' + who + '</td><td>' + pwCell + '</td><td class="c-date">' + esc((e && e.since) || '–') +
      (h.length ? '<br><button type="button" class="btn btn--xs" data-act="hist" data-i="' + i + '">이력 ' + h.length + '</button>' : '') +
      '</td><td class="pwm-acts">' + acts + '</td></tr>' + hist;
  }

  function onList(ev) {
    var b = ev.target.closest('button[data-act]'); if (!b) return;
    touch();
    var act = b.getAttribute('data-act'), r = rows[+b.getAttribute('data-i')];
    if (act === 'show') {
      var c = document.querySelector('.pwm-pw[data-i="' + b.getAttribute('data-i') + '"]'), on = b.textContent === '보기';
      c.textContent = on ? vault.data.files[r.file].pw : '••••••••'; b.textContent = on ? '숨기기' : '보기';
    } else if (act === 'copy') {
      navigator.clipboard.writeText(vault.data.files[r.file].pw).then(function () { msg($('#pwm-status'), '복사했습니다: ' + r.file, 'ok'); }, function () { msg($('#pwm-status'), '복사하지 못했습니다. “보기”로 확인해 주세요.', 'err'); });
    } else if (act === 'hist') {
      var tr = document.querySelector('.pwm-hist[data-i="' + b.getAttribute('data-i') + '"]'); tr.hidden = !tr.hidden;
      tr.querySelectorAll('.pwm-old').forEach(function (c) { c.textContent = tr.hidden ? '••••••••' : vault.data.files[r.file].history[+c.getAttribute('data-k')].pw; });
    } else if (act === 'test') testOne(r, b);
    else if (act === 'drop') dropOne(r, b);
    else if (act === 'batch') openDlg('batch', rows.filter(function (x) { return (x.date || '날짜 없음') === b.getAttribute('data-date') && x.access === 'password' && x.exists; }));
    else openDlg(act, [r]);
  }

  function testOne(r, b) {
    b.disabled = true; b.textContent = '확인 중…';
    fetchBytes(r.sha).then(function (bytes) { return testZip(bytes, vault.data.files[r.file].pw); }).then(function (ok) {
      msg($('#pwm-status'), ok ? '✓ ' + r.file + ' — 금고의 암호로 zip 이 열립니다.' : '✗ ' + r.file + ' — 금고의 암호로 열리지 않습니다. “기록 수정”으로 실제 암호를 넣어 주세요.', ok ? 'ok' : 'err');
    }).catch(function (e) { msg($('#pwm-status'), '확인 실패: ' + e.message, 'err'); })
      .then(function () { b.disabled = false; b.textContent = '확인'; });
  }
  function dropOne(r, b) {
    if (!window.confirm(r.file + ' 의 암호 기록(이력 포함)을 금고에서 지울까요?')) return;
    b.disabled = true; V.dropFile(vault, r.file);
    commit([], null, 'Library passwords: forget deleted file').then(function () { msg($('#pwm-status'), '지웠습니다.', 'ok'); return refresh(); })
      .catch(function (e) { b.disabled = false; msg($('#pwm-status'), '실패: ' + e.message, 'err'); });
  }

  /* ── 기록 / 변경 / 일괄 변경 대화상자 ── */
  var dlg = { mode: null, targets: [] };
  function openDlg(mode, targets) {
    if (!targets.length) return;
    dlg.mode = mode; dlg.targets = targets;
    var known = targets.every(function (r) { return vault.data.files[r.file]; });
    $('#pwm-dlg-title').textContent = mode === 'record' ? '현재 암호 기록' : mode === 'batch' ? '날짜별 암호 일괄 변경' : '암호 변경';
    $('#pwm-dlg-target').innerHTML = targets.map(function (r) { return '• ' + esc(r.title) + ' <span class="muted">(' + esc(r.file) + ')</span>'; }).join('<br>') +
      (mode === 'record' ? '<br><span class="muted">zip 은 그대로 두고, 지금 걸려 있는 암호를 금고에 적어 둡니다. 저장 전에 그 암호로 zip 이 열리는지 확인합니다.</span>'
        : '<br><span class="muted">zip 을 새 암호로 다시 잠가 같은 이름으로 올립니다' + (targets.length > 1 ? ' (모두 같은 새 암호)' : '') + '.</span>');
    // record: 현재 암호 = 입력할 값 / change: 금고에 없으면 현재 암호를 받아야 함
    $('#pwm-old-wrap').hidden = mode !== 'record' && known;
    $('#pwm-old-label').textContent = mode === 'record' ? 'zip 에 걸려 있는 현재 암호' : '현재 zip 암호 (금고에 기록이 없어 필요)';
    $('#pwm-old').type = mode === 'record' ? 'text' : 'password';
    $('#pwm-new-wrap').hidden = mode === 'record';
    var e0 = vault.data.files[targets[0].file];
    $('#pwm-old').value = mode === 'record' && e0 ? e0.pw : '';
    $('#pwm-new').value = ''; $('#pwm-new2').value = '';
    $('#pwm-since').value = mode === 'record' ? ((e0 && e0.since) || targets[0].date || V.today()) : V.today();
    $('#pwm-note').value = mode === 'record' && e0 ? (e0.note || '') : '';
    $('#pwm-dlg-ok').disabled = false; $('#pwm-dlg-ok').textContent = mode === 'record' ? '확인 후 기록' : '다시 잠그고 저장';
    msg($('#pwm-dlg-msg'), '');
    $('#pwm-dlg').showModal();
  }

  function submitDlg(ev) {
    var btn = ev.submitter;
    if (btn && btn.value === 'cancel') return;
    ev.preventDefault(); touch();
    var st = $('#pwm-dlg-msg'), old = $('#pwm-old').value, nw = $('#pwm-new').value.trim(), since = $('#pwm-since').value || V.today(), note = $('#pwm-note').value.trim();
    var ok = $('#pwm-dlg-ok');
    if (dlg.mode === 'record') {
      if (!old) return msg(st, '현재 암호를 입력해 주세요.', 'err');
      var r = dlg.targets[0];
      ok.disabled = true; msg(st, 'zip 이 이 암호로 열리는지 확인하는 중…');
      return fetchBytes(r.sha).then(function (bytes) { return testZip(bytes, old); }).then(function (good) {
        if (!good) throw new Error('이 암호로는 zip 이 열리지 않습니다. 다시 확인해 주세요.');
        var e = vault.data.files[r.file];
        if (e && e.pw === old) { e.since = since; e.note = note; } else V.setPw(vault, r.file, old, note, since);
        msg(st, '금고에 저장하는 중…');
        return commit([], null, 'Library passwords: record password (encrypted)');
      }).then(done).catch(fail);
    }
    if (nw.length < 8) return msg(st, '새 암호는 8자 이상으로 정해 주세요.', 'err');
    if (nw !== $('#pwm-new2').value.trim()) return msg(st, '새 암호 확인이 일치하지 않습니다.', 'err');
    var needOld = !$('#pwm-old-wrap').hidden;
    if (needOld && !old) return msg(st, '현재 zip 암호를 입력해 주세요.', 'err');
    ok.disabled = true;
    var out = [], sizes = {}, ts = dlg.targets;
    ts.reduce(function (p, r, k) {
      return p.then(function () {
        var cur = vault.data.files[r.file] ? vault.data.files[r.file].pw : old;
        if (cur === nw) throw new Error(r.file + ': 새 암호가 현재 암호와 같습니다.');
        msg(st, '(' + (k + 1) + '/' + ts.length + ') ' + r.file + ' 내려받아 다시 잠그는 중…');
        return fetchBytes(r.sha).then(function (bytes) { return reencrypt(bytes, cur, nw); }).then(function (zipBytes) {
          return testZip(zipBytes, nw).then(function (good) {           // 새 암호로 열리는지 한 번 더 확인
            if (!good) throw new Error(r.file + ': 다시 잠근 zip 확인에 실패했습니다.');
            sizes[r.file] = human(zipBytes.length);
            msg(st, '(' + (k + 1) + '/' + ts.length + ') ' + r.file + ' 올리는 중… (' + human(zipBytes.length) + ')');
            return gh('/repos/' + REPO + '/git/blobs', { method: 'POST', body: { encoding: 'base64', content: bytesToB64(zipBytes) } });
          }).then(function (b) { out.push({ file: r.file, sha: b.sha }); });
        });
      });
    }, Promise.resolve()).then(function () {
      ts.forEach(function (r) { V.setPw(vault, r.file, nw, note, since); });
      msg(st, '저장하는 중 (zip ' + out.length + '개 + 암호 금고, 한 번에)…');
      return commit(out, setSizes(sizes), 'Library passwords: re-encrypt ' + (ts.length === 1 ? ts[0].file : ts.length + ' files of ' + (ts[0].date || 'one date')));
    }).then(done).catch(function (e) {
      // 커밋 전에 실패하면 금고 변경도 되돌리기 위해 다시 연 상태로 복구
      fail(e);
    });
  }
  function done() {
    $('#pwm-dlg').close();
    msg($('#pwm-status'), '저장했습니다. 파일 변경은 1~2분 뒤 홈페이지 자료실에 반영됩니다.', 'ok');
    return refresh();
  }
  function fail(e) {
    $('#pwm-dlg-ok').disabled = false;
    msg($('#pwm-dlg-msg'), '실패: ' + e.message, 'err');
    reloadVault();
  }
  /* 저장에 실패하면 메모리 속 금고가 저장소와 어긋날 수 있으니, 저장소의 금고를 같은 키로 다시 읽음 */
  function reloadVault() {
    getFile(V.PATH).then(function (f) {
      if (!f || !vault) return;
      var s = JSON.parse(b64ToText(f.content));
      return crypto.subtle.decrypt({ name: 'AES-GCM', iv: Uint8Array.from(atob(s.iv), function (c) { return c.charCodeAt(0); }) }, vault.key,
        Uint8Array.from(atob(s.data), function (c) { return c.charCodeAt(0); })).then(function (pt) {
        var d = JSON.parse(new TextDecoder().decode(pt)); d.files = d.files || {}; vault.data = d; render();
      });
    }).catch(function () {});
  }

  /* ── 마스터 암호 변경 ── */
  function changeMaster(ev) {
    ev.preventDefault(); touch();
    var st = $('#pwm-rk-msg'), cur = $('#pwm-rk-cur').value, m1 = $('#pwm-rk-new').value, m2 = $('#pwm-rk-new2').value;
    if (m1.length < 10) return msg(st, '새 마스터 암호는 10자 이상이어야 합니다.', 'err');
    if (m1 !== m2) return msg(st, '새 마스터 암호 확인이 일치하지 않습니다.', 'err');
    msg(st, '확인 중…');
    getFile(V.PATH).then(function (f) { return V.open(JSON.parse(b64ToText(f.content)), cur); }).then(function () {
      return V.rekey(vault, m1);
    }).then(function (v) { vault = v; return commit([], null, 'Library passwords: change master key'); }).then(function () {
      $('#pwm-rk-form').reset(); $('#pwm-rk').open = false;
      msg($('#pwm-status'), '마스터 암호를 바꿨습니다. 다음부터 새 마스터 암호로 여세요.', 'ok'); msg(st, '');
    }).catch(function (e) { msg(st, e.message === '마스터 암호가 맞지 않습니다.' ? '지금 마스터 암호가 맞지 않습니다.' : '실패: ' + e.message, 'err'); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (!$('#pwm-login')) return;
    if (!window.crypto || !crypto.subtle) { $('#pwm-login').hidden = false; msg($('#pwm-login-msg'), '이 브라우저(또는 http 주소)에서는 암호 기능을 쓸 수 없습니다. https 주소로 열어 주세요.', 'err'); return; }
    $('#pwm-login-form').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var t = $('#pwm-token').value.trim(); if (!t) return;
      msg($('#pwm-login-msg'), '확인 중…');
      login(t, $('#pwm-remember').checked).then(function () { $('#pwm-token').value = ''; })
        .catch(function (e) { msg($('#pwm-login-msg'), '로그인 실패: ' + e.message, 'err'); });
    });
    $('#pwm-unlock-form').addEventListener('submit', unlock);
    $('#pwm-lock').addEventListener('click', lock);
    $('#pwm-rk-form').addEventListener('submit', changeMaster);
    $('#pwm-list').addEventListener('click', onList);
    ['#pwm-date', '#pwm-showpub'].forEach(function (s) { $(s).addEventListener('change', function () { touch(); render(); }); });
    $('#pwm-q').addEventListener('input', function () { touch(); render(); });
    $('#pwm-dlg-form').addEventListener('submit', submitDlg);
    $('#pwm-gen').addEventListener('click', function () { var p = V.generate(12); $('#pwm-new').value = p; $('#pwm-new2').value = p; });
    document.addEventListener('keydown', touch);
    window.addEventListener('pagehide', function () { vault = null; });
    var saved = store();
    if (saved) login(saved).catch(function () { forget(); $('#pwm-login').hidden = false; });
    else $('#pwm-login').hidden = false;
  });
})();
