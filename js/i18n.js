/**
 * MedicineBank Initiative (MansNU-MBI) — Bilingual i18n Engine (EN LTR / AR RTL)
 * Exposes window.MBI18n = { getLang, setLang, registerTranslations, t, applyTranslations }
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'mb_lang';
  var DEFAULT_LANG = 'en';

  var translations = {
    en: {
      'chrome.skipToContent': 'Skip to main content',
      'chrome.signIn': 'Sign in to MedicineBank',
      'chrome.appearance': 'Appearance',
      'chrome.light': 'Light',
      'chrome.dark': 'Dark',
      'chrome.language': 'Language',
      'chrome.home': 'Home',
      'chrome.newsletter': 'Newsletter',
      'chrome.myProfile': 'My Profile',
      'chrome.savedArticles': 'Saved Articles',
      'chrome.quickLinks': 'Quick Links',
      'chrome.membership': 'Membership',
      'chrome.calendar': 'Calendar',
      'chrome.scope': 'Scope',
      'chrome.aboutUs': 'About Us',
      'chrome.contact': 'Contact',
      'chrome.settings': 'Settings',
      'chrome.searchPlaceholder': 'Search platforms, tools, tracks, or affiliations...',
      'chrome.searchPrompt': 'Type above to search MedicineBank platforms, resources, and institutional programs.',
      'chrome.searchNoResults': 'No matching results found. Try another keyword.',
      'chrome.close': 'Close',
      'chrome.search': 'Search',
      'chrome.menu': 'Menu',

      'nav.logistics': 'Logistics',
      'nav.research': 'Research',
      'nav.relations': 'Relations',
      'nav.media': 'Media',

      'footer.desc': 'A student-founded academic and scientific initiative at Mansoura National University uniting Medicine, Pharmacy, and Dentistry cohorts through open infrastructure, peer-reviewed research, and medical media.',
      'footer.accred': 'Accredited by Mansoura National University · March 2026',
      'footer.followUs': 'Follow Us',
      'footer.copyright': '© 2026 MedicineBank Initiative. All rights reserved.',
      'footer.location': 'Mansoura National University · Dakahlia, Egypt',
      'footer.contactUs': 'Contact Us'
    },
    ar: {
      'chrome.skipToContent': 'الانتقال إلى المحتوى الرئيسي',
      'chrome.signIn': 'تسجيل الدخول إلى ميديسن بانك',
      'chrome.appearance': 'المظهر',
      'chrome.light': 'فاتح',
      'chrome.dark': 'داكن',
      'chrome.language': 'اللغة',
      'chrome.home': 'الرئيسية',
      'chrome.newsletter': 'النشرة البريدية',
      'chrome.myProfile': 'ملفي الشخصي',
      'chrome.savedArticles': 'المقالات المحفوظة',
      'chrome.quickLinks': 'روابط سريعة',
      'chrome.membership': 'العضوية',
      'chrome.calendar': 'التقويم الأكاديمي',
      'chrome.scope': 'النطاق المؤسسي',
      'chrome.aboutUs': 'من نحن',
      'chrome.contact': 'تواصل معنا',
      'chrome.settings': 'الإعدادات',
      'chrome.searchPlaceholder': 'ابحث في المنصات أو الأدوات أو مسارات الشراكة...',
      'chrome.searchPrompt': 'اكتب أعلاه للبحث في منصات مبادرة ميديسن بانك (MedicineBank) ومواردها وبرامجها المؤسسية.',
      'chrome.searchNoResults': 'لم يتم العثور على نتائج مطابقة. جرّب كلمة مفتاحية أخرى.',
      'chrome.close': 'إغلاق',
      'chrome.search': 'بحث',
      'chrome.menu': 'القائمة',

      'nav.logistics': 'اللوجستيات',
      'nav.research': 'الأبحاث',
      'nav.relations': 'العلاقات والشراكات',
      'nav.media': 'الإعلام',

      'footer.desc': 'مبادرة ميديسن بانك (MedicineBank) هي مبادرة أكاديمية وعلمية طلابية في جامعة المنصورة الأهلية توحّد طلاب كليات الطب والصيدلة وطب الأسنان عبر بنية رقمية مفتوحة وأبحاث محكّمة وإعلام طبي.',
      'footer.accred': 'معتمدة رسمياً من جامعة المنصورة الأهلية · مارس ٢٠٢٦',
      'footer.followUs': 'تابعنا',
      'footer.copyright': '© ٢٠٢٦ مبادرة ميديسن بانك (MedicineBank). جميع الحقوق محفوظة.',
      'footer.location': 'جامعة المنصورة الأهلية · الدقهلية، مصر',
      'footer.contactUs': 'تواصل معنا'
    }
  };

  function normalizeLang(lang) {
    return lang === 'ar' ? 'ar' : 'en';
  }

  function readStoredLang() {
    try {
      var stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === 'ar' || stored === 'en') {
        return stored;
      }
    } catch (e) {
      /* ignore storage errors */
    }
    var htmlLang = document.documentElement.getAttribute('lang');
    if (htmlLang === 'ar') return 'ar';
    return DEFAULT_LANG;
  }

  var currentLang = readStoredLang();

  function syncHtmlAttributes(lang) {
    var normalized = normalizeLang(lang);
    var dir = normalized === 'ar' ? 'rtl' : 'ltr';
    var docEl = document.documentElement;
    if (docEl.getAttribute('lang') !== normalized) {
      docEl.setAttribute('lang', normalized);
    }
    if (docEl.getAttribute('dir') !== dir) {
      docEl.setAttribute('dir', dir);
    }
    if (document.body) {
      document.body.setAttribute('data-lang', normalized);
    }
  }

  function flattenInto(target, source, prefix) {
    if (!source || typeof source !== 'object') return;
    var keys = Object.keys(source);
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      var val = source[k];
      var fullKey = prefix ? prefix + '.' + k : k;
      if (val !== null && typeof val === 'object' && !Array.isArray(val)) {
        // Check if leaf pair { en: '...', ar: '...' }
        if (
          (typeof val.en === 'string' || typeof val.ar === 'string') &&
          Object.keys(val).every(function (sub) { return sub === 'en' || sub === 'ar'; })
        ) {
          if (typeof val.en === 'string') translations.en[fullKey] = val.en;
          if (typeof val.ar === 'string') translations.ar[fullKey] = val.ar;
        } else {
          flattenInto(target, val, fullKey);
        }
      } else if (val !== undefined) {
        target[fullKey] = String(val);
      }
    }
  }

  function registerTranslations(arg1, arg2) {
    if (!arg1) return;
    if (typeof arg1 === 'string' && arg2 && typeof arg2 === 'object') {
      var targetLang = normalizeLang(arg1);
      flattenInto(translations[targetLang], arg2, '');
    } else if (typeof arg1 === 'object') {
      var hasLangBuckets = false;
      if (arg1.en && typeof arg1.en === 'object') {
        hasLangBuckets = true;
        flattenInto(translations.en, arg1.en, '');
      }
      if (arg1.ar && typeof arg1.ar === 'object') {
        hasLangBuckets = true;
        flattenInto(translations.ar, arg1.ar, '');
      }
      if (!hasLangBuckets) {
        flattenInto(translations[currentLang], arg1, '');
      }
    }
    if (document.readyState !== 'loading') {
      applyTranslations();
    }
  }

  function hasKey(key, lang) {
    var l = normalizeLang(lang || currentLang);
    return Object.prototype.hasOwnProperty.call(translations[l], key) ||
      Object.prototype.hasOwnProperty.call(translations.en, key);
  }

  function t(key, paramsOrFallback, explicitLang) {
    if (!key) return '';
    var lang = currentLang;
    if (explicitLang === 'en' || explicitLang === 'ar') {
      lang = explicitLang;
    } else if (paramsOrFallback === 'en' || paramsOrFallback === 'ar') {
      lang = paramsOrFallback;
    }

    var dict = translations[lang] || translations.en;
    var val = Object.prototype.hasOwnProperty.call(dict, key)
      ? dict[key]
      : (Object.prototype.hasOwnProperty.call(translations.en, key) ? translations.en[key] : undefined);

    if (val === undefined) {
      if (
        typeof paramsOrFallback === 'string' &&
        paramsOrFallback !== 'en' &&
        paramsOrFallback !== 'ar'
      ) {
        return paramsOrFallback;
      }
      return key;
    }

    if (paramsOrFallback && typeof paramsOrFallback === 'object') {
      return String(val).replace(/\{(\w+)\}/g, function (match, token) {
        return Object.prototype.hasOwnProperty.call(paramsOrFallback, token)
          ? String(paramsOrFallback[token])
          : match;
      });
    }

    return String(val);
  }

  function setElementTextPreservingDot(el, text) {
    var preserved = el.querySelectorAll(':scope > svg, :scope > .dot, :scope > .sector-dot');
    if (preserved.length > 0 && el.children.length === preserved.length) {
      el.textContent = '';
      for (var i = 0; i < preserved.length; i++) {
        el.appendChild(preserved[i]);
      }
      el.appendChild(document.createTextNode(text));
    } else {
      el.textContent = text;
    }
  }

  function applyTranslations(root) {
    var scope = root && root.querySelectorAll ? root : document;
    syncHtmlAttributes(currentLang);

    var textNodes = scope.querySelectorAll('[data-i18n]');
    for (var i = 0; i < textNodes.length; i++) {
      var el = textNodes[i];
      var key = el.getAttribute('data-i18n');
      if (key && hasKey(key, currentLang)) {
        setElementTextPreservingDot(el, t(key));
      }
    }

    var htmlNodes = scope.querySelectorAll('[data-i18n-html]');
    for (var h = 0; h < htmlNodes.length; h++) {
      var htmlEl = htmlNodes[h];
      var htmlKey = htmlEl.getAttribute('data-i18n-html');
      if (htmlKey && hasKey(htmlKey, currentLang)) {
        htmlEl.innerHTML = t(htmlKey);
      }
    }

    var placeholderNodes = scope.querySelectorAll('[data-i18n-placeholder]');
    for (var j = 0; j < placeholderNodes.length; j++) {
      var pEl = placeholderNodes[j];
      var pKey = pEl.getAttribute('data-i18n-placeholder');
      if (pKey && hasKey(pKey, currentLang)) {
        pEl.setAttribute('placeholder', t(pKey));
      }
    }

    var ariaNodes = scope.querySelectorAll('[data-i18n-aria], [data-i18n-aria-label]');
    for (var k = 0; k < ariaNodes.length; k++) {
      var aEl = ariaNodes[k];
      var aKey = aEl.getAttribute('data-i18n-aria') || aEl.getAttribute('data-i18n-aria-label');
      if (aKey && hasKey(aKey, currentLang)) {
        aEl.setAttribute('aria-label', t(aKey));
      }
    }

    var titleNodes = scope.querySelectorAll('[data-i18n-title]');
    for (var m = 0; m < titleNodes.length; m++) {
      var tEl = titleNodes[m];
      var tKey = tEl.getAttribute('data-i18n-title');
      if (tKey && hasKey(tKey, currentLang)) {
        tEl.setAttribute('title', t(tKey));
      }
    }

    // Sync .lang-pill buttons in burger menu
    var langPills = document.querySelectorAll('.lang-pill');
    for (var p = 0; p < langPills.length; p++) {
      var pill = langPills[p];
      var pillLang = pill.getAttribute('data-lang');
      var isActive = pillLang === currentLang;
      pill.classList.toggle('active', isActive);
      pill.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    }

    // Sync #headerLangBtn label ('عربي' when EN, 'EN' when AR)
    var headerBtns = document.querySelectorAll('#headerLangBtn, .lang-header-btn');
    for (var b = 0; b < headerBtns.length; b++) {
      var btn = headerBtns[b];
      btn.textContent = currentLang === 'en' ? 'عربي' : 'EN';
      btn.setAttribute(
        'aria-label',
        currentLang === 'en' ? 'التبديل إلى اللغة العربية' : 'Switch language to English'
      );
    }
  }

  function getLang() {
    return currentLang;
  }

  function setLang(newLang) {
    var normalized = normalizeLang(newLang);
    currentLang = normalized;
    try {
      window.localStorage.setItem(STORAGE_KEY, normalized);
    } catch (e) {
      /* ignore storage errors */
    }
    applyTranslations();
    window.dispatchEvent(
      new CustomEvent('mb-lang-changed', {
        detail: { lang: normalized }
      })
    );
    return normalized;
  }

  // Apply <html lang dir> immediately upon script evaluation
  syncHtmlAttributes(currentLang);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      applyTranslations();
    });
  } else {
    applyTranslations();
  }

  window.MBI18n = {
    getLang: getLang,
    setLang: setLang,
    registerTranslations: registerTranslations,
    t: t,
    applyTranslations: applyTranslations
  };
})();
