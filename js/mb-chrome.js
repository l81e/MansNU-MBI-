/**
 * MedicineBank Initiative (MansNU-MBI) — Shared Institutional Chrome Controller
 * Exposes window.MBChrome = { applyTheme, openModal, closeModal, showToast, registerSearchProvider, escapeHtml }
 */
(function () {
  'use strict';

  var THEME_STORAGE_KEY = 'mb_theme';
  var DEFAULT_THEME = 'theme-light';

  var searchProviders = [];
  var searchDebounceTimer = null;
  var toastTimer = null;
  var lastFocusedBeforeModal = null;

  function escapeHtml(value) {
    if (value === null || value === undefined) return '';
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeTheme(theme) {
    if (theme === 'dark' || theme === 'theme-dark') {
      return 'theme-dark';
    }
    return 'theme-light';
  }

  function getStoredTheme() {
    try {
      var stored = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (stored) return normalizeTheme(stored);
    } catch (e) {
      /* ignore storage errors */
    }
    if (document.body && document.body.classList.contains('theme-dark')) {
      return 'theme-dark';
    }
    return DEFAULT_THEME;
  }

  function applyTheme(theme) {
    var normalized = normalizeTheme(theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, normalized);
    } catch (e) {
      /* ignore storage errors */
    }

    if (document.body) {
      document.body.classList.remove('theme-light', 'theme-dark');
      document.body.classList.add(normalized);
      document.body.setAttribute('data-theme', normalized);
    }
    document.documentElement.setAttribute('data-theme', normalized);

    var pills = document.querySelectorAll('.theme-pill');
    for (var i = 0; i < pills.length; i++) {
      var pill = pills[i];
      var pillTheme = normalizeTheme(pill.getAttribute('data-theme'));
      var isActive = pillTheme === normalized;
      pill.classList.toggle('active', isActive);
      pill.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    }

    return normalized;
  }

  function syncBodyScrollLock() {
    if (!document.body) return;
    var burgerMenu = document.getElementById('burgerMenu');
    var searchOverlay = document.getElementById('searchOverlay');
    var openModalEl = document.querySelector(
      '.modal-backdrop.open, .modal-backdrop.is-open, .modal-backdrop[aria-hidden="false"]:not([hidden])'
    );

    var menuOrSearchOpen =
      Boolean(burgerMenu && burgerMenu.classList.contains('open')) ||
      Boolean(searchOverlay && searchOverlay.classList.contains('open'));

    document.body.classList.toggle('menu-open', menuOrSearchOpen);
    document.body.classList.toggle('modal-open', Boolean(openModalEl));
  }

  function ensureBurgerBackdrop() {
    var backdrop = document.querySelector('.burger-backdrop');
    if (!backdrop && document.body) {
      backdrop = document.createElement('div');
      backdrop.className = 'burger-backdrop';
      backdrop.setAttribute('aria-hidden', 'true');
      document.body.appendChild(backdrop);
      backdrop.addEventListener('click', function () {
        closeBurgerMenu();
      });
    }
    return backdrop;
  }

  function openBurgerMenu() {
    var burgerBtn = document.getElementById('burgerBtn');
    var burgerMenu = document.getElementById('burgerMenu');
    if (!burgerMenu) return;

    closeSearchOverlay();
    var backdrop = ensureBurgerBackdrop();

    burgerMenu.classList.add('open');
    burgerMenu.removeAttribute('hidden');
    burgerMenu.setAttribute('aria-hidden', 'false');
    if (burgerBtn) {
      burgerBtn.classList.add('open');
      burgerBtn.setAttribute('aria-expanded', 'true');
    }
    if (backdrop) {
      backdrop.classList.add('open');
    }
    syncBodyScrollLock();
  }

  function closeBurgerMenu() {
    var burgerBtn = document.getElementById('burgerBtn');
    var burgerMenu = document.getElementById('burgerMenu');
    var backdrop = document.querySelector('.burger-backdrop');

    if (burgerMenu) {
      burgerMenu.classList.remove('open');
      burgerMenu.setAttribute('aria-hidden', 'true');
    }
    if (burgerBtn) {
      burgerBtn.classList.remove('open');
      burgerBtn.setAttribute('aria-expanded', 'false');
    }
    if (backdrop) {
      backdrop.classList.remove('open');
    }
    syncBodyScrollLock();
  }

  function toggleBurgerMenu() {
    var burgerMenu = document.getElementById('burgerMenu');
    if (!burgerMenu) return;
    if (burgerMenu.classList.contains('open')) {
      closeBurgerMenu();
    } else {
      openBurgerMenu();
    }
  }

  function getI18nText(key, fallback) {
    if (window.MBI18n && typeof window.MBI18n.t === 'function') {
      return window.MBI18n.t(key, fallback);
    }
    return fallback;
  }

  function getCurrentLang() {
    if (window.MBI18n && typeof window.MBI18n.getLang === 'function') {
      return window.MBI18n.getLang();
    }
    return document.documentElement.getAttribute('lang') === 'ar' ? 'ar' : 'en';
  }

  function collectSearchResults(query) {
    var cleanQuery = String(query || '').trim();
    var lang = getCurrentLang();
    var results = [];

    for (var i = 0; i < searchProviders.length; i++) {
      var provider = searchProviders[i];
      try {
        if (typeof provider === 'function') {
          var items = provider(cleanQuery, lang);
          if (Array.isArray(items)) {
            results = results.concat(items);
          }
        } else if (Array.isArray(provider)) {
          var qLower = cleanQuery.toLowerCase();
          for (var j = 0; j < provider.length; j++) {
            var entry = provider[j];
            var hay = [
              entry.title,
              entry.name,
              entry.desc,
              entry.description,
              entry.meta,
              entry.category,
              entry.code
            ]
              .filter(Boolean)
              .join(' ')
              .toLowerCase();
            if (!qLower || hay.indexOf(qLower) !== -1) {
              results.push(entry);
            }
          }
        }
      } catch (e) {
        /* guard against provider runtime errors */
      }
    }
    return results;
  }

  function renderSearchResults(query) {
    var container = document.getElementById('searchResults');
    if (!container) return;

    var cleanQuery = String(query || '').trim();
    if (!cleanQuery) {
      container.innerHTML =
        '<div class="search-prompt" data-i18n="chrome.searchPrompt">' +
        escapeHtml(
          getI18nText(
            'chrome.searchPrompt',
            'Type above to search MedicineBank platforms, resources, and institutional programs.'
          )
        ) +
        '</div>';
      return;
    }

    var results = collectSearchResults(cleanQuery);
    if (!results.length) {
      container.innerHTML =
        '<div class="search-empty" data-i18n="chrome.searchNoResults">' +
        escapeHtml(
          getI18nText(
            'chrome.searchNoResults',
            'No matching results found. Try another keyword.'
          )
        ) +
        '</div>';
      return;
    }

    container.innerHTML = '';
    for (var i = 0; i < results.length; i++) {
      (function (item) {
        var title = item.title || item.name || item.label || '';
        var desc = item.desc || item.description || item.summary || item.subtitle || '';
        var meta = item.meta || item.category || item.badge || item.code || item.eyebrow || '';
        var href = item.url || item.href || '#';
        var isExternal =
          Boolean(item.external) ||
          item.target === '_blank' ||
          /^https?:\/\//i.test(href);
        var callback = item.onSelect || item.onClick || item.action;

        var card = document.createElement('a');
        card.className = 'search-result-card';
        card.setAttribute('href', href);
        if (isExternal && !callback) {
          card.setAttribute('target', '_blank');
          card.setAttribute('rel', 'noopener noreferrer');
        }

        var metaHtml = meta
          ? '<div class="search-result-card__meta">' + escapeHtml(meta) + '</div>'
          : '';
        var descHtml = desc
          ? '<div class="search-result-card__desc">' + escapeHtml(desc) + '</div>'
          : '';

        card.innerHTML =
          '<div class="search-result-card__body">' +
          metaHtml +
          '<div class="search-result-card__title">' +
          escapeHtml(title) +
          '</div>' +
          descHtml +
          '</div>' +
          '<span class="search-result-card__arrow" aria-hidden="true">&rarr;</span>';

        card.addEventListener('click', function (e) {
          if (typeof callback === 'function') {
            e.preventDefault();
            closeSearchOverlay();
            callback(item, e);
            return;
          }
          closeSearchOverlay();
          if (href && href.charAt(0) === '#' && href.length > 1) {
            var targetEl = document.querySelector(href);
            if (targetEl) {
              e.preventDefault();
              scrollToAnchorTarget(targetEl);
            }
          }
        });

        container.appendChild(card);
      })(results[i]);
    }
  }

  function scrollToAnchorTarget(targetOrSelector) {
    var targetEl =
      typeof targetOrSelector === 'string'
        ? document.querySelector(targetOrSelector)
        : targetOrSelector;
    if (!targetEl) return;
    var headerEl = document.querySelector('.site-header');
    var navEl = document.querySelector('.secondary-nav');
    var headerH = headerEl ? headerEl.getBoundingClientRect().height : 56;
    var secondaryH = navEl ? navEl.getBoundingClientRect().height : 44;
    var offset = headerH + secondaryH + 20;
    var top = targetEl.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }

  function openSearchOverlay() {
    var searchOverlay = document.getElementById('searchOverlay');
    var searchBtn = document.getElementById('searchBtn');
    var searchInput = document.getElementById('searchInput');
    if (!searchOverlay) return;

    closeBurgerMenu();
    searchOverlay.removeAttribute('hidden');
    searchOverlay.classList.add('open');
    searchOverlay.setAttribute('aria-hidden', 'false');
    if (searchBtn) {
      searchBtn.setAttribute('aria-expanded', 'true');
    }
    syncBodyScrollLock();

    renderSearchResults(searchInput ? searchInput.value : '');
    if (searchInput) {
      setTimeout(function () {
        searchInput.focus();
      }, 20);
    }
  }

  function closeSearchOverlay() {
    var searchOverlay = document.getElementById('searchOverlay');
    var searchBtn = document.getElementById('searchBtn');
    if (!searchOverlay) return;

    searchOverlay.classList.remove('open');
    searchOverlay.setAttribute('aria-hidden', 'true');
    if (searchBtn) {
      searchBtn.setAttribute('aria-expanded', 'false');
    }
    syncBodyScrollLock();
  }

  function toggleSearchOverlay() {
    var searchOverlay = document.getElementById('searchOverlay');
    if (!searchOverlay) return;
    if (searchOverlay.classList.contains('open')) {
      closeSearchOverlay();
    } else {
      openSearchOverlay();
    }
  }

  function registerSearchProvider(providerFn) {
    if (!providerFn) return;
    if (searchProviders.indexOf(providerFn) === -1) {
      searchProviders.push(providerFn);
    }
    var searchOverlay = document.getElementById('searchOverlay');
    var searchInput = document.getElementById('searchInput');
    if (searchOverlay && searchOverlay.classList.contains('open') && searchInput) {
      renderSearchResults(searchInput.value);
    }
  }

  function resolveModalElement(modalOrId) {
    if (!modalOrId) return null;
    if (typeof modalOrId === 'string') {
      var cleanId = modalOrId.replace(/^#/, '');
      return document.getElementById(cleanId) || document.querySelector(modalOrId);
    }
    if (modalOrId && modalOrId.nodeType === 1) {
      return modalOrId;
    }
    return null;
  }

  function openModal(modalOrId) {
    var modal = resolveModalElement(modalOrId);
    if (!modal) return null;

    lastFocusedBeforeModal = document.activeElement;
    modal.removeAttribute('hidden');
    modal.classList.add('open', 'is-open');
    modal.setAttribute('aria-hidden', 'false');
    syncBodyScrollLock();

    var focusTarget =
      modal.querySelector('[data-autofocus], input, select, textarea, .modal-close, button, a[href]');
    if (focusTarget && typeof focusTarget.focus === 'function') {
      setTimeout(function () {
        focusTarget.focus();
      }, 20);
    }
    return modal;
  }

  function closeModal(modalOrId) {
    var modal = resolveModalElement(modalOrId);
    if (modal) {
      modal.classList.remove('open', 'is-open');
      modal.setAttribute('aria-hidden', 'true');
    } else {
      var openModals = document.querySelectorAll(
        '.modal-backdrop.open, .modal-backdrop.is-open, .modal-backdrop[aria-hidden="false"]'
      );
      for (var i = 0; i < openModals.length; i++) {
        openModals[i].classList.remove('open', 'is-open');
        openModals[i].setAttribute('aria-hidden', 'true');
      }
    }
    syncBodyScrollLock();

    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
      try {
        lastFocusedBeforeModal.focus();
      } catch (e) {
        /* ignore focus errors */
      }
      lastFocusedBeforeModal = null;
    }
  }

  function showToast(message, optionsOrDuration) {
    if (!message || !document.body) return;
    var duration = 3200;
    if (typeof optionsOrDuration === 'number') {
      duration = optionsOrDuration;
    } else if (optionsOrDuration && typeof optionsOrDuration.duration === 'number') {
      duration = optionsOrDuration.duration;
    }

    var toast = document.getElementById('mbToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'mbToast';
      toast.className = 'mb-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }

    toast.textContent = String(message);
    toast.classList.add('visible', 'is-visible', 'show');

    if (toastTimer) {
      clearTimeout(toastTimer);
    }
    toastTimer = setTimeout(function () {
      toast.classList.remove('visible', 'is-visible', 'show');
    }, duration);
  }

  function initChrome() {
    // 1. Apply stored theme and wire .theme-pill buttons
    applyTheme(getStoredTheme());

    var themePills = document.querySelectorAll('.theme-pill');
    for (var t = 0; t < themePills.length; t++) {
      themePills[t].addEventListener('click', function (e) {
        var targetTheme = e.currentTarget.getAttribute('data-theme');
        if (targetTheme) {
          applyTheme(targetTheme);
        }
      });
    }

    // 2. Wire language toggles (#headerLangBtn & .lang-pill)
    var headerLangBtns = document.querySelectorAll('#headerLangBtn, .lang-header-btn');
    for (var l = 0; l < headerLangBtns.length; l++) {
      headerLangBtns[l].addEventListener('click', function () {
        if (window.MBI18n && typeof window.MBI18n.setLang === 'function') {
          var nextLang = window.MBI18n.getLang() === 'ar' ? 'en' : 'ar';
          window.MBI18n.setLang(nextLang);
        }
      });
    }

    var langPills = document.querySelectorAll('.lang-pill');
    for (var lp = 0; lp < langPills.length; lp++) {
      langPills[lp].addEventListener('click', function (e) {
        var targetLang = e.currentTarget.getAttribute('data-lang');
        if (targetLang && window.MBI18n && typeof window.MBI18n.setLang === 'function') {
          window.MBI18n.setLang(targetLang);
        }
      });
    }

    // 3. Wire Burger Menu (#burgerBtn / #burgerMenu)
    var burgerBtn = document.getElementById('burgerBtn');
    var burgerMenu = document.getElementById('burgerMenu');
    if (burgerBtn) {
      burgerBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        toggleBurgerMenu();
      });
    }
    if (burgerMenu) {
      ensureBurgerBackdrop();
      var menuLinks = burgerMenu.querySelectorAll('a[href]');
      for (var ml = 0; ml < menuLinks.length; ml++) {
        menuLinks[ml].addEventListener('click', function () {
          closeBurgerMenu();
        });
      }
    }

    // 4. Wire Search Overlay (#searchBtn / #searchOverlay / #searchCloseBtn / #searchInput)
    var searchBtn = document.getElementById('searchBtn');
    var searchOverlay = document.getElementById('searchOverlay');
    var searchCloseBtn = document.getElementById('searchCloseBtn');
    var searchInput = document.getElementById('searchInput');

    if (searchBtn) {
      searchBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        toggleSearchOverlay();
      });
    }
    if (searchCloseBtn) {
      searchCloseBtn.addEventListener('click', function () {
        closeSearchOverlay();
      });
    }
    if (searchOverlay) {
      searchOverlay.addEventListener('click', function (e) {
        if (e.target === searchOverlay) {
          closeSearchOverlay();
        }
      });
    }
    if (searchInput) {
      searchInput.addEventListener('input', function (e) {
        var val = e.target.value;
        if (searchDebounceTimer) {
          clearTimeout(searchDebounceTimer);
        }
        searchDebounceTimer = setTimeout(function () {
          renderSearchResults(val);
        }, 150);
      });
    }

    // 5. Wire Modal backdrops & close buttons via delegation
    document.addEventListener('click', function (e) {
      var closeTrigger = e.target.closest('.modal-close, [data-modal-close]');
      if (closeTrigger) {
        var parentModal = closeTrigger.closest('.modal-backdrop');
        closeModal(parentModal);
        return;
      }

      if (e.target.classList && e.target.classList.contains('modal-backdrop')) {
        closeModal(e.target);
        return;
      }

      // Outside click for burger menu
      if (burgerMenu && burgerMenu.classList.contains('open')) {
        var clickedInsideMenu = burgerMenu.contains(e.target);
        var clickedBurgerBtn = burgerBtn && burgerBtn.contains(e.target);
        if (!clickedInsideMenu && !clickedBurgerBtn) {
          closeBurgerMenu();
        }
      }
    });

    // 6. Wire Escape key to close modals, search overlay, or burger menu
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' || e.keyCode === 27) {
        var activeModal = document.querySelector(
          '.modal-backdrop.open, .modal-backdrop.is-open, .modal-backdrop[aria-hidden="false"]:not([hidden])'
        );
        if (activeModal) {
          e.preventDefault();
          closeModal(activeModal);
          return;
        }
        if (searchOverlay && searchOverlay.classList.contains('open')) {
          e.preventDefault();
          closeSearchOverlay();
          return;
        }
        if (burgerMenu && burgerMenu.classList.contains('open')) {
          e.preventDefault();
          closeBurgerMenu();
        }
      }
    });

    // 7. Re-render search results if language changes while search overlay is open
    window.addEventListener('mb-lang-changed', function () {
      if (searchOverlay && searchOverlay.classList.contains('open')) {
        renderSearchResults(searchInput ? searchInput.value : '');
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initChrome);
  } else {
    initChrome();
  }

  window.MBChrome = {
    applyTheme: applyTheme,
    openModal: openModal,
    closeModal: closeModal,
    showToast: showToast,
    registerSearchProvider: registerSearchProvider,
    escapeHtml: escapeHtml,
    openSearch: openSearchOverlay,
    closeSearch: closeSearchOverlay,
    closeBurgerMenu: closeBurgerMenu,
    scrollToAnchor: scrollToAnchorTarget
  };
})();
