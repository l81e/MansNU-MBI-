/**
 * MedicineBank Initiative — Mansoura National University (MansNU)
 * Logistics Sector Controller (js/logistics.js)
 *
 * Renders Flagship Platforms, Interactive Filterable Tools Directory,
 * Quick Guide Modal (#toolModal), Tool Proposal / Issue Report Modal (#suggestModal),
 * and integrates with MBChrome Search Overlay.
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

  function getCategoryLabel(catId) {
    for (var i = 0; i < DATA.categories.length; i++) {
      if (DATA.categories[i].id === catId) {
        return DATA.categories[i].label;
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

  function renderStatusPill(status, label) {
    var statusClass = getStatusClass(status);
    return (
      '<span class="status-pill ' +
      statusClass +
      '">' +
      '<span class="status-pill__dot" aria-hidden="true"></span>' +
      escapeHtml(label) +
      '</span>'
    );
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

    var flagships = DATA.platforms.filter(function (p) {
      return p.flagship;
    });

    var html = flagships
      .map(function (item) {
        var capsHtml = (item.capabilities || [])
          .slice(0, 3)
          .map(function (cap) {
            return '<span class="cap-chip">' + escapeHtml(cap) + '</span>';
          })
          .join('');

        var secondaryBtnHtml = '';
        if (item.secondaryUrl && item.secondaryCta) {
          secondaryBtnHtml =
            '<a href="' +
            escapeHtml(item.secondaryUrl) +
            '" class="btn btn-secondary btn-sm" target="_blank" rel="noopener noreferrer">' +
            escapeHtml(item.secondaryCta) +
            ' <span aria-hidden="true">↗</span></a>';
        }

        return (
          '<article class="info-card platform-card" data-platform-id="' +
          escapeHtml(item.id) +
          '">' +
          '<div class="platform-card__top">' +
          '<span class="tool-code">' +
          escapeHtml(item.code) +
          '</span>' +
          renderStatusPill(item.status, item.statusLabel) +
          '</div>' +
          '<h3 class="platform-card__title">' +
          escapeHtml(item.title) +
          '</h3>' +
          '<p class="platform-card__desc">' +
          escapeHtml(item.shortDesc) +
          '</p>' +
          '<div class="platform-card__caps" aria-label="Capabilities">' +
          capsHtml +
          '</div>' +
          '<div class="platform-card__meta">' +
          '<span>' +
          escapeHtml(item.meta) +
          '</span>' +
          '</div>' +
          '<div class="platform-card__actions">' +
          '<a href="' +
          escapeHtml(item.url) +
          '" class="btn btn-solid btn-sm" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(item.primaryCta) +
          ' <span aria-hidden="true">↗</span></a>' +
          secondaryBtnHtml +
          '<button type="button" class="btn btn-secondary btn-sm" data-quick-guide="' +
          escapeHtml(item.id) +
          '">' +
          escapeHtml(item.quickGuideCta) +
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

    var html = DATA.categories
      .map(function (cat) {
        var isActive = state.activeCategory === cat.id;
        var activeClass = isActive ? ' active' : '';
        return (
          '<button type="button" class="filter-pill' +
          activeClass +
          '" role="tab" aria-selected="' +
          (isActive ? 'true' : 'false') +
          '" data-category="' +
          escapeHtml(cat.id) +
          '" aria-pressed="' +
          (isActive ? 'true' : 'false') +
          '">' +
          escapeHtml(cat.label) +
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

    var haystack = [
      item.id,
      item.code,
      item.category,
      item.url,
      item.secondaryUrl || '',
      item.title,
      item.eyebrow,
      item.shortDesc,
      item.overview,
      (item.capabilities || []).join(' ')
    ]
      .join(' ')
      .toLowerCase();

    return haystack.indexOf(q) !== -1;
  }

  function formatCountText(shown, total) {
    return 'Showing ' + shown + ' of ' + total + ' student platforms';
  }

  function renderDirectory() {
    var grid = document.getElementById('toolsGrid');
    var emptyState = document.getElementById('toolsEmptyState');
    var countEl = document.getElementById('directoryCount');
    if (!grid) return;

    var total = DATA.platforms.length;
    var filtered = DATA.platforms.filter(function (item) {
      return matchesPlatform(item, state.searchQuery, state.activeCategory);
    });

    if (countEl) {
      countEl.textContent = formatCountText(filtered.length, total);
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
        var categoryLabel = getCategoryLabel(item.category);

        return (
          '<article class="info-card tool-row" data-platform-id="' +
          escapeHtml(item.id) +
          '" data-category="' +
          escapeHtml(item.category) +
          '">' +
          '<div class="tool-row__main">' +
          '<div class="tool-row__top">' +
          '<span class="tool-code">' +
          escapeHtml(item.code) +
          '</span>' +
          renderStatusPill(item.status, item.statusLabel) +
          '</div>' +
          '<h3 class="tool-row__title">' +
          escapeHtml(item.title) +
          '</h3>' +
          '<p class="tool-row__desc">' +
          escapeHtml(item.shortDesc) +
          '</p>' +
          '<div class="tool-row__meta">' +
          '<span>' +
          escapeHtml(categoryLabel) +
          '</span> · <span>' +
          escapeHtml(item.meta) +
          '</span>' +
          '</div>' +
          '</div>' +
          '<div class="tool-row__actions">' +
          '<a href="' +
          escapeHtml(item.url) +
          '" class="btn btn-solid btn-sm" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(item.primaryCta) +
          ' <span aria-hidden="true">↗</span></a>' +
          '<button type="button" class="btn btn-secondary btn-sm" data-quick-guide="' +
          escapeHtml(item.id) +
          '">' +
          escapeHtml(item.quickGuideCta) +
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

    var titleEl = document.getElementById('toolModalTitle');
    var badgeRowEl = document.getElementById('toolModalBadges');
    var overviewEl = document.getElementById('toolModalOverview');
    var capsListEl = document.getElementById('toolModalCapsList');
    var stepsListEl = document.getElementById('toolModalStepsList');
    var audienceEl = document.getElementById('toolModalAudience');
    var primaryCtaEl = document.getElementById('toolModalPrimaryCta');
    var secondaryCtaEl = document.getElementById('toolModalSecondaryCta');

    if (titleEl) titleEl.textContent = tool.title;

    if (badgeRowEl) {
      badgeRowEl.innerHTML =
        '<span class="tool-code">' +
        escapeHtml(tool.code) +
        '</span> ' +
        renderStatusPill(tool.status, tool.statusLabel) +
        ' <span style="font-size:12px;color:var(--text-tertiary);font-weight:500;">' +
        escapeHtml(tool.meta) +
        '</span>';
    }

    if (overviewEl) overviewEl.textContent = tool.overview;

    if (capsListEl) {
      capsListEl.innerHTML = (tool.capabilities || [])
        .map(function (c) {
          return '<li>' + escapeHtml(c) + '</li>';
        })
        .join('');
    }

    if (stepsListEl) {
      stepsListEl.innerHTML = (tool.gettingStarted || [])
        .map(function (s) {
          return '<li>' + escapeHtml(s) + '</li>';
        })
        .join('');
    }

    if (audienceEl) audienceEl.textContent = tool.audience;

    if (primaryCtaEl) {
      primaryCtaEl.href = tool.url;
      primaryCtaEl.innerHTML = escapeHtml(tool.primaryCta) + ' <span aria-hidden="true">↗</span>';
    }

    if (secondaryCtaEl) {
      if (tool.secondaryUrl && tool.secondaryCta) {
        secondaryCtaEl.href = tool.secondaryUrl;
        secondaryCtaEl.innerHTML =
          escapeHtml(tool.secondaryCta) + ' <span aria-hidden="true">↗</span>';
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
      if (nameErr) nameErr.textContent = DATA.messages.errorToolName;
    } else {
      if (nameGroup) nameGroup.classList.remove('has-error');
      if (nameErr) nameErr.textContent = '';
    }

    if (!detailsEl || detailsEl.value.trim().length < 15) {
      valid = false;
      if (detailsGroup) detailsGroup.classList.add('has-error');
      if (detailsErr) detailsErr.textContent = DATA.messages.errorDetails;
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
      var q = (query || '').trim();
      var matches = DATA.platforms.filter(function (item) {
        return matchesPlatform(item, q, 'all');
      });

      return matches.map(function (item) {
        var catLabel = getCategoryLabel(item.category);
        return {
          id: item.id,
          code: item.code,
          title: item.title,
          desc: item.shortDesc,
          description: item.shortDesc,
          snippet: item.shortDesc,
          category: catLabel,
          eyebrow: item.code + ' · ' + catLabel,
          badge: item.code,
          meta: item.meta,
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

        if (window.MB_BACKEND) {
          var typeSel = document.getElementById('suggestType');
          var ctEl = document.getElementById('suggestContact');
          var dEl = document.getElementById('suggestDetails');
          window.MB_BACKEND.insert('logistics_suggestions', {
            suggestion_type: typeSel ? typeSel.value : null,
            tool_name: nameVal,
            details: dEl ? dEl.value.trim() : '',
            contact: ctEl && ctEl.value.trim() ? ctEl.value.trim() : null
          }).catch(function () { /* mailto below is the fallback */ });
        }
        notifyToast(DATA.messages.sentToast);
        window.location.href = mailtoUrl;
      });
    }

    var copySummaryBtn = document.getElementById('copySuggestSummaryBtn');
    if (copySummaryBtn) {
      copySummaryBtn.addEventListener('click', function () {
        if (!validateSuggestForm()) return;
        var summary = buildSuggestReportSummary();
        copyTextToClipboard(summary, function () {
          notifyToast(DATA.messages.copiedToast);
        });
      });
    }
  }

  function init() {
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
