/**
 * MedicineBank — MansNU MBI
 * External Relations & Partnerships Controller (js/relations.js)
 *
 * Powers bilingual rendering (EN LTR / AR RTL), interactive Partnership Track selection,
 * 3-Step Collaboration Protocol, Official Relations Desk utilities, accessible form validation,
 * pluggable inquiry submission adapter, verified Affiliations Ledger, and Header Search integration.
 */
(function () {
  'use strict';

  var CONFIG = window.MB_RELATIONS_CONFIG || {};
  var selectedTrackId = '';
  var lastSubmissionRecord = null;

  var REL_I18N = {
    en: {
      'rel.pageTitle': 'MedicineBank — Partnerships & Institutional Relations | MansNU MBI',
      'rel.hero.badge': 'Relations Sector · External Engagement',
      'rel.hero.title': 'Partnerships & Institutional Relations',
      'rel.hero.dek': 'Connecting Mansoura National University’s MedicineBank Initiative with universities, academic medical centers, research consortia, student unions, and institutional sponsors across Egypt and internationally.',
      'rel.hero.ctaPrimary': 'Initiate a Partnership',
      'rel.hero.ctaSecondary': 'Explore Tracks',

      'rel.kpi1.label': 'Institutional Accreditation',
      'rel.kpi1.value': 'MNU · Mar 2026',
      'rel.kpi1.sub': 'Mansoura National University · Medicine, Pharmacy & Dentistry',

      'rel.kpi2.label': 'Academic Cohort Reach',
      'rel.kpi2.value': '3,179+ Students',
      'rel.kpi2.sub': 'Cohorts 2–5 & 2,000+ Active Platform Learners',

      'rel.kpi3.label': 'International & Media Reach',
      'rel.kpi3.value': '450+ / 147K',
      'rel.kpi3.sub': 'Intl Research Symposium Attendees · MedBank Records Plays',

      'rel.kpi4.label': 'Relations Desk SLA',
      'rel.kpi4.value': '48–72 Hours',
      'rel.kpi4.sub': 'Structured Executive Board Review & Alignment Protocol',

      'rel.tracks.eyebrow': 'Structured Collaboration Frameworks',
      'rel.tracks.heading': 'Official Partnership Tracks',
      'rel.tracks.sub': 'Select a partnership track below to pre-configure your institutional inquiry brief and connect directly with the corresponding MedicineBank directorate.',
      'rel.tracks.selectedCta': 'Selected Track · Proceed to Brief',

      'rel.protocol.eyebrow': 'Governance & Onboarding',
      'rel.protocol.heading': '3-Step Institutional Collaboration Protocol',
      'rel.protocol.sub': 'Every external engagement follows a transparent academic and institutional ratification process from initial scope brief to formal MoU execution.',

      'rel.desk.eyebrow': 'Direct Institutional Channel',
      'rel.desk.heading': 'Official Relations Desk & Partnership Brief',
      'rel.desk.sub': 'Correspond directly with our External Relations Directorate or submit a structured partnership brief below for formal registration and leadership review.',
      'rel.desk.cardBadge': 'Official Relations Desk',
      'rel.desk.cardTitle': 'Direct Correspondence & Governance',
      'rel.desk.cardDesc': 'For university memoranda of understanding, academic sponsorship prospectuses, or inter-university research alliances, contact our Relations Directorate directly.',
      'rel.desk.emailLabel': 'Official Receiving Address',
      'rel.desk.copyEmailBtn': 'Copy Official Email',
      'rel.desk.copiedEmailBtn': 'Copied to Clipboard ✓',
      'rel.desk.directMailBtn': 'Open in Mail Client',
      'rel.desk.metaOfficeLabel': 'Campus Office',
      'rel.desk.metaOfficeValue': 'Mansoura National University — Gamasa, Dakahlia, Egypt',
      'rel.desk.metaAccredLabel': 'Institutional Standing',
      'rel.desk.metaAccredValue': 'Accredited March 2026 · Uniting Medicine, Pharmacy & Dentistry',
      'rel.desk.metaSlaLabel': 'Desk Response Window',
      'rel.desk.metaSlaValue': '48–72 Business Hours (Sunday – Thursday)',
      'rel.desk.socialsLabel': 'Verified Institutional Channels',
      'rel.desk.briefTitle': 'Institutional Partnership Dossier',
      'rel.desk.briefDesc': 'Print or save a formatted executive brief containing MedicineBank’s accreditation metrics, partnership tracks, and international affiliations ledger.',
      'rel.desk.printBriefBtn': 'Print / Save Institutional Brief',

      'rel.form.title': 'Submit a Partnership Inquiry Brief',
      'rel.form.sub': 'All fields marked with an asterisk (*) are required for formal Relations Desk logging.',
      'rel.form.orgNameLabel': 'Organization / Institution Name',
      'rel.form.orgNamePlaceholder': 'e.g., Faculty of Medicine / Medical Student Association',
      'rel.form.orgTypeLabel': 'Organization Type',
      'rel.form.orgTypeDefault': 'Select organization type…',
      'rel.form.orgTypeUniversity': 'University / Academic Faculty',
      'rel.form.orgTypeUnion': 'Student Union / Medical Society',
      'rel.form.orgTypeResearch': 'Research Institute / Group',
      'rel.form.orgTypeHospital': 'Teaching Hospital / NGO',
      'rel.form.orgTypeSponsor': 'Corporate Sponsor / MedTech',
      'rel.form.orgTypeMedia': 'Conference / Media Partner',
      'rel.form.repNameLabel': 'Representative Name & Role',
      'rel.form.repNamePlaceholder': 'e.g., Dr. Ahmed Hassan — Director of External Affairs',
      'rel.form.repEmailLabel': 'Official Email Address',
      'rel.form.repEmailPlaceholder': 'name@institution.edu',
      'rel.form.trackLabel': 'Partnership Track',
      'rel.form.trackDefault': 'Select partnership track…',
      'rel.form.trackAcademic': 'Track 01 · Academic & Research',
      'rel.form.trackSponsorship': 'Track 02 · Sponsorship & Grants',
      'rel.form.trackMedia': 'Track 03 · Events & Media',
      'rel.form.trackAlliances': 'Track 04 · Student Alliances',
      'rel.form.followUpLabel': 'Preferred Alignment Channel',
      'rel.form.followUpEmail': 'Email Correspondence',
      'rel.form.followUpCall': 'Virtual Alignment Call',
      'rel.form.followUpCampus': 'On-Campus Meeting (MNU)',
      'rel.form.scopeLabel': 'Proposed Scope & Objectives',
      'rel.form.scopePlaceholder': 'Outline your proposed collaboration objectives, target cohorts or deliverables, estimated timeline, and institutional expectations (minimum 20 characters)...',
      'rel.form.submitBtn': 'Generate & Dispatch Partnership Brief',
      'rel.form.slaNote': 'Logged with an official MBI-REL reference code. Reviewed by the External Relations Directorate within 48–72 business hours.',

      'rel.err.orgName': 'Please enter your organization or institution name.',
      'rel.err.orgType': 'Please select an organization category.',
      'rel.err.repName': 'Please enter the representative’s full name and institutional role.',
      'rel.err.repEmail': 'Please enter a valid official email address (e.g., name@institution.edu).',
      'rel.err.partnershipTrack': 'Please select a target partnership track.',
      'rel.err.proposalScope': 'Please provide a clear scope description (at least 20 characters).',

      'rel.success.title': 'Partnership Brief Logged & Ready for Dispatch',
      'rel.success.desc': 'Your institutional inquiry has been assigned a formal reference ID and formatted below. Copy the dossier for your records or open the pre-addressed email draft to relations@medicinebank.org.',
      'rel.success.copyBtn': 'Copy Formatted Summary',
      'rel.success.copiedBtn': 'Summary Copied ✓',
      'rel.success.mailBtn': 'Open Pre-Filled Email Draft',
      'rel.success.resetBtn': 'Submit Another Inquiry',

      'rel.affiliations.eyebrow': 'Verified Institutional Ledger',
      'rel.affiliations.heading': 'Accreditation, International & Regional Relations',
      'rel.affiliations.sub': 'Authentic institutional record of MedicineBank’s accreditation under Mansoura National University, active technical partnerships, completed multi-country symposia, and bilateral research agreements.',

      'rel.toast.emailCopied': 'Official email copied: relations@medicinebank.org',
      'rel.toast.trackSelected': 'Partnership track selected in the inquiry brief below.',
      'rel.toast.inquiryLogged': 'Partnership brief generated. Reference ID: ',
      'rel.toast.summaryCopied': 'Formatted partnership brief copied to clipboard.'
    },
    ar: {
      'rel.pageTitle': 'مبادرة ميديسن بانك (MedicineBank) — الشراكات والعلاقات المؤسسية | جامعة المنصورة الأهلية',
      'rel.hero.badge': 'قطاع العلاقات الخارجية · الشراكات المؤسسية',
      'rel.hero.title': 'الشراكات والعلاقات المؤسسية والدولية',
      'rel.hero.dek': 'بوابة التواصل المؤسسي الرسمية لربط مبادرة ميديسن بانك (MedicineBank) بجامعة المنصورة الأهلية مع الجامعات، والمراكز الطبية الأكاديمية، والمجموعات البحثية، والاتحادات الطلابية، والرعاة المؤسسيين محلياً ودولياً.',
      'rel.hero.ctaPrimary': 'ابدأ طلب شراكة مؤسسية',
      'rel.hero.ctaSecondary': 'استكشف مسارات الشراكة',

      'rel.kpi1.label': 'الاعتماد المؤسسي الرسمي',
      'rel.kpi1.value': 'معتمدة · مارس ٢٠٢٦',
      'rel.kpi1.sub': 'جامعة المنصورة الأهلية · الطب والصيدلة والأسنان',

      'rel.kpi2.label': 'النطاق الطلابي الأكاديمي',
      'rel.kpi2.value': '+٣,١٧٩ طالب وطالبة',
      'rel.kpi2.sub': 'الدفعات ٢–٥ وأكثر من ٢,٠٠٠ مستخدم نشط للمنصة',

      'rel.kpi3.label': 'الحضور الدولي والانتشار الإعلامي',
      'rel.kpi3.value': '+٤٥٠ مشارك / ١٤٧ ألف',
      'rel.kpi3.sub': 'ندوة جامعة ليستر الدولية · استماعات بودكاست MedBank Records',

      'rel.kpi4.label': 'معدل استجابة مكتب العلاقات',
      'rel.kpi4.value': '٤٨–٧٢ ساعة عمل',
      'rel.kpi4.sub': 'مراجعة المجلس التنفيذي وبروتوكول المواءمة المؤسسية',

      'rel.tracks.eyebrow': 'أطر التعاون المؤسسي المعتمدة',
      'rel.tracks.heading': 'مسارات الشراكة الرسمية',
      'rel.tracks.sub': 'اختر مسار الشراكة المناسب أدناه لتحديد نطاق طلبك المؤسسي والتواصل المباشر مع الإدارة المختصة في مبادرة ميديسن بانك.',
      'rel.tracks.selectedCta': 'تم اختيار المسار · انتقل لنموذج الشراكة',

      'rel.protocol.eyebrow': 'الحوكمة وإجراءات الاعتماد',
      'rel.protocol.heading': 'بروتوكول التعاون المؤسسي (٣ مراحل)',
      'rel.protocol.sub': 'تخضع جميع الشراكات الخارجية لآلية تقييم ومصادقة أكاديمية ومؤسسية واضحة تبدأ من ملخص النطاق وحتى توقيع مذكرة التفاهم.',

      'rel.desk.eyebrow': 'القناة المؤسسية المباشرة',
      'rel.desk.heading': 'مكتب العلاقات الخارجية ونموذج الشراكة',
      'rel.desk.sub': 'تواصل مباشرة مع إدارة العلاقات الخارجية عبر البريد الرسمي أو قدّم ملخص مقترح الشراكة أدناه لتسجيله وعرضه على المجلس التنفيذي.',
      'rel.desk.cardBadge': 'مكتب العلاقات الخارجية الرسمي',
      'rel.desk.cardTitle': 'المراسلات الرسمية والحوكمة',
      'rel.desk.cardDesc': 'لمذكرات التفاهم الجامعية، أو ملفات الرعاية الأكاديمية، أو التحالفات البحثية بين الجامعات، يُرجى مراسلة إدارة العلاقات الخارجية مباشرة.',
      'rel.desk.emailLabel': 'عنوان البريد الإلكتروني الرسمي للمراسلات',
      'rel.desk.copyEmailBtn': 'نسخ البريد الرسمي',
      'rel.desk.copiedEmailBtn': 'تم نسخ البريد الرسمي ✓',
      'rel.desk.directMailBtn': 'فتح في تطبيق البريد',
      'rel.desk.metaOfficeLabel': 'المقر الجامعي',
      'rel.desk.metaOfficeValue': 'جامعة المنصورة الأهلية — جمصة، محافظة الدقهلية، مصر',
      'rel.desk.metaAccredLabel': 'الصفة المؤسسية',
      'rel.desk.metaAccredValue': 'معتمدة رسمياً (مارس ٢٠٢٦) · كليات الطب والصيدلة وطب الأسنان',
      'rel.desk.metaSlaLabel': 'مدة الاستجابة الرسمية',
      'rel.desk.metaSlaValue': '٤٨ إلى ٧٢ ساعة عمل (الأحد – الخميس)',
      'rel.desk.socialsLabel': 'القنوات المؤسسية الموثقة',
      'rel.desk.briefTitle': 'الملف التعريفي للشراكات المؤسسية',
      'rel.desk.briefDesc': 'اطبع أو احفظ نسخة PDF رسمية من ملف الشراكات المتضمن مؤشرات الاعتماد ومسارات التعاون وسجل العلاقات الدولية.',
      'rel.desk.printBriefBtn': 'طباعة / حفظ الملف المؤسسي (PDF)',

      'rel.form.title': 'تقديم مقترح شراكة مؤسسية',
      'rel.form.sub': 'جميع الحقول المسبوقة بعلامة (*) مطلوبة لتسجيل الطلب رسمياً لدى مكتب العلاقات الخارجية.',
      'rel.form.orgNameLabel': 'اسم الجهة / المؤسسة / الجامعة',
      'rel.form.orgNamePlaceholder': 'مثال: كلية الطب / الجمعية الطبية الطلابية',
      'rel.form.orgTypeLabel': 'تصنيف الجهة',
      'rel.form.orgTypeDefault': 'اختر تصنيف الجهة…',
      'rel.form.orgTypeUniversity': 'جامعة / كلية أكاديمية',
      'rel.form.orgTypeUnion': 'اتحاد طلابي / جمعية طبية',
      'rel.form.orgTypeResearch': 'مركز بحثي / مبادرة علمية',
      'rel.form.orgTypeHospital': 'مستشفى تعليمي / منظمة صحية',
      'rel.form.orgTypeSponsor': 'راعي مؤسسي / شريك تقني',
      'rel.form.orgTypeMedia': 'مؤتمر طبي / شريك إعلامي',
      'rel.form.repNameLabel': 'اسم الممثل الرسمي والمنصب',
      'rel.form.repNamePlaceholder': 'مثال: د. أحمد حسن — مدير العلاقات الخارجية',
      'rel.form.repEmailLabel': 'البريد الإلكتروني الرسمي',
      'rel.form.repEmailPlaceholder': 'name@institution.edu',
      'rel.form.trackLabel': 'مسار الشراكة المستهدف',
      'rel.form.trackDefault': 'اختر مسار الشراكة…',
      'rel.form.trackAcademic': 'المسار ٠١ · التعاون الأكاديمي والبحثي',
      'rel.form.trackSponsorship': 'المسار ٠٢ · الرعاية المؤسسية والمنح',
      'rel.form.trackMedia': 'المسار ٠٣ · الفعاليات والإعلام',
      'rel.form.trackAlliances': 'المسار ٠٤ · التحالفات الطلابية',
      'rel.form.followUpLabel': 'آلية التواصل والمواءمة المفضلة',
      'rel.form.followUpEmail': 'مراسلات البريد الرسمي',
      'rel.form.followUpCall': 'اجتماع مواءمة افتراضي',
      'rel.form.followUpCampus': 'اجتماع في مقر الجامعة (MNU)',
      'rel.form.scopeLabel': 'النطاق المقترح والأهداف والمخرجات',
      'rel.form.scopePlaceholder': 'وضّح أهداف التعاون المقترح، والفئة المستهدفة أو المخرجات المتوقعة، والإطار الزمني المبدئي (٢٠ حرفاً على الأقل)...',
      'rel.form.submitBtn': 'إصدار وإرسال ملخص طلب الشراكة',
      'rel.form.slaNote': 'يتم إصدار رقم مرجعي رسمي (MBI-REL) ومراجعة الطلب من قِبل إدارة العلاقات الخارجية خلال ٤٨–٧٢ ساعة عمل.',

      'rel.err.orgName': 'يُرجى إدخال اسم الجهة أو المؤسسة.',
      'rel.err.orgType': 'يُرجى اختيار تصنيف الجهة.',
      'rel.err.repName': 'يُرجى إدخال اسم الممثل الرسمي ومنصبه الوظيفي.',
      'rel.err.repEmail': 'يُرجى إدخال بريد إلكتروني رسمي صحيح (مثال: name@institution.edu).',
      'rel.err.partnershipTrack': 'يُرجى اختيار مسار الشراكة المستهدف.',
      'rel.err.proposalScope': 'يُرجى كتابة ملخص واضح لنطاق الشراكة والأهداف (٢٠ حرفاً على الأقل).',

      'rel.success.title': 'تم تسجيل مقترح الشراكة وإعداد الملف الرسمي',
      'rel.success.desc': 'تم تخصيص رقم مرجعي لطلبكم المؤسسي وتنسيق الملف الكامل أدناه. يمكنكم نسخ الملخص الرسمي أو فتح مسودة البريد الإلكتروني الموجهة إلى relations@medicinebank.org.',
      'rel.success.copyBtn': 'نسخ ملخص الشراكة المنسق',
      'rel.success.copiedBtn': 'تم نسخ الملخص ✓',
      'rel.success.mailBtn': 'فتح مسودة البريد الرسمي',
      'rel.success.resetBtn': 'تقديم طلب شراكة آخر',

      'rel.affiliations.eyebrow': 'السجل المؤسسي الموثق',
      'rel.affiliations.heading': 'الاعتماد الجامعي والعلاقات الدولية والإقليمية',
      'rel.affiliations.sub': 'سجل موثق لاعتماد مبادرة ميديسن بانك بجامعة المنصورة الأهلية، والشراكات التقنية النشطة، والندوات الدولية المشتركة، والاتفاقيات البحثية.',

      'rel.toast.emailCopied': 'تم نسخ البريد الرسمي: relations@medicinebank.org',
      'rel.toast.trackSelected': 'تم تحديد مسار الشراكة في نموذج الطلب أدناه.',
      'rel.toast.inquiryLogged': 'تم إصدار ملخص الشراكة بنجاح. الرقم المرجعي: ',
      'rel.toast.summaryCopied': 'تم نسخ ملف الشراكة المنسق إلى الحافظة.'
    }
  };

  function getLang() {
    if (window.MBI18n && typeof window.MBI18n.getLang === 'function') {
      return window.MBI18n.getLang() === 'ar' ? 'ar' : 'en';
    }
    var htmlLang = document.documentElement.getAttribute('lang');
    return htmlLang === 'ar' ? 'ar' : 'en';
  }

  function tr(key) {
    var lang = getLang();
    if (REL_I18N[lang] && REL_I18N[lang][key]) {
      return REL_I18N[lang][key];
    }
    if (window.MBI18n && typeof window.MBI18n.t === 'function') {
      var val = window.MBI18n.t(key);
      if (val && val !== key) return val;
    }
    return (REL_I18N.en && REL_I18N.en[key]) || key;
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

  function applyLocalTranslations() {
    var lang = getLang();
    var dict = REL_I18N[lang] || REL_I18N.en;

    var nodes = document.querySelectorAll('[data-i18n^="rel."]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      if (dict[key]) {
        nodes[i].textContent = dict[key];
      }
    }

    var placeholders = document.querySelectorAll('[data-i18n-placeholder^="rel."]');
    for (var j = 0; j < placeholders.length; j++) {
      var pKey = placeholders[j].getAttribute('data-i18n-placeholder');
      if (dict[pKey]) {
        placeholders[j].setAttribute('placeholder', dict[pKey]);
      }
    }
  }

  function renderTracks() {
    var grid = document.getElementById('tracksGrid');
    if (!grid) return;
    var lang = getLang();
    var tracks = CONFIG.TRACKS || [];
    var arrow = lang === 'ar' ? '←' : '→';

    var html = tracks
      .map(function (track) {
        var isSelected = selectedTrackId === track.id;
        var title = (track.title && track.title[lang]) || '';
        var badge = (track.badge && track.badge[lang]) || '';
        var desc = (track.desc && track.desc[lang]) || '';
        var bullets = (track.bullets && track.bullets[lang]) || [];
        var ctaText = isSelected
          ? tr('rel.tracks.selectedCta')
          : (track.cta && track.cta[lang]) || '';

        var bulletsHtml = bullets
          .map(function (b) {
            return '<li>' + escapeHtml(b) + '</li>';
          })
          .join('');

        return (
          '<article class="track-card' +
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
          '<span class="track-card__badge">' +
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
          '<button type="button" class="mb-btn ' +
          (isSelected ? 'mb-btn--primary-rel' : 'mb-btn--secondary') +
          ' mb-btn--sm track-select-btn" data-track-id="' +
          escapeHtml(track.id) +
          '">' +
          '<span>' +
          escapeHtml(ctaText) +
          '</span> <span aria-hidden="true">' +
          arrow +
          '</span>' +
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
      notifyToast(tr('rel.toast.trackSelected'));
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
    var lang = getLang();
    var steps = CONFIG.PROTOCOL || [];

    grid.innerHTML = steps
      .map(function (step) {
        var title = (step.title && step.title[lang]) || '';
        var desc = (step.desc && step.desc[lang]) || '';
        return (
          '<article class="protocol-step" role="listitem">' +
          '<div class="protocol-step__num">' +
          escapeHtml(step.num) +
          '</div>' +
          '<h3 class="protocol-step__title">' +
          escapeHtml(title) +
          '</h3>' +
          '<p class="protocol-step__desc">' +
          escapeHtml(desc) +
          '</p>' +
          '</article>'
        );
      })
      .join('');
  }

  function renderAffiliations() {
    var grid = document.getElementById('affiliationsGrid');
    if (!grid) return;
    var lang = getLang();
    var items = CONFIG.AFFILIATIONS || [];

    grid.innerHTML = items
      .map(function (item) {
        var org = (item.org && item.org[lang]) || '';
        var region = (item.region && item.region[lang]) || '';
        var desc = (item.desc && item.desc[lang]) || '';
        var statusLabel = (item.statusLabel && item.statusLabel[lang]) || '';
        var statusClass = 'status-pill--' + (item.status || 'active');

        return (
          '<article class="affiliation-card' +
          (item.isHome ? ' affiliation-card--home' : '') +
          '" role="listitem" data-affiliation-id="' +
          escapeHtml(item.id) +
          '">' +
          '<div class="affiliation-card__top">' +
          '<span class="status-pill ' +
          escapeHtml(statusClass) +
          '">' +
          escapeHtml(statusLabel) +
          '</span>' +
          '</div>' +
          '<h3 class="affiliation-card__org">' +
          escapeHtml(org) +
          '</h3>' +
          '<div class="affiliation-card__region">' +
          escapeHtml(region) +
          '</div>' +
          '<p class="affiliation-card__desc">' +
          escapeHtml(desc) +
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
    var lang = getLang();
    var contactEmail = CONFIG.CONTACT_EMAIL || 'relations@medicinebank.org';

    if (lang === 'ar') {
      return [
        '============================================================',
        'مبادرة ميديسن بانك (MEDICINEBANK) — جامعة المنصورة الأهلية',
        'ملف مقترح شراكة مؤسسية · مكتب العلاقات الخارجية',
        '============================================================',
        'الرقم المرجعي       : ' + record.refId,
        'تاريخ التسجيل       : ' + record.dateIso,
        'جهة الاستلام        : ' + contactEmail,
        '------------------------------------------------------------',
        '١. بيانات الجهة والممثل الرسمي',
        '------------------------------------------------------------',
        'اسم الجهة / المؤسسة : ' + record.orgName,
        'تصنيف الجهة        : ' + record.orgTypeLabel,
        'الممثل الرسمي       : ' + record.repName,
        'البريد الرسمي       : ' + record.repEmail,
        '------------------------------------------------------------',
        '٢. إطار الشراكة وآلية المواءمة',
        '------------------------------------------------------------',
        'مسار الشراكة        : ' + record.trackLabel,
        'آلية المتابعة       : ' + record.followUpLabel,
        '------------------------------------------------------------',
        '٣. النطاق المقترح والأهداف والمخرجات',
        '------------------------------------------------------------',
        record.proposalScope,
        '============================================================',
        'مكتب العلاقات الخارجية · معتمدة بجامعة المنصورة الأهلية (مارس ٢٠٢٦)'
      ].join('\n');
    }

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
      setFieldError(orgNameEl, tr('rel.err.orgName'));
      firstInvalid = firstInvalid || orgNameEl;
    }

    var orgType = orgTypeEl ? orgTypeEl.value.trim() : '';
    if (!orgType) {
      setFieldError(orgTypeEl, tr('rel.err.orgType'));
      firstInvalid = firstInvalid || orgTypeEl;
    }

    var repName = repNameEl ? repNameEl.value.trim() : '';
    if (!repName) {
      setFieldError(repNameEl, tr('rel.err.repName'));
      firstInvalid = firstInvalid || repNameEl;
    }

    var repEmail = repEmailEl ? repEmailEl.value.trim() : '';
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!repEmail || !emailRegex.test(repEmail)) {
      setFieldError(repEmailEl, tr('rel.err.repEmail'));
      firstInvalid = firstInvalid || repEmailEl;
    }

    var trackId = trackEl ? trackEl.value.trim() : '';
    if (!trackId) {
      setFieldError(trackEl, tr('rel.err.partnershipTrack'));
      firstInvalid = firstInvalid || trackEl;
    }

    var proposalScope = scopeEl ? scopeEl.value.trim() : '';
    if (!proposalScope || proposalScope.length < 20) {
      setFieldError(scopeEl, tr('rel.err.proposalScope'));
      firstInvalid = firstInvalid || scopeEl;
    }

    var successCard = document.getElementById('inquirySuccess');
    var formEl = document.getElementById('partnershipForm');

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
    if (refBadge) refBadge.textContent = refId;

    var summaryBox = document.getElementById('inquirySummaryBox');
    if (summaryBox) summaryBox.textContent = summaryText;

    dispatchViaAdapter(lastSubmissionRecord, summaryText);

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

    notifyToast(tr('rel.toast.inquiryLogged') + refId);
  }

  function resetInquiryForm() {
    var formEl = document.getElementById('partnershipForm');
    var successCard = document.getElementById('inquirySuccess');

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

      var lang = getLang();
      var results = [];

      // 1. Search Partnership Tracks
      var tracks = CONFIG.TRACKS || [];
      tracks.forEach(function (track) {
        var hay = [
          track.id,
          track.code,
          track.title && track.title.en,
          track.title && track.title.ar,
          track.badge && track.badge.en,
          track.badge && track.badge.ar,
          track.desc && track.desc.en,
          track.desc && track.desc.ar,
          ((track.bullets && track.bullets.en) || []).join(' '),
          ((track.bullets && track.bullets.ar) || []).join(' ')
        ]
          .join(' ')
          .toLowerCase();

        if (hay.indexOf(q) !== -1) {
          var title = (track.title && track.title[lang]) || '';
          var desc = (track.desc && track.desc[lang]) || '';
          var cat = (track.badge && track.badge[lang]) || 'Partnership Track';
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
        var hay = [
          step.num,
          step.title && step.title.en,
          step.title && step.title.ar,
          step.desc && step.desc.en,
          step.desc && step.desc.ar
        ]
          .join(' ')
          .toLowerCase();

        if (hay.indexOf(q) !== -1) {
          var title = step.num + ' · ' + ((step.title && step.title[lang]) || '');
          var desc = (step.desc && step.desc[lang]) || '';
          var cat = lang === 'ar' ? 'بروتوكول التعاون' : 'Collaboration Protocol';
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
        var hay = [
          aff.id,
          aff.org && aff.org.en,
          aff.org && aff.org.ar,
          aff.region && aff.region.en,
          aff.region && aff.region.ar,
          aff.desc && aff.desc.en,
          aff.desc && aff.desc.ar,
          aff.statusLabel && aff.statusLabel.en,
          aff.statusLabel && aff.statusLabel.ar
        ]
          .join(' ')
          .toLowerCase();

        if (hay.indexOf(q) !== -1) {
          var title = (aff.org && aff.org[lang]) || '';
          var desc = (aff.desc && aff.desc[lang]) || '';
          var cat = (aff.statusLabel && aff.statusLabel[lang]) || 'Affiliation';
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
            meta: (aff.region && aff.region[lang]) || cat,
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
          notifyToast(tr('rel.toast.emailCopied'));
          copyEmailBtn.textContent = tr('rel.desk.copiedEmailBtn');
          setTimeout(function () {
            copyEmailBtn.textContent = tr('rel.desk.copyEmailBtn');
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
          notifyToast(tr('rel.toast.summaryCopied'));
          copySummaryBtn.textContent = tr('rel.success.copiedBtn');
          setTimeout(function () {
            copySummaryBtn.textContent = tr('rel.success.copyBtn');
          }, 2400);
        });
      });
    }

    // 7. Reset Inquiry button
    var resetInquiryBtn = document.getElementById('resetInquiryBtn');
    if (resetInquiryBtn) {
      resetInquiryBtn.addEventListener('click', resetInquiryForm);
    }

    // 8. Language change listener
    window.addEventListener('mb-lang-changed', function () {
      applyLocalTranslations();
      renderTracks();
      renderProtocol();
      renderAffiliations();
      if (lastSubmissionRecord) {
        var summaryBox = document.getElementById('inquirySummaryBox');
        var newSummary = buildSummaryDossier(lastSubmissionRecord);
        if (summaryBox) summaryBox.textContent = newSummary;
        dispatchViaAdapter(lastSubmissionRecord, newSummary);
      }
    });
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
    if (window.MBI18n && typeof window.MBI18n.registerTranslations === 'function') {
      try {
        window.MBI18n.registerTranslations(REL_I18N);
        if (
          typeof window.MBI18n.t === 'function' &&
          window.MBI18n.t('rel.hero.title') === 'rel.hero.title'
        ) {
          window.MBI18n.registerTranslations('en', REL_I18N.en);
          window.MBI18n.registerTranslations('ar', REL_I18N.ar);
        }
        if (typeof window.MBI18n.applyTranslations === 'function') {
          window.MBI18n.applyTranslations();
        }
      } catch (e) {
        // Fallback to local translation applicator
      }
    }

    hydrateDeskConfig();
    applyLocalTranslations();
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
