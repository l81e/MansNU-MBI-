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
})();
