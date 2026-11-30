/* MansNU-MBI backend (separate Supabase project "MansNU-MBI Backend").
   The anon key is public by design; row-level security allows anonymous
   visitors to INSERT submissions only and to READ published content. */
(function () {
  'use strict';
  var URL_ = 'https://zlqbyrooiunzcbqmzlod.supabase.co';
  var KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpscWJ5cm9vaXVuemNicW16bG9kIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYwMDU5MjYsImV4cCI6MjExMTU4MTkyNn0.XWJQIMVMiBDJ9ushc8lUEDqPTav27s01rNmzALGwpRI';
  function req(method, path, body) {
    return fetch(URL_ + '/rest/v1/' + path, {
      method: method,
      headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: body ? JSON.stringify(body) : undefined
    });
  }
  window.MB_BACKEND = {
    url: URL_,
    anonKey: KEY,
    insert: function (table, row) { return req('POST', table, row).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return true; }); },
    // Published content for a sector, ordered: [{kind, slug, position, data}]
    content: function (sector) {
      return fetch(URL_ + '/rest/v1/content_items?select=kind,slug,position,data&published=eq.true&sector=eq.' + encodeURIComponent(sector) + '&order=position', { headers: { apikey: KEY } }).then(function (r) { return r.json(); });
    },
    subscribe: function (email, source) { return this.insert('newsletter_subscribers', { email: email, source: source || 'site' }); }
  };

  /* ---- Content from the database, with the bundled JS data as fallback ---- */
  var cache = null;
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function getJSON(path) {
    return fetch(URL_ + '/rest/v1/' + path, { headers: { apikey: KEY } }).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
  }
  function load() {
    if (cache) return cache;
    var timeout = new Promise(function (_, rej) { setTimeout(function () { rej(new Error('timeout')); }, 2500); });
    cache = Promise.race([
      Promise.all([getJSON('content_items?select=sector,kind,slug,position,data&published=eq.true&order=position'), getJSON('site_settings?select=key,value')]),
      timeout
    ]).then(function (r) {
      var items = r[0] || [], settings = {};
      (r[1] || []).forEach(function (s) { settings[s.key] = s.value; });
      function by(sector, kind) {
        return items.filter(function (i) { return i.sector === sector && i.kind === kind; }).sort(function (a, b) {
          return a.position - b.position || String(a.slug).localeCompare(String(b.slug), undefined, { numeric: true });
        });
      }
      return { by: by, settings: settings, ok: items.length > 0 };
    }).catch(function (e) { console.warn('[MB] using bundled content:', e.message); return null; });
    return cache;
  }
  function data(rows) { return rows.map(function (r) { return r.data; }); }

  function applyLogistics(db) {
    var D = window.MB_LOGISTICS_DATA; if (!D) return;
    var p = data(db.by('logistics', 'platform')), c = data(db.by('logistics', 'category'));
    if (p.length) D.platforms = p;
    if (c.length) D.categories = c;
  }
  function applyRelations(db) {
    var C = window.MB_RELATIONS_CONFIG; if (!C) return;
    var t = data(db.by('relations', 'track')), pr = data(db.by('relations', 'protocol')), af = data(db.by('relations', 'affiliation'));
    if (t.length) C.TRACKS = t;
    if (pr.length) C.PROTOCOL = pr;
    if (af.length) C.AFFILIATIONS = af;
    if (typeof db.settings.relations_contact_email === 'string') C.CONTACT_EMAIL = db.settings.relations_contact_email;
    if (db.settings.socials && typeof db.settings.socials === 'object') C.SOCIALS = db.settings.socials;
  }
  function applyMedia(db) {
    if (typeof HERO_SLIDES === 'undefined' || typeof MEDIA_ITEMS === 'undefined' || typeof GALLERY_ITEMS === 'undefined' || typeof ROWS === 'undefined' || typeof ART === 'undefined') return;
    function fill(arr, rows) {
      if (!rows.length) return;
      arr.length = 0;
      rows.forEach(function (d) { var o = Object.assign({}, d); if (o.img && ART[o.img]) o.img = ART[o.img]; arr.push(o); });
    }
    fill(HERO_SLIDES, data(db.by('media', 'hero')));
    fill(MEDIA_ITEMS, data(db.by('media', 'item')));
    fill(GALLERY_ITEMS, data(db.by('media', 'gallery')));
    db.by('media', 'row').forEach(function (r) { if (r.data && Array.isArray(r.data.item_positions)) ROWS[r.slug] = r.data.item_positions; });
  }
  function applyResearch(db) {
    var strip = document.querySelector('.kpi-strip'), grid = document.getElementById('researchGrid');
    if (!strip || !grid) return;
    var k = data(db.by('research', 'kpi')), pg = data(db.by('research', 'program'));
    if (k.length) strip.innerHTML = k.map(function (d) { return '<div class="kpi-card"><div class="kpi-label">' + esc(d.label) + '</div><div class="kpi-value">' + esc(d.value) + '</div><div class="kpi-sub">' + esc(d.sub) + '</div></div>'; }).join('\n');
    if (pg.length) grid.innerHTML = pg.map(function (d) { return '<article class="info-card platform-card" data-search="' + esc(d.search || '') + '"><div class="section-label">' + esc(d.label) + '</div><h3 class="section-title">' + esc(d.title) + '</h3><p class="section-desc">' + esc(d.desc) + '</p></article>'; }).join('\n');
  }
  function applyAll(db) { if (!db || !db.ok) return; [applyLogistics, applyRelations, applyMedia, applyResearch].forEach(function (f) { try { f(db); } catch (e) { console.warn('[MB] apply failed', e); } }); }

  /* MB_LOAD(src): fetch content (max 2.5 s), apply it, then run the page script. */
  window.MB_LOAD = function (src) {
    load().then(applyAll).then(function () {
      var s = document.createElement('script'); s.src = src; s.async = false; document.head.appendChild(s);
    });
  };
  function research() { if (document.getElementById('researchGrid')) load().then(applyAll); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', research); else research();
})();
