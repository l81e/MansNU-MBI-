/* MedicineBank - Media sector behaviour (adapted to the shared mb-chrome.js header, menu, theme and search). */
(function () {
'use strict';
/* ── YouTube thumbnails ──────────────────────────────────────────
   Any item in data.js may carry `youtube:` (link or bare ID). Cards,
   gallery tiles, hero slides and search hits then render the video
   thumbnail with all the existing effects (scrim, grain, hover, snap).
   Fallback chain if a thumbnail fails: maxres -> hq -> item's `img`. */
function youtubeId(u) {
  if (!u) return null;
  var s = String(u).trim();
  var m = s.match(/(?:youtube\.com\/(?:watch\?[^#]*v=|shorts\/|embed\/|v\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  if (m) return m[1];
  return /^[A-Za-z0-9_-]{11}$/.test(s) ? s : null;
}
function itemImg(m, alt) {
  var a = typeof alt === 'string' ? alt : (m.title || '');
  var yid = youtubeId(m.youtube);
  if (!yid) return '<img src="' + m.img + '" alt="' + a + '" loading="lazy"/>';
  return '<img src="https://i.ytimg.com/vi/' + yid + '/maxresdefault.jpg" alt="' + a + '" loading="lazy"' +
    ' data-yt-id="' + yid + '" data-yt-step="0" data-yt-fallback="' + m.img + '"/>';
}
function ytAdvance(t) {
  if (t.dataset.ytStep === '0') {
    t.dataset.ytStep = '1';
    t.src = 'https://i.ytimg.com/vi/' + t.dataset.ytId + '/hqdefault.jpg';
  } else {
    delete t.dataset.ytId;
    if (t.dataset.ytFallback) t.src = t.dataset.ytFallback;
  }
}
/* YouTube serves a 120px placeholder (HTTP 200) for missing videos/qualities,
   so a failed thumbnail is detected on load by width, not only on error. */
document.addEventListener('load', function (e) {
  var t = e.target;
  if (!t || t.tagName !== 'IMG' || !t.dataset || !t.dataset.ytId) return;
  if (t.naturalWidth > 120) return;
  ytAdvance(t);
}, true);
document.addEventListener('error', function (e) {
  var t = e.target;
  if (!t || t.tagName !== 'IMG' || !t.dataset || !t.dataset.ytId) return;
  ytAdvance(t);
}, true);

/* ── Rendering ─────────────────────────────────────────────────── */

function renderHero() {
  var root = document.querySelector('.hero-carousel');
  if (!root || typeof HERO_SLIDES === 'undefined') return;
  var slides = HERO_SLIDES.map(function (s, i) {
    var vid = youtubeId(s.youtube);
    var watchUrl = vid ? 'https://www.youtube.com/watch?v=' + vid : 'https://www.youtube.com/@medicinebank.initiative';
    return '<div class="hero-slide' + (i === 0 ? ' active' : '') + '">' +
      itemImg(s, '') +
      '<div class="hero-caption">' +
        '<span class="hero-eyebrow">' + s.eyebrow + '</span>' +
        '<h1 class="hero-title">' + s.title + '</h1>' +
        '<p class="hero-dek">' + s.dek + '</p>' +
        '<div class="hero-actions">' +
          '<a class="hero-btn primary" href="' + watchUrl + '" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>' + s.cta + '</a>' +
          '<a class="hero-btn ghost" href="https://www.youtube.com/@medicinebank.initiative" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>Channel</a>' +
        '</div>' +
      '</div>' +
    '</div>';
  }).join('');
  root.insertAdjacentHTML('afterbegin', slides);
}

function cardHTML(m) {
  var inner = itemImg(m) +
    '<div class="card-scrim"></div>' +
    '<div class="card-play"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div>' +
    '<div class="card-meta"><p class="card-kind">' + m.kind + '</p><p class="card-title">' + m.title + '</p><p class="card-sub">' + m.sub + '</p></div>';
  var vid = youtubeId(m.youtube);
  if (vid) return '<a class="media-card" data-kind="' + m.kind + '" href="https://www.youtube.com/watch?v=' + vid + '" target="_blank" rel="noopener noreferrer">' + inner + '</a>';
  return '<div class="media-card" data-kind="' + m.kind + '">' + inner + '</div>';
}

function renderRows() {
  if (typeof ROWS === 'undefined') return;
  document.querySelectorAll('.row-scroller[data-row]').forEach(function (el) {
    var ids = ROWS[el.dataset.row] || [];
    el.innerHTML = ids.map(function (i) { return cardHTML(MEDIA_ITEMS[i - 1]); }).join('');
  });
}

function galleryItemHTML(g) {
  var inner = itemImg(g) +
    '<div class="g-scrim"></div><div class="g-meta"><p class="g-title">' + g.title + '</p><p class="g-sub">' + g.sub + '</p></div>';
  var vid = youtubeId(g.youtube);
  if (vid) return '<a class="gallery-item" href="https://www.youtube.com/watch?v=' + vid + '" target="_blank" rel="noopener noreferrer">' + inner + '</a>';
  return '<div class="gallery-item">' + inner + '</div>';
}

function renderGalleries() {
  if (typeof GALLERY_ITEMS === 'undefined') return;
  var home = document.getElementById('homeGallery');
  if (home) home.innerHTML = [0, 2, 4, 1, 5, 3].map(function (i) { return galleryItemHTML(GALLERY_ITEMS[i]); }).join('');
  var full = document.getElementById('fullGallery');
  if (full) full.innerHTML = GALLERY_ITEMS.map(galleryItemHTML).join('');
}

renderHero();
renderRows();
renderGalleries();


/* ── Hero carousel (crossfade) ─────────────────────────────────── */
(function hero() {
  var root = document.querySelector('.hero-carousel');
  if (!root) return;
  var slides = Array.prototype.slice.call(root.querySelectorAll('.hero-slide'));
  if (!slides.length) return;
  var dotsBox = root.querySelector('.hero-dots');
  var idx = 0, timer = null;
  if (dotsBox) slides.forEach(function (_, i) {
    var d = document.createElement('button');
    d.className = 'hero-dot' + (i === 0 ? ' active' : '');
    d.type = 'button';
    d.setAttribute('aria-label', 'Slide ' + (i + 1));
    d.addEventListener('click', function () { go(i); restart(); });
    dotsBox.appendChild(d);
  });
  var dots = dotsBox ? Array.prototype.slice.call(dotsBox.children) : [];
  function go(n) {
    idx = (n + slides.length) % slides.length;
    slides.forEach(function (s, i) { s.classList.toggle('active', i === idx); });
    dots.forEach(function (d, i) { d.classList.toggle('active', i === idx); });
  }
  function restart() { clearInterval(timer); timer = setInterval(function () { go(idx + 1); }, 6500); }
  var prev = root.querySelector('.hero-nav.prev');
  var next = root.querySelector('.hero-nav.next');
  if (prev) prev.addEventListener('click', function () { go(idx - 1); restart(); });
  if (next) next.addEventListener('click', function () { go(idx + 1); restart(); });
  root.addEventListener('mouseenter', function () { clearInterval(timer); });
  root.addEventListener('mouseleave', restart);
  go(0); restart();
})();

/* ── Row carousels (edge buttons) ──────────────────────────────── */
document.querySelectorAll('.row-wrap').forEach(function (wrap) {
  var scroller = wrap.querySelector('.row-scroller');
  if (!scroller) return;
  var step = function () { return Math.max(260, scroller.clientWidth * 0.8); };
  var prev = wrap.querySelector('.row-btn.prev');
  var next = wrap.querySelector('.row-btn.next');
  if (prev) prev.addEventListener('click', function () { scroller.scrollBy({ left: -step(), behavior: 'smooth' }); });
  if (next) next.addEventListener('click', function () { scroller.scrollBy({ left: step(), behavior: 'smooth' }); });
});

/* ── Reveal on scroll ──────────────────────────────────────────── */
(function reveal() {
  var els = document.querySelectorAll('.media-card, .gallery-item, .fade-up');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  els.forEach(function (el) { io.observe(el); });
})();

/* ── Search: plug the media catalogue into the shared search overlay ── */
if (window.MBChrome && typeof window.MBChrome.registerSearchProvider === 'function' && typeof MEDIA_ITEMS !== 'undefined') {
  window.MBChrome.registerSearchProvider(function (query) {
    var q = String(query || '').trim().toLowerCase();
    if (!q) return [];
    var out = [];
    MEDIA_ITEMS.forEach(function (m) {
      if ((m.kind + ' ' + m.title + ' ' + m.sub).toLowerCase().indexOf(q) !== -1) {
        out.push({ title: m.title, desc: m.sub, meta: m.kind, url: 'media.html' });
      }
    });
    (typeof GALLERY_ITEMS !== 'undefined' ? GALLERY_ITEMS : []).forEach(function (g) {
      if ((g.title + ' ' + g.sub).toLowerCase().indexOf(q) !== -1) {
        out.push({ title: g.title, desc: g.sub, meta: 'Gallery', url: 'media-gallery.html' });
      }
    });
    return out;
  });
}
})();
