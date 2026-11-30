/* ==========================================================================
   MedicineBank — unified site header (single source of truth)
   Renders: top header bar, search overlay, burger menu, 4-sector tab bar.
   Edit the TABS / MENU data below once and every page updates.

   Usage (place where the header should appear, before js/mb-chrome.js):
     <script src="js/mb-header.js"
             data-active="log|res|rel|med"      (optional: highlights a tab)
             data-home="true"                    (index.html only)
             data-contact-href="mailto:..."      (optional; default relations.html#inquiry-desk)
             data-search-placeholder="..."
             data-search-hint="..."></script>
   ========================================================================== */
(function () {
  'use strict';

  var TABS = [
    { key: 'log', label: 'Logistics', href: 'logistics.html' },
    { key: 'res', label: 'Research',  href: 'research.html' },
    { key: 'rel', label: 'Relations', href: 'relations.html' },
    { key: 'med', label: 'Media',     href: 'media.html' }
  ];

  var ICON_USER = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';
  var ICON_SEARCH = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>';
  var ICON_SEARCH_SM = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>';
  var ICON_CLOSE = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
  var ICON_MEMBER = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>';
  var ICON_CAL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>';
  var ICON_SCOPE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  var script = document.currentScript;
  if (!script) return;
  var active = script.getAttribute('data-active') || '';
  var isHome = script.getAttribute('data-home') === 'true';
  var placeholder = script.getAttribute('data-search-placeholder') || 'Search...';
  var contactHref = script.getAttribute('data-contact-href') || 'relations.html#inquiry-desk';
  var hint = script.getAttribute('data-search-hint') || 'Start typing to search.';

  var tabsHtml = TABS.map(function (t) {
    var on = t.key === active;
    return '<li><a class="sector-tab ' + t.key + (on ? ' is-active' : '') + '" href="' + t.href + '"' +
      (on ? ' aria-current="page"' : '') + '>' + esc(t.label) + '</a></li>';
  }).join('\n      ');

  var newsletterLink = isHome
    ? '<a href="#newsletter" class="nav-link" data-target="newsletter">Newsletter</a>'
    : '<a href="index.html#newsletter">Newsletter</a>';

  var html =
    '<!-- HEADER (js/mb-header.js) -->\n' +
    '<header class="site-header">\n' +
    '  <a href="index.html" class="logo"><img src="IMG_8013.png" alt="MedicineBank" /></a>\n' +
    '  <div class="header-right">\n' +
    '    <button class="search-btn" id="searchBtn" type="button" aria-label="Search" aria-expanded="false">' + ICON_SEARCH + '</button>\n' +
    '    <button class="burger-btn" id="burgerBtn" type="button" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>\n' +
    '  </div>\n' +
    '</header>\n' +
    '<div class="search-overlay" id="searchOverlay" role="dialog" aria-modal="true" aria-label="Search">\n' +
    '  <div class="search-top">\n' +
    '    <div class="search-input-wrap">' + ICON_SEARCH_SM +
    '<input type="text" id="searchInput" placeholder="' + esc(placeholder) + '" autocomplete="off"></div>\n' +
    '    <button class="search-close-btn" id="searchCloseBtn" type="button" aria-label="Close search">' + ICON_CLOSE + '</button>\n' +
    '  </div>\n' +
    '  <div class="search-results" id="searchResults"><div class="newsletter-state">' + esc(hint) + '</div></div>\n' +
    '</div>\n' +
    '<nav class="burger-menu" id="burgerMenu" aria-label="Main menu">\n' +
    '  <div class="menu-account">\n' +
    '    <a class="menu-account-signed-out" id="acctSignedOut" href="auth.html">' + ICON_USER + ' Sign in</a>\n' +
    '    <div class="menu-account-signed-in" id="acctSignedIn">\n' +
    '      <div class="account-pfp" id="acctPfp">&ndash;</div>\n' +
    '      <div class="account-stats"><span class="account-name" id="acctName">&ndash;</span><span class="account-substat" id="acctSubstat">&ndash;</span></div>\n' +
    '    </div>\n' +
    '  </div>\n' +
    '  <div class="menu-section-label">Appearance</div>\n' +
    '  <div class="theme-toggle-row">\n' +
    '    <button class="theme-pill" data-theme="theme-light" type="button">Light</button>\n' +
    '    <button class="theme-pill" data-theme="theme-dark" type="button">Dark</button>\n' +
    '  </div>\n' +
    '  <hr>\n' +
    '  ' + newsletterLink + '\n' +
    '  <a href="auth.html">My Profile</a>\n' +
    '  <hr>\n' +
    '  <div class="menu-section-label">Quick Links</div>\n' +
    '  <a class="menu-quicklink" href="https://medicinebank.org/membership.php">' + ICON_MEMBER + ' Membership</a>\n' +
    '  <a class="menu-quicklink" href="https://medicinebank.org/calendar.php">' + ICON_CAL + ' Calendar</a>\n' +
    '  <a class="menu-quicklink" href="https://medicinebank.org/scope.php">' + ICON_SCOPE + ' Scope</a>\n' +
    '  <hr>\n' +
    '  <a href="https://medicinebank.org/about.php">About Us</a>\n' +
    '  <a href="' + esc(contactHref) + '">Contact</a>\n' +
    '  <a href="auth.html">Settings</a>\n' +
    '</nav>\n' +
    '<nav class="secondary-nav" id="secondary-nav" aria-label="Sectors">\n' +
    '  <ul>\n      ' + tabsHtml + '\n  </ul>\n' +
    '</nav>\n';

  script.insertAdjacentHTML('beforebegin', html);

  /* Account system (Supabase Auth, separate MansNU-MBI project) */
  var authSrc = (script.getAttribute('src') || 'js/mb-header.js').replace(/mb-header\.js.*$/, 'mb-auth.js');
  var as = document.createElement('script');
  as.src = authSrc;
  document.head.appendChild(as);
})();
