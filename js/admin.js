/* MansNU-MBI admin. Every write is enforced server-side by row-level security (is_admin()). */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var A, C, body = $('admBody');
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function msg(t, bad) { var m = $('admMsg'); if (!t) { m.style.display = 'none'; return; } m.style.display = 'block'; m.textContent = t; m.style.color = bad ? 'var(--red,#c0392b)' : 'inherit'; }
  function err(e) { msg((e && e.message) || String(e), true); }
  function fld(label, inner) { return '<div class="form-group"><label>' + esc(label) + '</label>' + inner + '</div>'; }
  var SECTORS = ['logistics', 'research', 'relations', 'media'];

  /* ---------- Articles ---------- */
  function articlesList() {
    msg('');
    C.from('articles').select('id,title,status,sector,is_hero,views,published_at,created_at').order('created_at', { ascending: false }).then(function (r) {
      if (r.error) return err(r.error);
      var rows = r.data.map(function (a) {
        return '<tr><td>' + esc(a.title) + (a.is_hero ? ' <b>(hero)</b>' : '') + '</td><td>' + esc(a.sector || '') + '</td><td>' + esc(a.status) + '</td><td>' + a.views + '</td><td><button class="btn btn-secondary" data-edit="' + a.id + '">Edit</button></td></tr>';
      }).join('');
      body.innerHTML = '<p><button class="btn btn-secondary" id="newArt">+ New article</button></p>' +
        '<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:14px"><thead><tr style="text-align:left"><th>Title</th><th>Sector</th><th>Status</th><th>Views</th><th></th></tr></thead><tbody>' + (rows || '<tr><td colspan="5">No articles yet.</td></tr>') + '</tbody></table></div>';
      $('newArt').onclick = function () { articleForm(null); };
      body.querySelectorAll('[data-edit]').forEach(function (b) { b.onclick = function () { C.from('articles').select('*').eq('id', b.getAttribute('data-edit')).single().then(function (r) { if (r.error) return err(r.error); articleForm(r.data); }); }; });
    });
  }
  function articleForm(a) {
    a = a || { title: '', excerpt: '', content: '', image_url: '', sector: '', status: 'draft', is_hero: false };
    body.innerHTML = '<form id="artForm" class="info-card" style="padding:20px;max-width:760px">' +
      fld('Title', '<input class="form-control" id="aTitle" maxlength="250" value="' + esc(a.title) + '">') +
      fld('Excerpt (shown on cards)', '<textarea class="form-control" id="aExcerpt" maxlength="500" style="min-height:70px">' + esc(a.excerpt) + '</textarea>') +
      fld('Content (blank line between paragraphs)', '<textarea class="form-control" id="aContent" style="min-height:260px">' + esc(a.content) + '</textarea>') +
      fld('Cover image URL (https)', '<input class="form-control" id="aImg" value="' + esc(a.image_url) + '">') +
      fld('...or upload an image (jpg/png/webp/gif, max 3 MB)', '<input type="file" id="aFile" accept="image/jpeg,image/png,image/webp,image/gif">') +
      fld('Sector', '<select class="form-control" id="aSector"><option value="">None</option>' + SECTORS.map(function (s) { return '<option' + (a.sector === s ? ' selected' : '') + '>' + s + '</option>'; }).join('') + '</select>') +
      fld('Status', '<select class="form-control" id="aStatus"><option' + (a.status === 'draft' ? ' selected' : '') + '>draft</option><option' + (a.status === 'published' ? ' selected' : '') + '>published</option></select>') +
      '<div class="form-group"><label><input type="checkbox" id="aHero"' + (a.is_hero ? ' checked' : '') + '> Feature as the homepage hero (published articles only)</label></div>' +
      '<button class="submit-btn" type="submit">Save article</button>' +
      '<div style="display:flex;gap:10px;margin-top:12px;flex-wrap:wrap"><button type="button" class="btn btn-secondary" id="aBack">Back</button>' + (a.id ? '<button type="button" class="btn btn-secondary" id="aDel">Delete</button>' : '') + '</div></form>';
    $('aBack').onclick = articlesList;
    if (a.id) $('aDel').onclick = function () { if (confirm('Delete this article permanently?')) C.from('articles').delete().eq('id', a.id).then(function (r) { if (r.error) return err(r.error); msg('Deleted.'); articlesList(); }); };
    $('artForm').onsubmit = async function (e) {
      e.preventDefault(); msg('');
      try {
        var img = $('aImg').value.trim(), f = $('aFile').files[0];
        if (f) {
          if (f.size > 3145728) throw new Error('Image is over 3 MB.');
          var ext = (f.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '');
          var path = Date.now() + '-' + Math.random().toString(36).slice(2, 8) + '.' + ext;
          var up = await C.storage.from('article-images').upload(path, f, { contentType: f.type });
          if (up.error) throw up.error;
          img = C.storage.from('article-images').getPublicUrl(path).data.publicUrl;
        }
        if (img && !/^https:\/\//i.test(img)) throw new Error('Image URL must start with https://');
        var status = $('aStatus').value, hero = $('aHero').checked && status === 'published';
        var row = { title: $('aTitle').value.trim(), excerpt: $('aExcerpt').value.trim() || null, content: $('aContent').value, image_url: img || null, sector: $('aSector').value || null, status: status, is_hero: false };
        if (!row.title) throw new Error('Title is required.');
        if (status === 'published' && !a.published_at) row.published_at = new Date().toISOString();
        var res = a.id ? await C.from('articles').update(row).eq('id', a.id).select('id').single() : await C.from('articles').insert(row).select('id').single();
        if (res.error) throw res.error;
        if (hero) {
          var h = await C.from('articles').update({ is_hero: false }).eq('is_hero', true); if (h.error) throw h.error;
          var h2 = await C.from('articles').update({ is_hero: true }).eq('id', res.data.id); if (h2.error) throw h2.error;
        }
        msg('Saved.'); articlesList();
      } catch (ex) { err(ex); }
    };
  }

  /* ---------- Content items ---------- */
  var curSector = 'logistics';
  function contentList() {
    msg('');
    C.from('content_items').select('*').eq('sector', curSector).order('kind').order('position').then(function (r) {
      if (r.error) return err(r.error);
      var rows = r.data.map(function (c) {
        var t = c.data && (c.data.title || c.data.name || c.data.label || c.data.heading) || c.slug;
        return '<tr><td>' + esc(c.kind) + '</td><td>' + esc(t) + '</td><td>' + c.position + '</td><td>' + (c.published ? 'yes' : 'hidden') + '</td><td><button class="btn btn-secondary" data-id="' + c.id + '">Edit</button></td></tr>';
      }).join('');
      body.innerHTML = '<p>Sector: <select class="form-control" id="cSec" style="display:inline-block;width:auto">' + SECTORS.map(function (s) { return '<option' + (s === curSector ? ' selected' : '') + '>' + s + '</option>'; }).join('') + '</select> <button class="btn btn-secondary" id="cNew">+ New item</button></p>' +
        '<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:14px"><thead><tr style="text-align:left"><th>Kind</th><th>Title</th><th>Pos</th><th>Shown</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div>';
      $('cSec').onchange = function () { curSector = this.value; contentList(); };
      $('cNew').onclick = function () { contentForm(null, r.data); };
      body.querySelectorAll('[data-id]').forEach(function (b) { b.onclick = function () { contentForm(r.data.filter(function (c) { return c.id === b.getAttribute('data-id'); })[0], r.data); }; });
    });
  }
  function contentForm(c, all) {
    var kinds = Array.from(new Set(all.map(function (x) { return x.kind; })));
    var isNew = !c;
    var d = c ? c.data : {};
    var h = '<form id="cForm" class="info-card" style="padding:20px;max-width:760px">';
    h += isNew ? fld('Kind', '<input class="form-control" id="cKind" list="kinds" placeholder="e.g. ' + esc(kinds[0] || 'item') + '"><datalist id="kinds">' + kinds.map(function (k) { return '<option>' + esc(k) + '</option>'; }).join('') + '</datalist>') + fld('Slug (unique id, letters/numbers/dashes)', '<input class="form-control" id="cSlug">') : '<p style="font-size:13px;opacity:.75">' + esc(c.kind) + ' / ' + esc(c.slug) + '</p>';
    h += fld('Position (sort order)', '<input class="form-control" id="cPos" type="number" value="' + (c ? c.position : all.length) + '">');
    h += '<div class="form-group"><label><input type="checkbox" id="cPub"' + (!c || c.published ? ' checked' : '') + '> Shown on the site</label></div>';
    if (isNew) h += '<p style="font-size:13px;opacity:.75">Fields: paste JSON, or save and edit. Tip: copy the shape of an existing item of the same kind.</p>' + fld('Data (JSON)', '<textarea class="form-control" id="cJson" style="min-height:160px;font-family:monospace">{}</textarea>');
    else Object.keys(d).forEach(function (k) {
      var v = d[k], complex = typeof v === 'object' && v !== null;
      var long = complex || String(v).length > 70;
      h += fld(k + (complex ? ' (JSON)' : ''), long ? '<textarea class="form-control" data-k="' + esc(k) + '" data-t="' + (complex ? 'json' : typeof v) + '" style="min-height:110px' + (complex ? ';font-family:monospace' : '') + '">' + esc(complex ? JSON.stringify(v, null, 2) : v) + '</textarea>' : '<input class="form-control" data-k="' + esc(k) + '" data-t="' + typeof v + '" value="' + esc(v) + '">');
    });
    h += '<button class="submit-btn" type="submit">Save</button><div style="display:flex;gap:10px;margin-top:12px"><button type="button" class="btn btn-secondary" id="cBack">Back</button>' + (c ? '<button type="button" class="btn btn-secondary" id="cDel">Delete</button>' : '') + '</div></form>';
    body.innerHTML = h;
    $('cBack').onclick = contentList;
    if (c) $('cDel').onclick = function () { if (confirm('Delete this item permanently?')) C.from('content_items').delete().eq('id', c.id).then(function (r) { if (r.error) return err(r.error); contentList(); }); };
    $('cForm').onsubmit = function (e) {
      e.preventDefault(); msg('');
      try {
        var data;
        if (isNew) data = JSON.parse($('cJson').value || '{}');
        else { data = {}; body.querySelectorAll('[data-k]').forEach(function (el) { var t = el.getAttribute('data-t'), v = el.value; data[el.getAttribute('data-k')] = t === 'json' ? JSON.parse(v) : (t === 'number' ? Number(v) : (t === 'boolean' ? v === 'true' : v)); }); }
        var row = { position: parseInt($('cPos').value, 10) || 0, published: $('cPub').checked, data: data, updated_at: new Date().toISOString() };
        var p;
        if (isNew) {
          row.sector = curSector; row.kind = $('cKind').value.trim(); row.slug = $('cSlug').value.trim();
          if (!row.kind || !/^[a-z0-9-_]+$/i.test(row.slug)) throw new Error('Kind and a simple slug are required.');
          p = C.from('content_items').insert(row);
        } else p = C.from('content_items').update(row).eq('id', c.id);
        p.then(function (r) { if (r.error) return err(r.error); msg('Saved.'); contentList(); });
      } catch (ex) { err(ex); }
    };
  }

  /* ---------- Submissions ---------- */
  function subsView() {
    msg('');
    Promise.all([
      C.from('partnership_inquiries').select('*').order('created_at', { ascending: false }).limit(100),
      C.from('logistics_suggestions').select('*').order('created_at', { ascending: false }).limit(100),
      C.from('newsletter_subscribers').select('*').order('created_at', { ascending: false }).limit(500)
    ]).then(function (rs) {
      rs.forEach(function (r) { if (r.error) err(r.error); });
      function card(table, title, fields, statuses) {
        return '<div class="info-card" style="padding:14px;margin-bottom:12px"><div style="font-size:12px;opacity:.7">' + new Date(title.t).toLocaleString() + '</div>' + fields + (statuses ? '<div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap"><select class="form-control" style="width:auto" data-st="' + table + ':' + title.id + '">' + statuses.map(function (s) { return '<option' + (s === title.status ? ' selected' : '') + '>' + s + '</option>'; }).join('') + '</select><input class="form-control" style="flex:1;min-width:160px" placeholder="Notes" data-nt="' + table + ':' + title.id + '" value="' + esc(title.admin_notes || '') + '"><button class="btn btn-secondary" data-sv="' + table + ':' + title.id + '">Save</button></div>' : '') + '</div>';
      }
      var h = '<h2 class="section-title">Partnership inquiries (' + (rs[0].data || []).length + ')</h2>';
      (rs[0].data || []).forEach(function (i) { h += card('partnership_inquiries', { t: i.created_at, id: i.id, status: i.status, admin_notes: i.admin_notes }, '<b>' + esc(i.org_name) + '</b> (' + esc(i.org_type || '') + ') &middot; ' + esc(i.rep_name) + ' &middot; <a href="mailto:' + esc(i.rep_email) + '">' + esc(i.rep_email) + '</a><br>Track: ' + esc(i.partnership_track || '') + ' &middot; Ref ' + esc(i.ref_id) + '<p style="margin-top:6px;white-space:pre-wrap">' + esc(i.proposal_scope) + '</p>', ['new', 'reviewing', 'replied', 'closed']); });
      h += '<h2 class="section-title" style="margin-top:24px">Logistics suggestions (' + (rs[1].data || []).length + ')</h2>';
      (rs[1].data || []).forEach(function (i) { h += card('logistics_suggestions', { t: i.created_at, id: i.id, status: i.status, admin_notes: i.admin_notes }, '<b>' + esc(i.tool_name) + '</b> (' + esc(i.suggestion_type || '') + ') &middot; ' + esc(i.contact || 'no contact') + '<p style="margin-top:6px;white-space:pre-wrap">' + esc(i.details) + '</p>', ['new', 'reviewing', 'done', 'closed']); });
      h += '<h2 class="section-title" style="margin-top:24px">Newsletter subscribers (' + (rs[2].data || []).length + ')</h2><p style="font-size:14px;line-height:1.8">' + (rs[2].data || []).map(function (s) { return esc(s.email); }).join('<br>') + '</p>';
      body.innerHTML = h;
      body.querySelectorAll('[data-sv]').forEach(function (b) {
        b.onclick = function () {
          var k = b.getAttribute('data-sv'), p = k.split(':');
          C.from(p[0]).update({ status: body.querySelector('[data-st="' + k + '"]').value, admin_notes: body.querySelector('[data-nt="' + k + '"]').value || null }).eq('id', p[1]).then(function (r) { if (r.error) return err(r.error); msg('Saved.'); });
        };
      });
    });
  }

  /* ---------- Settings ---------- */
  function settingsView() {
    msg('');
    C.from('site_settings').select('*').order('key').then(function (r) {
      if (r.error) return err(r.error);
      body.innerHTML = '<div style="max-width:760px">' + r.data.map(function (s) { return '<div class="info-card" style="padding:14px;margin-bottom:12px"><b>' + esc(s.key) + '</b><textarea class="form-control" data-sk="' + esc(s.key) + '" style="min-height:90px;font-family:monospace;margin-top:8px">' + esc(JSON.stringify(s.value, null, 2)) + '</textarea><button class="btn btn-secondary" style="margin-top:8px" data-ss="' + esc(s.key) + '">Save</button></div>'; }).join('') +
        '<div class="info-card" style="padding:14px"><b>Add setting</b><input class="form-control" id="nsKey" placeholder="key" style="margin:8px 0"><textarea class="form-control" id="nsVal" style="min-height:70px;font-family:monospace">""</textarea><button class="btn btn-secondary" style="margin-top:8px" id="nsAdd">Add</button></div></div>';
      body.querySelectorAll('[data-ss]').forEach(function (b) { b.onclick = function () { try { var k = b.getAttribute('data-ss'); C.from('site_settings').upsert({ key: k, value: JSON.parse(body.querySelector('[data-sk="' + k + '"]').value), updated_at: new Date().toISOString() }).then(function (x) { if (x.error) return err(x.error); msg('Saved.'); }); } catch (ex) { err(ex); } }; });
      $('nsAdd').onclick = function () { try { C.from('site_settings').upsert({ key: $('nsKey').value.trim(), value: JSON.parse($('nsVal').value) }).then(function (x) { if (x.error) return err(x.error); settingsView(); }); } catch (ex) { err(ex); } };
    });
  }

  var VIEWS = { articles: articlesList, content: contentList, subs: subsView, settings: settingsView };
  function boot() {
    if (!window.MB_AUTH) return setTimeout(boot, 50);
    A = window.MB_AUTH;
    A.ready.then(function () {
      C = A.client;
      if (!A.user) { $('admGate').innerHTML = 'Please <a href="auth.html">sign in</a> first.'; return; }
      if (!A.isAdmin) { $('admGate').textContent = 'This account does not have admin access.'; return; }
      $('admGate').style.display = 'none'; $('admApp').style.display = 'block';
      $('admTabs').querySelectorAll('[data-tab]').forEach(function (b) { b.onclick = function () { VIEWS[b.getAttribute('data-tab')](); }; });
      articlesList();
    });
  }
  boot();
})();
