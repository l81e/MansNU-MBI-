(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var mode = 'in';
  var A = null;
  function msg(t, bad) { var m = $('authMsg'); if (!t) { m.style.display = 'none'; return; } m.style.display = 'block'; m.textContent = t; m.style.color = bad ? 'var(--red, #c0392b)' : 'inherit'; }
  function show(v) { ['viewIn', 'viewReset', 'viewAcct'].forEach(function (x) { $(x).style.display = x === v ? 'block' : 'none'; }); }
  function setMode(m) {
    mode = m;
    var up = m === 'up';
    $('gName').style.display = up ? 'block' : 'none';
    $('gPass').style.display = m === 'forgot' ? 'none' : 'block';
    $('authSubmit').textContent = m === 'forgot' ? 'Send reset link' : (up ? 'Create account' : 'Sign in');
    $('authTitle').textContent = m === 'forgot' ? 'Reset password' : (up ? 'Create account' : 'Sign in');
    $('fPass').setAttribute('autocomplete', up ? 'new-password' : 'current-password');
    $('tabIn').style.opacity = m === 'in' ? 1 : .55; $('tabUp').style.opacity = up ? 1 : .55;
    msg('');
  }
  function renderAcct() {
    var u = A.user; if (!u) return;
    $('authTitle').textContent = 'Your account';
    $('authSub').textContent = 'Signed in.';
    $('acctEmail').textContent = u.email || '';
    var p = A.profile || {};
    $('pName').value = p.full_name || ''; $('pUser').value = p.username || '';
    $('adminBtn').style.display = A.isAdmin ? 'inline-flex' : 'none';
    show('viewAcct');
  }
  function go() {
    var recovery = /type=recovery/.test(location.hash) || sessionStorage.getItem('mb_recovery') === '1';
    if (recovery && A.user) { $('authTitle').textContent = 'Set a new password'; $('authSub').textContent = ''; show('viewReset'); return; }
    if (A.user) renderAcct(); else { $('authTitle').textContent = 'Sign in'; $('authSub').textContent = 'Use your MansNU MBI account.'; show('viewIn'); setMode(mode === 'forgot' ? 'in' : mode); }
  }
  if (/type=recovery/.test(location.hash)) sessionStorage.setItem('mb_recovery', '1');
  $('tabIn').onclick = function () { setMode('in'); };
  $('tabUp').onclick = function () { setMode('up'); };
  $('forgotLink').onclick = function (e) { e.preventDefault(); setMode('forgot'); };
  var back = location.origin + location.pathname.replace(/[^/]*$/, '') + 'auth.html';
  $('authForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var email = $('fEmail').value.trim(), pass = $('fPass').value, c = A.client;
    if (!c) return msg('Sign-in is unavailable right now. Please try again later.', true);
    if (!/^\S+@\S+\.\S+$/.test(email)) return msg('Enter a valid email address.', true);
    var btn = $('authSubmit'); btn.disabled = true; msg('');
    var p;
    if (mode === 'forgot') p = c.auth.resetPasswordForEmail(email, { redirectTo: back }).then(function (r) { if (r.error) throw r.error; msg('If that email has an account, a reset link is on its way.'); });
    else {
      if (pass.length < 8) { btn.disabled = false; return msg('Password must be at least 8 characters.', true); }
      if (mode === 'up') p = c.auth.signUp({ email: email, password: pass, options: { emailRedirectTo: back, data: { full_name: $('fName').value.trim() } } }).then(function (r) {
        if (r.error) throw r.error;
        if (!r.data.session) msg('Account created. Check your email to confirm it, then sign in.');
      });
      else p = c.auth.signInWithPassword({ email: email, password: pass }).then(function (r) { if (r.error) throw r.error; });
    }
    p.catch(function (err) { msg(err && err.message ? err.message : 'Something went wrong.', true); }).then(function () { btn.disabled = false; });
  });
  $('resetForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var pw = $('rPass').value; if (pw.length < 8) return msg('Password must be at least 8 characters.', true);
    A.client.auth.updateUser({ password: pw }).then(function (r) {
      if (r.error) return msg(r.error.message, true);
      sessionStorage.removeItem('mb_recovery'); history.replaceState(null, '', location.pathname); msg('Password updated.'); go();
    });
  });
  $('profForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var un = $('pUser').value.trim().toLowerCase(), fn = $('pName').value.trim();
    if (un && !/^[a-z0-9_.]{3,30}$/.test(un)) return msg('Username: 3-30 letters, numbers, . or _', true);
    A.client.from('profiles').upsert({ id: A.user.id, username: un || null, full_name: fn || null }).then(function (r) {
      if (r.error) return msg(/duplicate|unique/i.test(r.error.message) ? 'That username is taken.' : r.error.message, true);
      msg('Profile saved.'); A.refresh();
    });
  });
  $('outBtn').onclick = function () { A.client.auth.signOut().then(function () { msg('Signed out.'); }); };
  function boot() {
    if (!window.MB_AUTH) return setTimeout(boot, 50);
    A = window.MB_AUTH;
    window.addEventListener('mb-auth-changed', go);
    A.ready.then(go);
  }
  boot();
})();
