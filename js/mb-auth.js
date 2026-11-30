/* MansNU-MBI auth: Supabase Auth on the separate "MansNU-MBI Backend" project.
   Loaded by mb-header.js on every page. Exposes window.MB_AUTH. */
(function () {
  'use strict';
  if (window.MB_AUTH) return;
  var URL_ = 'https://zlqbyrooiunzcbqmzlod.supabase.co';
  var KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpscWJ5cm9vaXVuemNicW16bG9kIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYwMDU5MjYsImV4cCI6MjExMTU4MTkyNn0.XWJQIMVMiBDJ9ushc8lUEDqPTav27s01rNmzALGwpRI';
  var A = window.MB_AUTH = { client: null, user: null, profile: null, isAdmin: false };
  var resolveReady;
  A.ready = new Promise(function (r) { resolveReady = r; });

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  function paint() {
    var out = document.getElementById('acctSignedOut');
    var inn = document.getElementById('acctSignedIn');
    if (!out || !inn) return;
    var u = A.user;
    if (!u) { out.style.display = 'inline-flex'; inn.classList.remove('visible'); return; }
    out.style.display = 'none';
    inn.classList.add('visible');
    inn.style.cursor = 'pointer';
    inn.onclick = function () { location.href = 'auth.html'; };
    var p = A.profile || {};
    var name = p.full_name || p.username || (u.email ? u.email.split('@')[0] : 'Account');
    var nameEl = document.getElementById('acctName'), sub = document.getElementById('acctSubstat'), pfp = document.getElementById('acctPfp');
    if (nameEl) nameEl.textContent = name;
    if (sub) sub.textContent = p.username ? '@' + p.username : (u.email || '');
    if (pfp) {
      if (p.pfp) pfp.innerHTML = '<img src="' + esc(p.pfp) + '" alt="" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">';
      else pfp.textContent = name.trim().charAt(0).toUpperCase();
    }
  }

  function paintMenu() {
    var menu = document.getElementById('burgerMenu');
    if (!menu) return;
    var old = document.getElementById('mbAdminLink');
    if (old) old.remove();
    if (A.isAdmin) {
      var a = document.createElement('a');
      a.id = 'mbAdminLink'; a.href = 'admin.html'; a.textContent = 'Admin';
      var hr = menu.querySelector('hr');
      if (hr && hr.nextSibling) hr.parentNode.insertBefore(a, hr.nextSibling); else menu.appendChild(a);
    }
  }

  async function load(session) {
    A.user = session && session.user ? session.user : null;
    A.profile = null; A.isAdmin = false;
    if (A.user && A.client) {
      try {
        var r = await A.client.from('profiles').select('username,full_name,pfp').eq('id', A.user.id).maybeSingle();
        A.profile = r.data || null;
        var ad = await A.client.rpc('is_admin');
        A.isAdmin = ad.data === true;
      } catch (e) { console.warn('profile lookup failed', e); }
    }
    paint(); paintMenu();
    window.dispatchEvent(new CustomEvent('mb-auth-changed', { detail: { user: A.user, profile: A.profile, isAdmin: A.isAdmin } }));
  }
  A.refresh = function () { return A.client.auth.getSession().then(function (r) { return load(r.data.session); }); };

  function start() {
    try {
      A.client = window.supabase.createClient(URL_, KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
    } catch (e) { console.warn('auth init failed', e); resolveReady(A); paint(); return; }
    window.MB_SB = A.client;
    A.client.auth.onAuthStateChange(function (ev, session) {
      setTimeout(function () { load(session).then(function () { resolveReady(A); }); }, 0);
    });
    A.client.auth.getSession().then(function (r) { return load(r.data.session); }).then(function () { resolveReady(A); });
  }

  function boot() {
    var link = document.getElementById('acctSignedOut');
    if (link) link.setAttribute('href', 'auth.html');
    if (window.supabase && window.supabase.createClient) return start();
    var s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
    s.onload = start;
    s.onerror = function () { console.warn('supabase-js failed to load'); resolveReady(A); };
    document.head.appendChild(s);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
