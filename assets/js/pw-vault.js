/* 자료실 암호 금고 (공용 모듈): 자료별·일자별 암호를 관리자의 "마스터 암호"로 암호화해
   저장소의 _vault/library-passwords.json 에 둡니다.
   - 암호화: PBKDF2-SHA256 (600,000회) → AES-256-GCM, 브라우저 WebCrypto 로만 처리
   - 저장소에는 암호문만 올라가며, 마스터 암호와 풀린 내용은 어디에도 저장되지 않습니다.
   - _vault/ 는 밑줄 폴더라 Jekyll 이 사이트로 내보내지 않습니다(홈페이지 주소로 열리지 않음). */
(function () {
  'use strict';
  var T = window.GFT;                             // 화면 문구: _data/admin_i18n.yml
  var PATH = '_vault/library-passwords.json', FORMAT = 'gfrc-vault-1', ITER = 600000;
  var enc = new TextEncoder(), dec = new TextDecoder();

  function b64(u) { var s = ''; for (var i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return btoa(s); }
  function unb64(s) { var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function rand(n) { var u = new Uint8Array(n); crypto.getRandomValues(u); return u; }

  function derive(master, salt, iter) {
    return crypto.subtle.importKey('raw', enc.encode(master), 'PBKDF2', false, ['deriveKey']).then(function (k) {
      return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: salt, iterations: iter || ITER }, k,
        { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
    });
  }

  /* 풀린 금고 = { key, salt, iter, data: { files: { 파일이름: 항목 } } }
     항목 = { pw, since:'YYYY-MM-DD', history:[{ pw, from, to, note }] } */
  function open(stored, master) {
    if (!stored || stored.format !== FORMAT) return Promise.reject(new Error(T('vault_format')));
    var salt = unb64(stored.salt), iter = stored.iter || ITER;
    return derive(master, salt, iter).then(function (key) {
      return crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(stored.iv) }, key, unb64(stored.data)).then(function (pt) {
        var data = JSON.parse(dec.decode(pt)); data.files = data.files || {};
        return { key: key, salt: salt, iter: iter, data: data };
      }, function () { var e = new Error(T('master_wrong')); e.code = 'master'; throw e; });
    });
  }
  function create(master) {
    var salt = rand(16);
    return derive(master, salt, ITER).then(function (key) { return { key: key, salt: salt, iter: ITER, data: { files: {}, created: today() } }; });
  }
  /* 마스터 암호를 바꿀 때: 새 소금(salt)·새 키로 같은 내용을 다시 잠급니다 */
  function rekey(v, master) {
    var salt = rand(16);
    return derive(master, salt, ITER).then(function (key) { return { key: key, salt: salt, iter: ITER, data: v.data }; });
  }
  function seal(v) {
    var iv = rand(12);
    v.data.updated = new Date().toISOString();
    return crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv }, v.key, enc.encode(JSON.stringify(v.data))).then(function (ct) {
      return JSON.stringify({
        format: FORMAT, note: '자료실 암호 금고 (AES-256-GCM 암호문). 관리자 페이지 /library-passwords.html 에서만 열립니다.',
        kdf: 'PBKDF2-SHA256', iter: v.iter, salt: b64(v.salt), iv: b64(iv), data: b64(new Uint8Array(ct))
      }, null, 1) + '\n';
    });
  }

  function today() { return new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10); }   // KST

  /* 한 파일의 암호를 기록/교체. 바뀌면 이전 암호는 사용 기간과 함께 이력으로 남깁니다 */
  function setPw(v, file, pw, note, date) {
    date = date || today();
    var e = v.data.files[file];
    if (e && e.pw === pw) return e;
    if (e) { e.history = e.history || []; e.history.unshift({ pw: e.pw, from: e.since || '', to: date, note: e.note || '' }); }
    else e = v.data.files[file] = { history: [] };
    e.pw = pw; e.since = date; e.note = note || '';
    return e;
  }
  /* 자료를 지웠을 때 금고 기록도 이력으로만 남기거나 지웁니다 */
  function dropFile(v, file) { delete v.data.files[file]; }

  /* 읽기 쉬운 임의 암호 (헷갈리는 0/O, 1/l/I 제외) */
  function generate(len) {
    var A = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789', out = '', n = len || 12, lim = 256 - 256 % A.length;
    while (out.length < n) { var u = rand(n * 2); for (var i = 0; i < u.length && out.length < n; i++) if (u[i] < lim) out += A[u[i] % A.length]; }
    return out.replace(/(.{4})(?=.)/g, '$1-');
  }

  window.GFVault = { PATH: PATH, open: open, create: create, rekey: rekey, seal: seal, setPw: setPw, dropFile: dropFile, generate: generate, today: today };
})();
