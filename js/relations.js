/**
 * MedicineBank — MansNU MBI
 * External Relations & Partnerships Controller (js/relations.js)
 *
 * Powers interactive Partnership Track selection, 3-Step Collaboration Protocol,
 * Official Relations Desk utilities, accessible form validation, pluggable inquiry
 * submission adapter, verified Affiliations Ledger, and Header Search integration.
 */
(function () {
  'use strict';

  var CONFIG = window.MB_RELATIONS_CONFIG || {};
  var selectedTrackId = '';
  var lastSubmissionRecord = null;

  var COPY = {
    selectedCta: 'Selected Track · Proceed to Brief',
    copyEmailBtn: 'Copy Official Email',
    copiedEmailBtn: 'Copied to Clipboard ✓',
    copySummaryBtn: 'Copy Formatted Summary',
    copiedSummaryBtn: 'Summary Copied ✓',
    errOrgName: 'Please enter your organization or institution name.',
    errOrgType: 'Please select an organization category.',
    errRepName: 'Please enter the representative’s full name and institutional role.',
    errRepEmail: 'Please enter a valid official email address (e.g., name@institution.edu).',
    errPartnershipTrack: 'Please select a target partnership track.',
    errProposalScope: 'Please provide a clear scope description (at least 20 characters).',
    toastEmailCopied: 'Official email copied: relations@medicinebank.org',
    toastTrackSelected: 'Partnership track selected in the inquiry brief below.',
    toastInquiryLogged: 'Partnership brief generated. Reference ID: ',
    toastSummaryCopied: 'Formatted partnership brief copied to clipboard.'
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

  function notifyToast(msg) {
    if (window.MBChrome && typeof window.MBChrome.showToast === 'function') {
      window.MBChrome.showToast(msg);
      return;
    }
    var existing = document.querySelector('.mb-toast');
    if (existing) existing.remove();
    var toast = document.createElement('div');
    toast.className = 'mb-toast is-visible';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(function () {
      toast.remove();
    }, 3000);
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      return navigator.clipboard.writeText(text).catch(function () {
        return fallbackCopy(text);
      });
    }
    return fallbackCopy(text);
  }

  function fallbackCopy(text) {
    return new Promise(function (resolve) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-9999px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch (e) {
        // Ignore copy error in restricted headless contexts
      }
      document.body.removeChild(ta);
      resolve();
    });
  }

  function getTrackIconSvg(iconName) {
    switch (iconName) {
      case 'academic':
        return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>';
      case 'sponsorship':
        return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><path d="M12 11v4"/><path d="M10 13h4"/></svg>';
      case 'media':
        return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>';
      case 'alliances':
      default:
        return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" x2="22" y1="12" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>';
    }
  }

  function renderTracks() {
    var grid = document.getElementById('tracksGrid');
    if (!grid) return;
    var tracks = CONFIG.TRACKS || [];

    var html = tracks
      .map(function (track) {
        var isSelected = selectedTrackId === track.id;
        var title = track.title || '';
        var badge = track.badge || '';
        var desc = track.desc || '';
        var bullets = track.bullets || [];
        var ctaText = isSelected ? COPY.selectedCta : track.cta || '';

        var bulletsHtml = bullets
          .map(function (b) {
            return '<li>' + escapeHtml(b) + '</li>';
          })
          .join('');

        return (
          '<article class="info-card track-card' +
          (isSelected ? ' is-selected' : '') +
          '" role="listitem" tabindex="0" data-track-id="' +
          escapeHtml(track.id) +
          '" aria-pressed="' +
          (isSelected ? 'true' : 'false') +
          '">' +
          '<div class="track-card__top">' +
          '<div class="track-card__icon">' +
          getTrackIconSvg(track.icon) +
          '</div>' +
          '<span class="track-card__tag track-card__badge">' +
          escapeHtml(badge) +
          '</span>' +
          '</div>' +
          '<h3 class="track-card__title">' +
          escapeHtml(title) +
          '</h3>' +
          '<p class="track-card__desc">' +
          escapeHtml(desc) +
          '</p>' +
          '<ul class="track-card__list">' +
          bulletsHtml +
          '</ul>' +
          '<div class="track-card__cta">' +
          '<button type="button" class="btn ' +
          (isSelected ? 'btn-solid' : 'btn-secondary') +
          ' btn-sm track-select-btn" data-track-id="' +
          escapeHtml(track.id) +
          '">' +
          '<span>' +
          escapeHtml(ctaText) +
          '</span> <span aria-hidden="true">→</span>' +
          '</button>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');

    grid.innerHTML = html;
  }

  function scrollToWithHeaderOffset(targetEl) {
    if (!targetEl) return;
    var headerEl = document.querySelector('.site-header');
    var secNavEl = document.querySelector('.secondary-nav');
    var headerH = headerEl ? headerEl.getBoundingClientRect().height : 56;
    var secNavH = secNavEl ? secNavEl.getBoundingClientRect().height : 46;
    var offset = headerH + secNavH + 20;
    var rect = targetEl.getBoundingClientRect();
    var targetTop = Math.max(0, window.pageYOffset + rect.top - offset);
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  }

  function selectTrack(trackId, shouldScroll) {
    if (!trackId) return;
    selectedTrackId = trackId;
    renderTracks();

    var selectEl = document.getElementById('partnershipTrack');
    if (selectEl) {
      selectEl.value = trackId;
      clearFieldError(selectEl);
    }

    if (shouldScroll) {
      notifyToast(COPY.toastTrackSelected);
      var deskSection = document.getElementById('inquiry-desk');
      if (deskSection) {
        scrollToWithHeaderOffset(deskSection);
      }
      var orgNameInput = document.getElementById('orgName');
      if (orgNameInput) {
        setTimeout(function () {
          orgNameInput.focus({ preventScroll: true });
        }, 250);
      }
    }
  }

  function renderProtocol() {
    var grid = document.getElementById('protocolGrid');
    if (!grid) return;
    var steps = CONFIG.PROTOCOL || [];

    grid.innerHTML = steps
      .map(function (step) {
        return (
          '<article class="info-card protocol-step" role="listitem">' +
          '<div class="protocol-step__num">' +
          escapeHtml(step.num) +
          '</div>' +
          '<h3 class="protocol-step__title">' +
          escapeHtml(step.title || '') +
          '</h3>' +
          '<p class="protocol-step__desc">' +
          escapeHtml(step.desc || '') +
          '</p>' +
          '</article>'
        );
      })
      .join('');
  }

  function renderAffiliations() {
    var grid = document.getElementById('affiliationsGrid');
    if (!grid) return;
    var items = CONFIG.AFFILIATIONS || [];

    grid.innerHTML = items
      .map(function (item) {
        var statusClass = 'status-pill--' + (item.status || 'active');

        return (
          '<article class="info-card affiliation-card' +
          (item.isHome ? ' affiliation-card--home' : '') +
          '" role="listitem" data-affiliation-id="' +
          escapeHtml(item.id) +
          '">' +
          '<div class="affiliation-card__top">' +
          '<span class="status-pill ' +
          escapeHtml(statusClass) +
          '">' +
          '<span class="status-pill__dot" aria-hidden="true"></span>' +
          escapeHtml(item.statusLabel || '') +
          '</span>' +
          '</div>' +
          '<h3 class="affiliation-card__org">' +
          escapeHtml(item.org || '') +
          '</h3>' +
          '<div class="affiliation-card__region">' +
          escapeHtml(item.region || '') +
          '</div>' +
          '<p class="affiliation-card__desc">' +
          escapeHtml(item.desc || '') +
          '</p>' +
          '</article>'
        );
      })
      .join('');
  }

  function setFieldError(inputEl, message) {
    if (!inputEl) return;
    var group = inputEl.closest('.form-group');
    if (group) group.classList.add('has-error');
    inputEl.setAttribute('aria-invalid', 'true');
    var errId = inputEl.getAttribute('aria-describedby');
    var errEl = errId ? document.getElementById(errId) : null;
    if (errEl) {
      errEl.textContent = message;
    }
  }

  function clearFieldError(inputEl) {
    if (!inputEl) return;
    var group = inputEl.closest('.form-group');
    if (group) group.classList.remove('has-error');
    inputEl.removeAttribute('aria-invalid');
    var errId = inputEl.getAttribute('aria-describedby');
    var errEl = errId ? document.getElementById(errId) : null;
    if (errEl) {
      errEl.textContent = '';
    }
  }

  function generateReferenceId() {
    var chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
    var suffix = '';
    for (var i = 0; i < 4; i++) {
      suffix += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return 'MBI-REL-2026-' + suffix;
  }

  function buildSummaryDossier(record) {
    var contactEmail = CONFIG.CONTACT_EMAIL || 'relations@medicinebank.org';

    return [
      '============================================================',
      'MEDICINEBANK INITIATIVE (MansNU MBI) — EXTERNAL RELATIONS',
      'OFFICIAL INSTITUTIONAL PARTNERSHIP BRIEF',
      '============================================================',
      'Reference ID        : ' + record.refId,
      'Date Logged         : ' + record.dateIso,
      'Receiving Desk      : ' + contactEmail,
      '------------------------------------------------------------',
      '1. ORGANIZATION & REPRESENTATIVE DETAILS',
      '------------------------------------------------------------',
      'Organization Name   : ' + record.orgName,
      'Organization Type   : ' + record.orgTypeLabel,
      'Representative      : ' + record.repName,
      'Official Email      : ' + record.repEmail,
      '------------------------------------------------------------',
      '2. COLLABORATION TRACK & ALIGNMENT CHANNEL',
      '------------------------------------------------------------',
      'Partnership Track   : ' + record.trackLabel,
      'Preferred Follow-Up : ' + record.followUpLabel,
      '------------------------------------------------------------',
      '3. PROPOSED SCOPE, DELIVERABLES & OBJECTIVES',
      '------------------------------------------------------------',
      record.proposalScope,
      '============================================================',
      'MedicineBank External Relations Directorate · Accredited MNU Mar 2026'
    ].join('\n');
  }

  function getSelectedOptionText(selectEl) {
    if (!selectEl || selectEl.selectedIndex < 0) return '';
    var opt = selectEl.options[selectEl.selectedIndex];
    return opt ? opt.textContent.trim() : '';
  }

  function dispatchViaAdapter(record, summaryText) {
    var adapter = CONFIG.INQUIRY_ADAPTER || { mode: 'mailto' };
    var contactEmail = CONFIG.CONTACT_EMAIL || 'relations@medicinebank.org';
    var subject =
      '[' +
      record.refId +
      '] Institutional Partnership Brief — ' +
      record.orgName +
      ' (' +
      record.trackId.toUpperCase() +
      ')';
    var mailtoHref =
      'mailto:' +
      encodeURIComponent(contactEmail) +
      '?subject=' +
      encodeURIComponent(subject) +
      '&body=' +
      encodeURIComponent(summaryText);

    var openMailBtn = document.getElementById('openMailDraftBtn');
    if (openMailBtn) {
      openMailBtn.setAttribute('href', mailtoHref);
    }

    if (adapter.mode === 'endpoint' && adapter.endpointUrl) {
      try {
        fetch(adapter.endpointUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify(record)
        }).catch(function () {
          // Graceful static fallback
        });
      } catch (e) {
        // Ignore network errors in static environments
      }
    } else if (adapter.mode === 'supabase' && adapter.supabaseUrl && adapter.supabaseAnonKey) {
      var table = adapter.supabaseTable || 'partnership_inquiries';
      try {
        fetch(adapter.supabaseUrl.replace(/\/$/, '') + '/rest/v1/' + table, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            apikey: adapter.supabaseAnonKey,
            Authorization: 'Bearer ' + adapter.supabaseAnonKey
          },
          body: JSON.stringify({
            ref_id: record.refId,
            org_name: record.orgName,
            org_type: record.orgType,
            rep_name: record.repName,
            rep_email: record.repEmail,
            partnership_track: record.trackId,
            follow_up_mode: record.followUpMode,
            proposal_scope: record.proposalScope,
            created_at: record.dateIso
          })
        }).catch(function () {
          // Graceful static fallback
        });
      } catch (e) {
        // Ignore network errors in static environments
      }
    }
  }

  function validateAndSubmitForm(evt) {
    if (evt) evt.preventDefault();

    var orgNameEl = document.getElementById('orgName');
    var orgTypeEl = document.getElementById('orgType');
    var repNameEl = document.getElementById('repName');
    var repEmailEl = document.getElementById('repEmail');
    var trackEl = document.getElementById('partnershipTrack');
    var followUpEl = document.getElementById('followUpMode');
    var scopeEl = document.getElementById('proposalScope');

    var fields = [orgNameEl, orgTypeEl, repNameEl, repEmailEl, trackEl, scopeEl];
    fields.forEach(clearFieldError);

    var firstInvalid = null;

    var orgName = orgNameEl ? orgNameEl.value.trim() : '';
    if (!orgName) {
      setFieldError(orgNameEl, COPY.errOrgName);
      firstInvalid = firstInvalid || orgNameEl;
    }

    var orgType = orgTypeEl ? orgTypeEl.value.trim() : '';
    if (!orgType) {
      setFieldError(orgTypeEl, COPY.errOrgType);
      firstInvalid = firstInvalid || orgTypeEl;
    }

    var repName = repNameEl ? repNameEl.value.trim() : '';
    if (!repName) {
      setFieldError(repNameEl, COPY.errRepName);
      firstInvalid = firstInvalid || repNameEl;
    }

    var repEmail = repEmailEl ? repEmailEl.value.trim() : '';
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!repEmail || !emailRegex.test(repEmail)) {
      setFieldError(repEmailEl, COPY.errRepEmail);
      firstInvalid = firstInvalid || repEmailEl;
    }

    var trackId = trackEl ? trackEl.value.trim() : '';
    if (!trackId) {
      setFieldError(trackEl, COPY.errPartnershipTrack);
      firstInvalid = firstInvalid || trackEl;
    }

    var proposalScope = scopeEl ? scopeEl.value.trim() : '';
    if (!proposalScope || proposalScope.length < 20) {
      setFieldError(scopeEl, COPY.errProposalScope);
      firstInvalid = firstInvalid || scopeEl;
    }

    var successCard = document.getElementById('inquirySuccess');
    var formEl = document.getElementById('partnershipForm');
    var formCardEl = document.getElementById('inquiryFormCard');

    if (firstInvalid) {
      if (successCard) {
        successCard.classList.remove('is-visible');
        successCard.setAttribute('hidden', '');
      }
      firstInvalid.focus();
      return;
    }

    var refId = generateReferenceId();
    var nowIso = new Date().toISOString().split('T')[0];

    lastSubmissionRecord = {
      refId: refId,
      dateIso: nowIso,
      orgName: orgName,
      orgType: orgType,
      orgTypeLabel: getSelectedOptionText(orgTypeEl),
      repName: repName,
      repEmail: repEmail,
      trackId: trackId,
      trackLabel: getSelectedOptionText(trackEl),
      followUpMode: followUpEl ? followUpEl.value : 'email_dossier',
      followUpLabel: getSelectedOptionText(followUpEl),
      proposalScope: proposalScope
    };

    var summaryText = buildSummaryDossier(lastSubmissionRecord);

    var refBadge = document.getElementById('inquiryRefBadge');
    var successRef = document.getElementById('successRef');
    if (refBadge) {
      refBadge.textContent = refId;
    } else if (successRef) {
      successRef.textContent = refId;
    }

    var summaryBox = document.getElementById('inquirySummaryBox');
    if (summaryBox) summaryBox.textContent = summaryText;

    dispatchViaAdapter(lastSubmissionRecord, summaryText);

    if (formCardEl) {
      formCardEl.setAttribute('hidden', '');
      formCardEl.style.display = 'none';
    }
    if (formEl) {
      formEl.setAttribute('hidden', '');
    }
    if (successCard) {
      successCard.removeAttribute('hidden');
      successCard.classList.add('is-visible');
    }

    var deskSection = document.getElementById('inquiry-desk');
    if (deskSection) {
      scrollToWithHeaderOffset(deskSection);
    }

    notifyToast(COPY.toastInquiryLogged + refId);
  }

  function resetInquiryForm() {
    var formEl = document.getElementById('partnershipForm');
    var formCardEl = document.getElementById('inquiryFormCard');
    var successCard = document.getElementById('inquirySuccess');

    if (formCardEl) {
      formCardEl.removeAttribute('hidden');
      formCardEl.style.display = '';
    }
    if (formEl) {
      formEl.reset();
      formEl.removeAttribute('hidden');
      var controls = formEl.querySelectorAll('.form-control');
      for (var i = 0; i < controls.length; i++) {
        clearFieldError(controls[i]);
      }
    }
    if (successCard) {
      successCard.classList.remove('is-visible');
      successCard.setAttribute('hidden', '');
    }
    selectedTrackId = '';
    lastSubmissionRecord = null;
    renderTracks();

    var orgNameEl = document.getElementById('orgName');
    if (orgNameEl) orgNameEl.focus();
  }

  function registerRelationsSearchProvider() {
    if (!window.MBChrome || typeof window.MBChrome.registerSearchProvider !== 'function') {
      return;
    }

    window.MBChrome.registerSearchProvider(function (query) {
      var q = String(query || '')
        .trim()
        .toLowerCase();
      if (!q) return [];

      var results = [];

      // 1. Search Partnership Tracks
      var tracks = CONFIG.TRACKS || [];
      tracks.forEach(function (track) {
        var hay = [
          track.id,
          track.code,
          track.title,
          track.badge,
          track.desc,
          (track.bullets || []).join(' ')
        ]
          .join(' ')
          .toLowerCase();

        if (hay.indexOf(q) !== -1) {
          var title = track.title || '';
          var desc = track.desc || '';
          var cat = track.badge || 'Partnership Track';
          results.push({
            id: 'track-' + track.id,
            title: title,
            name: title,
            label: title,
            desc: desc,
            description: desc,
            subtitle: desc,
            snippet: desc,
            category: cat,
            badge: cat,
            tag: cat,
            type: cat,
            meta: cat,
            href: '#tracks',
            url: '#tracks'
          });
        }
      });

      // 2. Search Collaboration Protocol
      var steps = CONFIG.PROTOCOL || [];
      steps.forEach(function (step) {
        var hay = [step.num, step.title, step.desc].join(' ').toLowerCase();

        if (hay.indexOf(q) !== -1) {
          var title = step.num + ' · ' + (step.title || '');
          var desc = step.desc || '';
          var cat = 'Collaboration Protocol';
          results.push({
            id: 'protocol-' + step.num,
            title: title,
            name: title,
            label: title,
            desc: desc,
            description: desc,
            subtitle: desc,
            snippet: desc,
            category: cat,
            badge: cat,
            tag: cat,
            type: cat,
            meta: cat,
            href: '#protocol',
            url: '#protocol'
          });
        }
      });

      // 3. Search Affiliations Ledger
      var affiliations = CONFIG.AFFILIATIONS || [];
      affiliations.forEach(function (aff) {
        var hay = [aff.id, aff.org, aff.region, aff.desc, aff.statusLabel]
          .join(' ')
          .toLowerCase();

        if (hay.indexOf(q) !== -1) {
          var title = aff.org || '';
          var desc = aff.desc || '';
          var cat = aff.statusLabel || 'Affiliation';
          results.push({
            id: 'aff-' + aff.id,
            title: title,
            name: title,
            label: title,
            desc: desc,
            description: desc,
            subtitle: desc,
            snippet: desc,
            category: cat,
            badge: cat,
            tag: cat,
            type: cat,
            meta: aff.region || cat,
            href: '#affiliations',
            url: '#affiliations'
          });
        }
      });

      return results;
    });
  }

  function bindEvents() {
    // 1. Track card selection (delegated on #tracksGrid)
    var tracksGrid = document.getElementById('tracksGrid');
    if (tracksGrid) {
      tracksGrid.addEventListener('click', function (evt) {
        var card = evt.target.closest('.track-card');
        if (!card) return;
        var trackId = card.getAttribute('data-track-id');
        if (trackId) {
          selectTrack(trackId, true);
        }
      });

      tracksGrid.addEventListener('keydown', function (evt) {
        if (evt.key === 'Enter' || evt.key === ' ') {
          var card = evt.target.closest('.track-card');
          if (!card) return;
          evt.preventDefault();
          var trackId = card.getAttribute('data-track-id');
          if (trackId) {
            selectTrack(trackId, true);
          }
        }
      });
    }

    // 2. Sync #partnershipTrack dropdown change back to Track cards
    var trackSelect = document.getElementById('partnershipTrack');
    if (trackSelect) {
      trackSelect.addEventListener('change', function () {
        selectedTrackId = trackSelect.value || '';
        clearFieldError(trackSelect);
        renderTracks();
      });
    }

    // 3. Copy official email button
    var copyEmailBtn = document.getElementById('copyEmailBtn');
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', function () {
        var email = CONFIG.CONTACT_EMAIL || 'relations@medicinebank.org';
        copyToClipboard(email).then(function () {
          notifyToast(COPY.toastEmailCopied);
          copyEmailBtn.textContent = COPY.copiedEmailBtn;
          setTimeout(function () {
            copyEmailBtn.textContent = COPY.copyEmailBtn;
          }, 2400);
        });
      });
    }

    // 4. Print / Save Institutional Brief button
    var printBriefBtn = document.getElementById('printBriefBtn');
    if (printBriefBtn) {
      printBriefBtn.addEventListener('click', function () {
        if (CONFIG.BRIEF_PDF_URL && String(CONFIG.BRIEF_PDF_URL).trim() !== '') {
          window.open(CONFIG.BRIEF_PDF_URL, '_blank', 'noopener,noreferrer');
        } else {
          window.print();
        }
      });
    }

    // 5. Partnership Form validation & submission
    var formEl = document.getElementById('partnershipForm');
    if (formEl) {
      formEl.addEventListener('submit', validateAndSubmitForm);

      var controls = formEl.querySelectorAll('.form-control');
      for (var i = 0; i < controls.length; i++) {
        (function (ctrl) {
          ctrl.addEventListener('input', function () {
            clearFieldError(ctrl);
          });
          ctrl.addEventListener('change', function () {
            clearFieldError(ctrl);
          });
        })(controls[i]);
      }
    }

    // 6. Copy Formatted Summary button
    var copySummaryBtn = document.getElementById('copySummaryBtn');
    if (copySummaryBtn) {
      copySummaryBtn.addEventListener('click', function () {
        var summaryBox = document.getElementById('inquirySummaryBox');
        var text = summaryBox ? summaryBox.textContent : '';
        copyToClipboard(text).then(function () {
          notifyToast(COPY.toastSummaryCopied);
          copySummaryBtn.textContent = COPY.copiedSummaryBtn;
          setTimeout(function () {
            copySummaryBtn.textContent = COPY.copySummaryBtn;
          }, 2400);
        });
      });
    }

    // 7. Reset Inquiry button
    var resetInquiryBtn = document.getElementById('resetInquiryBtn');
    if (resetInquiryBtn) {
      resetInquiryBtn.addEventListener('click', resetInquiryForm);
    }
  }

  function hydrateDeskConfig() {
    var email = CONFIG.CONTACT_EMAIL || 'relations@medicinebank.org';
    var emailDisplay = document.getElementById('deskEmailDisplay');
    if (emailDisplay) {
      emailDisplay.textContent = email;
    }
    var directMailLink = document.getElementById('directMailLink');
    if (directMailLink) {
      directMailLink.setAttribute(
        'href',
        'mailto:' +
          encodeURIComponent(email) +
          '?subject=' +
          encodeURIComponent('Institutional Partnership Inquiry — MedicineBank (MansNU MBI)')
      );
    }
  }

  function init() {
    hydrateDeskConfig();
    renderTracks();
    renderProtocol();
    renderAffiliations();
    registerRelationsSearchProvider();
    bindEvents();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
