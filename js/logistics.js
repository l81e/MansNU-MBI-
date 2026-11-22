/**
 * MedicineBank Initiative — Mansoura National University (MansNU)
 * Logistics Sector Controller (js/logistics.js)
 *
 * Renders Flagship Platforms, Interactive Filterable Tools Directory,
 * Quick Guide Modal (#toolModal), Tool Proposal / Issue Report Modal (#suggestModal),
 * and integrates with MBI18n + MBChrome Search Overlay.
 */
(function () {
  'use strict';

  var DATA = window.MB_LOGISTICS_DATA;
  if (!DATA) {
    console.error('[MBLogistics] window.MB_LOGISTICS_DATA is missing.');
    return;
  }

  var state = {
    activeCategory: 'all',
    searchQuery: '',
    activeModalToolId: null
  };

  function getLang() {
    if (window.MBI18n && typeof window.MBI18n.getLang === 'function') {
      return window.MBI18n.getLang() || 'en';
    }
    return document.documentElement.lang === 'ar' ? 'ar' : 'en';
  }

  function t(key, fallback) {
    var lang = getLang();
    if (window.MBI18n && typeof window.MBI18n.t === 'function') {
      var val = window.MBI18n.t(key);
      if (val && val !== key) return val;
    }
    if (DATA.translations && DATA.translations[lang] && DATA.translations[lang][key]) {
      return DATA.translations[lang][key];
    }
    if (DATA.translations && DATA.translations.en && DATA.translations.en[key]) {
      return DATA.translations.en[key];
    }
    return fallback || key;
  }

  function escapeHtml(str) {
    if (window.MBChrome && typeof window.MBChrome.escapeHtml === 'function') {
      return window.MBChrome.escapeHtml(String(str == null ? '' : str));
    }
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getCategoryLabel(catId, lang) {
    for (var i = 0; i < DATA.categories.length; i++) {
      if (DATA.categories[i].id === catId) {
        return DATA.categories[i].label[lang] || DATA.categories[i].label.en;
      }
    }
    return catId;
  }

  function getStatusClass(status) {
    if (status === 'upgrading') return 'status-pill--upgrading';
    if (status === 'pending') return 'status-pill--pending';
    if (status === 'active') return 'status-pill--active';
    return 'status-pill--live';
  }

  function openModalById(modalId) {
    var el = document.getElementById(modalId);
    if (!el) return;
    el.removeAttribute('hidden');
    el.classList.add('is-open', 'open');
    el.setAttribute('aria-hidden', 'false');
    if (window.MBChrome && typeof window.MBChrome.openModal === 'function') {
      try {
        window.MBChrome.openModal(modalId);
      } catch (e) {
        try {
          window.MBChrome.openModal(el);
        } catch (err) {
          // Fallback already applied above
        }
      }
    }
  }

  function closeModalById(modalId) {
    var el = document.getElementById(modalId);
    if (!el) return;
    if (window.MBChrome && typeof window.MBChrome.closeModal === 'function') {
      try {
        window.MBChrome.closeModal(modalId);
      } catch (e) {
        try {
          window.MBChrome.closeModal(el);
        } catch (err) {
          // Continue with cleanup
        }
      }
    }
    el.classList.remove('is-open', 'open', 'active');
    el.setAttribute('aria-hidden', 'true');
  }

  function notifyToast(msg) {
    if (window.MBChrome && typeof window.MBChrome.showToast === 'function') {
      window.MBChrome.showToast(msg);
      return;
    }
    var toast = document.getElementById('mbToast');
    if (toast) {
      toast.textContent = msg;
      toast.classList.add('is-visible', 'show', 'open');
      setTimeout(function () {
        toast.classList.remove('is-visible', 'show', 'open');
      }, 3200);
    }
  }

  function renderFlagshipSection() {
    var container = document.getElementById('flagshipGrid');
    if (!container) return;

    var lang = getLang();
    var flagships = DATA.platforms.filter(function (p) {
      return p.flagship;
    });

    var html = flagships
      .map(function (item) {
        var copy = item[lang] || item.en;
        var cardClass = item.flagshipPrimary
          ? 'flagship-card flagship-card--primary'
          : 'flagship-card';
        var statusClass = getStatusClass(item.status);

        var capsHtml = (copy.capabilities || [])
          .map(function (cap) {
            return '<span class="cap-chip">' + escapeHtml(cap) + '</span>';
          })
          .join('');

        var secondaryBtnHtml = '';
        if (item.secondaryUrl && copy.secondaryCta) {
          secondaryBtnHtml =
            '<a href="' +
            escapeHtml(item.secondaryUrl) +
            '" class="mb-btn mb-btn--secondary" target="_blank" rel="noopener noreferrer">' +
            escapeHtml(copy.secondaryCta) +
            ' <span aria-hidden="true">↗</span></a>';
        }

        return (
          '<article class="' +
          cardClass +
          '" style="display:flex;flex-direction:column;" data-platform-id="' +
          escapeHtml(item.id) +
          '">' +
          '<div class="flagship-card__top">' +
          '<span class="flagship-card__eyebrow">' +
          escapeHtml(copy.eyebrow) +
          '</span>' +
          '<span class="status-pill ' +
          statusClass +
          '">' +
          escapeHtml(copy.statusLabel) +
          '</span>' +
          '</div>' +
          '<h3 class="flagship-card__title">' +
          escapeHtml(copy.title) +
          '</h3>' +
          '<p class="flagship-card__desc">' +
          escapeHtml(copy.shortDesc) +
          '</p>' +
          '<div class="flagship-card__caps" aria-label="Capabilities">' +
          capsHtml +
          '</div>' +
          '<div class="flagship-card__meta" style="margin-top:auto;">' +
          '<span class="tool-code">' +
          escapeHtml(item.code) +
          '</span>' +
          '<span>' +
          escapeHtml(copy.meta) +
          '</span>' +
          '</div>' +
          '<div class="flagship-card__actions">' +
          '<a href="' +
          escapeHtml(item.url) +
          '" class="mb-btn mb-btn--primary-log" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(copy.primaryCta) +
          ' <span aria-hidden="true">↗</span></a>' +
          secondaryBtnHtml +
          '<button type="button" class="mb-btn mb-btn--ghost" data-quick-guide="' +
          escapeHtml(item.id) +
          '">' +
          escapeHtml(copy.quickGuideCta) +
          '</button>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');

    container.innerHTML = html;
  }

  function renderCategoryFilters() {
    var container = document.getElementById('categoryFilters');
    if (!container) return;

    var lang = getLang();
    var html = DATA.categories
      .map(function (cat) {
        var isActive = state.activeCategory === cat.id;
        var activeClass = isActive ? ' active is-active' : '';
        var label = cat.label[lang] || cat.label.en;
        return (
          '<button type="button" class="filter-pill filter-pill--log' +
          activeClass +
          '" data-category="' +
          escapeHtml(cat.id) +
          '" aria-pressed="' +
          (isActive ? 'true' : 'false') +
          '">' +
          escapeHtml(label) +
          '</button>'
        );
      })
      .join('');

    container.innerHTML = html;
  }

  function matchesPlatform(item, query, categoryId) {
    if (categoryId && categoryId !== 'all' && item.category !== categoryId) {
      return false;
    }
    if (!query) return true;

    var q = query.trim().toLowerCase();
    if (!q) return true;

    var en = item.en || {};
    var ar = item.ar || {};
    var haystack = [
      item.id,
      item.code,
      item.category,
      item.url,
      item.secondaryUrl || '',
      en.title,
      en.eyebrow,
      en.shortDesc,
      en.overview,
      (en.capabilities || []).join(' '),
      ar.title,
      ar.eyebrow,
      ar.shortDesc,
      ar.overview,
      (ar.capabilities || []).join(' ')
    ]
      .join(' ')
      .toLowerCase();

    return haystack.indexOf(q) !== -1;
  }

  function formatCountText(shown, total, lang) {
    if (lang === 'ar') {
      return 'عرض ' + shown + ' من أصل ' + total + ' منصات طلابية';
    }
    return 'Showing ' + shown + ' of ' + total + ' student platforms';
  }

  function renderDirectory() {
    var grid = document.getElementById('toolsGrid');
    var emptyState = document.getElementById('toolsEmptyState');
    var countEl = document.getElementById('directoryCount');
    if (!grid) return;

    var lang = getLang();
    var total = DATA.platforms.length;
    var filtered = DATA.platforms.filter(function (item) {
      return matchesPlatform(item, state.searchQuery, state.activeCategory);
    });

    if (countEl) {
      countEl.textContent = formatCountText(filtered.length, total, lang);
    }

    if (filtered.length === 0) {
      grid.innerHTML = '';
      grid.setAttribute('hidden', 'hidden');
      if (emptyState) {
        emptyState.removeAttribute('hidden');
        emptyState.style.display = '';
      }
      return;
    }

    grid.removeAttribute('hidden');
    if (emptyState) {
      emptyState.setAttribute('hidden', 'hidden');
      emptyState.style.display = 'none';
    }

    var html = filtered
      .map(function (item) {
        var copy = item[lang] || item.en;
        var statusClass = getStatusClass(item.status);
        var categoryLabel = getCategoryLabel(item.category, lang);

        var tagsHtml = (copy.capabilities || [])
          .slice(0, 3)
          .map(function (cap) {
            return '<span class="cap-chip">' + escapeHtml(cap) + '</span>';
          })
          .join('');

        return (
          '<article class="tool-card" data-platform-id="' +
          escapeHtml(item.id) +
          '" data-category="' +
          escapeHtml(item.category) +
          '">' +
          '<div class="tool-card__head">' +
          '<span class="tool-code">' +
          escapeHtml(item.code) +
          '</span>' +
          '<span class="status-pill ' +
          statusClass +
          '">' +
          escapeHtml(copy.statusLabel) +
          '</span>' +
          '</div>' +
          '<h3 class="tool-card__title">' +
          escapeHtml(copy.title) +
          '</h3>' +
          '<p class="tool-card__desc">' +
          escapeHtml(copy.shortDesc) +
          '</p>' +
          '<div class="tool-card__tags">' +
          tagsHtml +
          '</div>' +
          '<div class="tool-card__meta">' +
          '<span>' +
          escapeHtml(categoryLabel) +
          '</span> · <span>' +
          escapeHtml(copy.meta) +
          '</span>' +
          '</div>' +
          '<div class="tool-card__footer">' +
          '<a href="' +
          escapeHtml(item.url) +
          '" class="mb-btn mb-btn--primary-log mb-btn--sm" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(copy.primaryCta) +
          ' <span aria-hidden="true">↗</span></a>' +
          '<button type="button" class="mb-btn mb-btn--secondary mb-btn--sm" data-quick-guide="' +
          escapeHtml(item.id) +
          '">' +
          escapeHtml(copy.quickGuideCta) +
          '</button>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');

    grid.innerHTML = html;
  }

  function populateAndOpenToolModal(toolId) {
    var tool = null;
    for (var i = 0; i < DATA.platforms.length; i++) {
      if (DATA.platforms[i].id === toolId) {
        tool = DATA.platforms[i];
        break;
      }
    }
    if (!tool) return;

    state.activeModalToolId = tool.id;
    var lang = getLang();
    var copy = tool[lang] || tool.en;

    var titleEl = document.getElementById('toolModalTitle');
    var badgeRowEl = document.getElementById('toolModalBadges');
    var overviewEl = document.getElementById('toolModalOverview');
    var capsListEl = document.getElementById('toolModalCapsList');
    var stepsListEl = document.getElementById('toolModalStepsList');
    var audienceEl = document.getElementById('toolModalAudience');
    var primaryCtaEl = document.getElementById('toolModalPrimaryCta');
    var secondaryCtaEl = document.getElementById('toolModalSecondaryCta');

    if (titleEl) titleEl.textContent = copy.title;

    if (badgeRowEl) {
      var statusClass = getStatusClass(tool.status);
      badgeRowEl.innerHTML =
        '<span class="tool-code">' +
        escapeHtml(tool.code) +
        '</span> ' +
        '<span class="status-pill ' +
        statusClass +
        '">' +
        escapeHtml(copy.statusLabel) +
        '</span> ' +
        '<span class="flagship-card__eyebrow">' +
        escapeHtml(copy.meta) +
        '</span>';
    }

    if (overviewEl) overviewEl.textContent = copy.overview;

    if (capsListEl) {
      capsListEl.innerHTML = (copy.capabilities || [])
        .map(function (c) {
          return '<li>' + escapeHtml(c) + '</li>';
        })
        .join('');
    }

    if (stepsListEl) {
      stepsListEl.innerHTML = (copy.gettingStarted || [])
        .map(function (s) {
          return '<li>' + escapeHtml(s) + '</li>';
        })
        .join('');
    }

    if (audienceEl) audienceEl.textContent = copy.audience;

    if (primaryCtaEl) {
      primaryCtaEl.href = tool.url;
      primaryCtaEl.innerHTML = escapeHtml(copy.primaryCta) + ' <span aria-hidden="true">↗</span>';
    }

    if (secondaryCtaEl) {
      if (tool.secondaryUrl && copy.secondaryCta) {
        secondaryCtaEl.href = tool.secondaryUrl;
        secondaryCtaEl.innerHTML =
          escapeHtml(copy.secondaryCta) + ' <span aria-hidden="true">↗</span>';
        secondaryCtaEl.removeAttribute('hidden');
        secondaryCtaEl.style.display = '';
      } else {
        secondaryCtaEl.setAttribute('hidden', 'hidden');
        secondaryCtaEl.style.display = 'none';
      }
    }

    openModalById('toolModal');
  }

  function buildSuggestReportSummary() {
    var typeEl = document.getElementById('suggestType');
    var nameEl = document.getElementById('suggestToolName');
    var detailsEl = document.getElementById('suggestDetails');
    var contactEl = document.getElementById('suggestContact');

    var typeText =
      typeEl && typeEl.options[typeEl.selectedIndex]
        ? typeEl.options[typeEl.selectedIndex].text
        : 'Tool Proposal / Issue Report';
    var nameVal = nameEl ? nameEl.value.trim() : '';
    var detailsVal = detailsEl ? detailsEl.value.trim() : '';
    var contactVal = contactEl && contactEl.value.trim() ? contactEl.value.trim() : 'Not provided';

    return [
      'MEDICINEBANK INITIATIVE — LOGISTICS ENGINEERING DESK',
      'Institution: Mansoura National University (MansNU)',
      '----------------------------------------------------',
      'Submission Type: ' + typeText,
      'Platform / Tool: ' + nameVal,
      'Reporter Contact: ' + contactVal,
      '',
      'Technical Details & Cohort Impact:',
      detailsVal,
      '----------------------------------------------------'
    ].join('\n');
  }

  function validateSuggestForm() {
    var nameEl = document.getElementById('suggestToolName');
    var detailsEl = document.getElementById('suggestDetails');
    var nameGroup = document.getElementById('suggestToolNameGroup');
    var detailsGroup = document.getElementById('suggestDetailsGroup');
    var nameErr = document.getElementById('suggestToolNameError');
    var detailsErr = document.getElementById('suggestDetailsError');

    var valid = true;

    if (!nameEl || !nameEl.value.trim()) {
      valid = false;
      if (nameGroup) nameGroup.classList.add('has-error');
      if (nameErr) nameErr.textContent = t('log.suggest.errorToolName');
    } else {
      if (nameGroup) nameGroup.classList.remove('has-error');
      if (nameErr) nameErr.textContent = '';
    }

    if (!detailsEl || detailsEl.value.trim().length < 15) {
      valid = false;
      if (detailsGroup) detailsGroup.classList.add('has-error');
      if (detailsErr) detailsErr.textContent = t('log.suggest.errorDetails');
    } else {
      if (detailsGroup) detailsGroup.classList.remove('has-error');
      if (detailsErr) detailsErr.textContent = '';
    }

    return valid;
  }

  function copyTextToClipboard(text, onSuccess) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard
        .writeText(text)
        .then(onSuccess)
        .catch(function () {
          fallbackCopy(text, onSuccess);
        });
    } else {
      fallbackCopy(text, onSuccess);
    }
  }

  function fallbackCopy(text, onSuccess) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch (e) {
      // ignore
    }
    document.body.removeChild(ta);
    if (typeof onSuccess === 'function') onSuccess();
  }

  function registerSearchOverlayProvider() {
    if (!window.MBChrome || typeof window.MBChrome.registerSearchProvider !== 'function') {
      return;
    }

    window.MBChrome.registerSearchProvider(function (query) {
      var lang = getLang();
      var q = (query || '').trim();
      var matches = DATA.platforms.filter(function (item) {
        return matchesPlatform(item, q, 'all');
      });

      return matches.map(function (item) {
        var copy = item[lang] || item.en;
        var catLabel = getCategoryLabel(item.category, lang);
        return {
          id: item.id,
          code: item.code,
          title: copy.title,
          desc: copy.shortDesc,
          description: copy.shortDesc,
          snippet: copy.shortDesc,
          category: catLabel,
          eyebrow: item.code + ' · ' + catLabel,
          badge: item.code,
          meta: copy.meta,
          url: item.url,
          href: item.url,
          external: true
        };
      });
    });
  }

  function bindEvents() {
    var categoryFilters = document.getElementById('categoryFilters');
    if (categoryFilters) {
      categoryFilters.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-category]');
        if (!btn) return;
        state.activeCategory = btn.getAttribute('data-category') || 'all';
        renderCategoryFilters();
        renderDirectory();
      });
    }

    var filterInput = document.getElementById('toolFilterInput');
    if (filterInput) {
      filterInput.addEventListener('input', function (e) {
        state.searchQuery = e.target.value || '';
        renderDirectory();
      });
    }

    var clearFiltersBtn = document.getElementById('clearFiltersBtn');
    if (clearFiltersBtn) {
      clearFiltersBtn.addEventListener('click', function () {
        state.activeCategory = 'all';
        state.searchQuery = '';
        if (filterInput) filterInput.value = '';
        renderCategoryFilters();
        renderDirectory();
      });
    }

    document.addEventListener('click', function (e) {
      var quickGuideBtn = e.target.closest('[data-quick-guide]');
      if (quickGuideBtn) {
        e.preventDefault();
        var toolId = quickGuideBtn.getAttribute('data-quick-guide');
        populateAndOpenToolModal(toolId);
        return;
      }

      var closeBtn = e.target.closest('[data-close-modal]');
      if (closeBtn) {
        e.preventDefault();
        var targetModalId = closeBtn.getAttribute('data-close-modal');
        closeModalById(targetModalId);
        return;
      }

      if (e.target.classList && e.target.classList.contains('modal-backdrop')) {
        closeModalById(e.target.id);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeModalById('toolModal');
        closeModalById('suggestModal');
      }
    });

    var openSuggestBtn = document.getElementById('openSuggestModalBtn');
    if (openSuggestBtn) {
      openSuggestBtn.addEventListener('click', function () {
        openModalById('suggestModal');
      });
    }

    var suggestForm = document.getElementById('suggestToolForm');
    if (suggestForm) {
      var nameInput = document.getElementById('suggestToolName');
      var detailsInput = document.getElementById('suggestDetails');

      if (nameInput) {
        nameInput.addEventListener('input', function () {
          var g = document.getElementById('suggestToolNameGroup');
          var err = document.getElementById('suggestToolNameError');
          if (g) g.classList.remove('has-error');
          if (err) err.textContent = '';
        });
      }
      if (detailsInput) {
        detailsInput.addEventListener('input', function () {
          var g = document.getElementById('suggestDetailsGroup');
          var err = document.getElementById('suggestDetailsError');
          if (g) g.classList.remove('has-error');
          if (err) err.textContent = '';
        });
      }

      suggestForm.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!validateSuggestForm()) return;

        var summary = buildSuggestReportSummary();
        var nameVal = nameInput ? nameInput.value.trim() : 'Logistics Platform';
        var subject = encodeURIComponent('[MBI Logistics Desk] ' + nameVal);
        var body = encodeURIComponent(summary);
        var mailtoUrl =
          'mailto:' +
          (DATA.config.contactEmail || 'logistics@medicinebank.org') +
          '?subject=' +
          subject +
          '&body=' +
          body;

        notifyToast(t('log.suggest.sentToast'));
        window.location.href = mailtoUrl;
      });
    }

    var copySummaryBtn = document.getElementById('copySuggestSummaryBtn');
    if (copySummaryBtn) {
      copySummaryBtn.addEventListener('click', function () {
        if (!validateSuggestForm()) return;
        var summary = buildSuggestReportSummary();
        copyTextToClipboard(summary, function () {
          notifyToast(t('log.suggest.copiedToast'));
        });
      });
    }

    window.addEventListener('mb-lang-changed', function () {
      renderFlagshipSection();
      renderCategoryFilters();
      renderDirectory();
      if (state.activeModalToolId) {
        var toolModal = document.getElementById('toolModal');
        if (
          toolModal &&
          (toolModal.classList.contains('is-open') || toolModal.classList.contains('open'))
        ) {
          populateAndOpenToolModal(state.activeModalToolId);
        }
      }
    });
  }

  function init() {
    if (
      window.MBI18n &&
      typeof window.MBI18n.registerTranslations === 'function' &&
      DATA.translations
    ) {
      window.MBI18n.registerTranslations(DATA.translations);
      if (typeof window.MBI18n.applyTranslations === 'function') {
        window.MBI18n.applyTranslations();
      }
    }

    renderFlagshipSection();
    renderCategoryFilters();
    renderDirectory();
    registerSearchOverlayProvider();
    bindEvents();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
