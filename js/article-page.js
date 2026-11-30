(function () {
  'use strict';
  var URL_ = 'https://zlqbyrooiunzcbqmzlod.supabase.co';
  var KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpscWJ5cm9vaXVuemNicW16bG9kIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYwMDU5MjYsImV4cCI6MjExMTU4MTkyNn0.XWJQIMVMiBDJ9ushc8lUEDqPTav27s01rNmzALGwpRI';
  var wrap = document.getElementById('artWrap');
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function safeImg(u) { return /^https:\/\//i.test(u || '') ? u : ''; }
  function fail(t) { wrap.innerHTML = '<h1 class="page-title">Article not found</h1><p class="page-sub">' + esc(t) + '</p>'; }
  var id = parseInt(new URLSearchParams(location.search).get('id'), 10);
  if (!id) return fail('No article was specified.');
  fetch(URL_ + '/rest/v1/articles?select=id,title,excerpt,content,image_url,sector,published_at&status=eq.published&id=eq.' + id, { headers: { apikey: KEY } })
    .then(function (r) { return r.json(); })
    .then(function (rows) {
      var a = rows && rows[0];
      if (!a) return fail('This article does not exist or is not published.');
      document.title = a.title + ' | MedicineBank MansNU MBI';
      var paras = String(a.content || '').split(/\n{2,}/).map(function (p) { return '<p style="margin:0 0 1em;line-height:1.75">' + esc(p).replace(/\n/g, '<br>') + '</p>'; }).join('');
      var date = a.published_at ? new Date(a.published_at).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : '';
      var img = safeImg(a.image_url);
      wrap.innerHTML = (a.sector ? '<span class="page-title-badge">' + esc(a.sector) + '</span>' : '') +
        '<h1 class="page-title">' + esc(a.title) + '</h1>' +
        (date ? '<p class="page-sub">' + esc(date) + '</p>' : '') +
        (img ? '<img src="' + esc(img) + '" alt="" style="width:100%;border-radius:10px;margin:8px 0 20px;display:block">' : '') +
        '<div>' + paras + '</div>';
      fetch(URL_ + '/rest/v1/rpc/increment_article_views', { method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_id: id }) }).catch(function () {});
    })
    .catch(function () { fail('Could not load the article. Please try again.'); });
})();
