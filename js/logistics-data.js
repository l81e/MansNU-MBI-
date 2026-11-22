/**
 * MedicineBank Initiative — Mansoura National University (MansNU)
 * Logistics Sector Data & Bilingual Translations (EN / AR)
 *
 * ============================================================================
 * 1-LINE CONFIGURATION SWAPS FOR LOGISTICS MAINTAINERS:
 * ============================================================================
 * When Samir deploys the upgraded MedicineBank Data website, swap the URL below
 * on a single line and commit — Flagship #1, Directory cards, Quick Guide modal,
 * and Header Search Overlay will update automatically across EN & AR.
 */
const DATA_PLATFORM_URL = 'https://medicinebank.org';

/**
 * Official Logistics Engineering & Infrastructure Desk Email
 * Used by the "Propose a Tool / Report an Issue" static modal.
 */
const LOGISTICS_CONTACT_EMAIL = 'logistics@medicinebank.org';

window.MB_LOGISTICS_DATA = {
  config: {
    dataPlatformUrl: DATA_PLATFORM_URL,
    contactEmail: LOGISTICS_CONTACT_EMAIL,
    institution: 'Mansoura National University (MansNU)',
    accreditationDate: 'March 2026'
  },

  categories: [
    {
      id: 'all',
      label: {
        en: 'All Platforms',
        ar: 'جميع المنصات'
      }
    },
    {
      id: 'archive',
      label: {
        en: 'Academic Archive',
        ar: 'الأرشيف الأكاديمي'
      }
    },
    {
      id: 'study',
      label: {
        en: 'Study & Recall',
        ar: 'المذاكرة والاسترجاع النشط'
      }
    },
    {
      id: 'publishing',
      label: {
        en: 'Publishing',
        ar: 'النشر العلمي'
      }
    },
    {
      id: 'governance',
      label: {
        en: 'Campus Governance',
        ar: 'الحوكمة الطلابية'
      }
    }
  ],

  platforms: [
    {
      id: 'medicinebank-data-platform',
      code: 'DATA',
      category: 'archive',
      status: 'upgrading',
      flagship: true,
      flagshipPrimary: true,
      url: DATA_PLATFORM_URL,
      secondaryUrl: null,
      en: {
        eyebrow: 'Flagship Platform #1 · Core Academic Repository',
        title: 'MedicineBank Data Platform',
        statusLabel: 'Active · Upgrading Architecture',
        shortDesc:
          'Centralized archive of MNU medical lectures, study notes, and module records organized by academic year and semester — filling the gap left by Moodle.',
        overview:
          'Serving over 2,000 active students across Mansoura National University, the MedicineBank Data Platform is the foundational academic repository engineered by the Logistics Sector. It indexes lectures, curated study summaries, and official module records by cohort, academic year, and semester to ensure uninterrupted access where legacy LMS systems fall short.',
        capabilities: [
          'Structured by Academic Year & Semester',
          'Lectures, Notes & Module Records',
          'Medicine, Pharmacy & Dentistry Cohorts',
          '2,000+ Active MNU Student Users'
        ],
        gettingStarted: [
          'Select your college track and academic cohort from the main repository directory.',
          'Browse modules chronologically by semester and block to locate verified lecture slides, transcripts, and exam revisions.',
          'Note: The next-generation Data Platform engineering upgrade led by Samir is currently in final rollout while full live access remains uninterrupted.'
        ],
        audience: 'Mansoura National University students across Medicine, Pharmacy, and Dentistry (Cohorts 2–5 · 3,179 represented students).',
        meta: 'medicinebank.org · Academic Repository',
        primaryCta: 'Launch Data Platform',
        quickGuideCta: 'Quick Guide'
      },
      ar: {
        eyebrow: 'المنصة الرئيسية الأولى · المستودع الأكاديمي المركزي',
        title: 'منصة بيانات ميديسن بانك (MedicineBank Data)',
        statusLabel: 'متاحة حالياً · قيد التطوير الهيكلي',
        shortDesc:
          'الأرشيف المركزي لمحاضرات ومذكرات وسجلات المقررات الطبية بجامعة المنصورة الأهلية، مصنّفاً بدقة حسب السنة الدراسية والفصل الأكاديمي لسد فجوة منصة Moodle.',
        overview:
          'تخدم منصة بيانات ميديسن بانك أكثر من ٢,٠٠٠ طالب نشط بجامعة المنصورة الأهلية، وتُعدّ الركيزة الأكاديمية الأساسية التي يطورها قطاع اللوجستيات. تُفهرس المنصة المحاضرات والملخصات المعتمدة وسجلات الموديولات حسب الدفعة والسنة والفصل الدراسي لضمان وصول فوري وموثوق للمحتوى العلمي.',
        capabilities: [
          'تصنيف منهجي حسب السنة والفصل الدراسي',
          'محاضرات ومذكرات وسجلات المقررات',
          'تغطية كليات الطب والصيدلة وطب الأسنان',
          'أكثر من ٢,٠٠٠ طالب نشط في الجامعة'
        ],
        gettingStarted: [
          'اختر مسار كليتك ودفعتك الأكاديمية من الدليل الرئيسي للمستودع.',
          'تصفّح الموديولات مرتبةً زمنياً حسب الفصل الدراسي للوصول إلى ملفات المحاضرات والملخصات والمراجعات المعتمدة.',
          'ملاحظة تقنية: يجري حالياً إطلاق الترقية الهندسية الجديدة للمنصة بقيادة م. سمير مع استمرار عمل المنصة الحالية بكامل طاقتها دون انقطاع.'
        ],
        audience: 'طلاب جامعة المنصورة الأهلية بكليات الطب البشري والصيدلة وطب الأسنان (الدفعات ٢ إلى ٥ · ٣,١٧٩ طالباً).',
        meta: 'medicinebank.org · الأرشيف الأكاديمي المركزي',
        primaryCta: 'افتح منصة البيانات',
        quickGuideCta: 'دليل الاستخدام'
      }
    },
    {
      id: 'medbank-flashcards-curriculum',
      code: 'ANKI',
      category: 'study',
      status: 'live',
      flagship: true,
      flagshipPrimary: false,
      url: 'https://data.medicinebank.org/',
      secondaryUrl: 'https://data.medicinebank.org/flash.html',
      en: {
        eyebrow: 'Flagship Platform #2 · Clinical Spaced-Repetition Workstation',
        title: 'MedBank Flashcards Curriculum',
        statusLabel: 'Live · Offline-First FSRS-5',
        shortDesc:
          'Offline-first clinical spaced-repetition curriculum workstation powered by true FSRS-5 scheduling, KaTeX medical formulas, sovereign IndexedDB vault, and universal Anki (.apkg) + Image Occlusion support.',
        overview:
          'Built for high-retention medical mastery, the MedBank Flashcards Curriculum pairs a structured curriculum hub with an advanced FSRS-5 review workstation. All progress is stored locally in a sovereign browser IndexedDB vault for instant offline reliability, complete with native Anki (.apkg) deck import, anatomical Image Occlusion, and KaTeX physiological equations.',
        capabilities: [
          'True FSRS-5 Spaced-Repetition Engine',
          'Universal Anki (.apkg) & Image Occlusion',
          'Sovereign IndexedDB Offline-First Vault',
          'KaTeX Medical & Pharmacological Formulas'
        ],
        gettingStarted: [
          'Open the Curriculum Hub (data.medicinebank.org) to browse official MNU module decks or import existing Anki (.apkg) packages.',
          'Launch the FSRS-5 Review Workstation (flash.html) to run daily active-recall sessions with anatomical Image Occlusion masks.',
          'Offline Tip: Your review logs and scheduling state persist locally in IndexedDB so you can study seamlessly on campus or in clinical wards without internet.'
        ],
        audience: 'Pre-clinical and clinical medical, pharmacy, and dental students seeking evidence-based long-term retention.',
        meta: 'data.medicinebank.org · FSRS-5 Workstation',
        primaryCta: 'Open Curriculum Hub',
        secondaryCta: 'Launch FSRS-5 Flashcards',
        quickGuideCta: 'Quick Guide'
      },
      ar: {
        eyebrow: 'المنصة الرئيسية الثانية · محطة التكرار المتباعد السريري',
        title: 'منظومة بطاقات ميديسن بانك التعليمية (Flashcards Curriculum)',
        statusLabel: 'متاحة ومباشرة · FSRS-5 بدون إنترنت',
        shortDesc:
          'محطة مذاكرة سريرية تعمل دون اتصال بالإنترنت بتقنية التكرار المتباعد FSRS-5، مع دعم المعادلات الطبية عبر KaTeX، وخزينة بيانات محلية IndexedDB، ودعم كامل لحزم Anki (.apkg) وإخفاء الصور التشريحية.',
        overview:
          'صُممت منظومة البطاقات التعليمية لترسيخ الذاكرة الطبية طويلة المدى؛ إذ تجمع بين فهرس المناهج الدراسية ومحطة مراجعة متطورة تعمل بخوارزمية FSRS-5. تُحفظ بيانات التقدم محلياً في المتصفح عبر IndexedDB لضمان العمل الفوري دون إنترنت، مع توافق كامل مع ملفات Anki (.apkg) وبطاقات Image Occlusion التشريحية.',
        capabilities: [
          'خوارزمية التكرار المتباعد الحقيقية FSRS-5',
          'دعم كامل لملفات Anki (.apkg) وإخفاء الصور التشريحية',
          'تخزين محلي سيادي IndexedDB يعمل دون إنترنت',
          'عرض المعادلات الطبية والدوائية عبر KaTeX'
        ],
        gettingStarted: [
          'افتح بوابة المنهج (data.medicinebank.org) لاستعراض حزم الموديولات المعتمدة أو استيراد ملفات Anki (.apkg) الخاصة بك.',
          'انتقل إلى محطة المراجعة السريرية (flash.html) لبدء جلسات الاسترجاع النشط اليومية واختبار البطاقات التشريحية.',
          'نصيحة للعمل دون إنترنت: تُحفظ سجلات المراجعة وجدولة البطاقات محلياً داخل متصفحك لتتمكن من المذاكرة في الكلية أو المستشفى دون الحاجة لاتصال بالشبكة.'
        ],
        audience: 'طلاب المراحل الأكاديمية والإكلينيكية بكليات الطب والصيدلة وطب الأسنان الراغبين في استيعاب علمي طويل الأمد.',
        meta: 'data.medicinebank.org · محطة FSRS-5',
        primaryCta: 'افتح بوابة المناهج',
        secondaryCta: 'تشغيل محطة البطاقات FSRS-5',
        quickGuideCta: 'دليل الاستخدام'
      }
    },
    {
      id: 'flashcards-deck-studio',
      code: 'STUDIO',
      category: 'study',
      status: 'live',
      flagship: false,
      flagshipPrimary: false,
      url: 'https://data.medicinebank.org/flashmake.html',
      secondaryUrl: null,
      en: {
        eyebrow: 'Curriculum Authoring Tool · Study & Recall',
        title: 'Flashcards Deck Studio',
        statusLabel: 'Live · Authoring Suite',
        shortDesc:
          'Interactive medical flashcard & deck authoring studio for building, editing, and exporting curriculum-aligned study decks.',
        overview:
          'Flashcards Deck Studio empowers MNU students and academic contributors to build, refine, and package structured flashcard decks directly in the browser. Designed as the companion authoring environment to the MedBank Flashcards Curriculum, it streamlines collaborative module deck creation and standardized export.',
        capabilities: [
          'Browser-Native Deck & Card Builder',
          'Cloze Deletion & Image Occlusion Authoring',
          'KaTeX Formula & Rich Clinical Formatting',
          'Direct Export to MedBank & Anki Formats'
        ],
        gettingStarted: [
          'Launch Deck Studio (flashmake.html) and initialize a new module deck or load an existing study package for editing.',
          'Create high-yield question-and-answer, cloze deletion, or anatomical diagram cards tagged by lecture topic.',
          'Export your finished deck for immediate personal study in the FSRS-5 workstation or share it with your cohort.'
        ],
        audience: 'Student deck authors, academic contributors, and study group leads across MNU medical faculties.',
        meta: 'data.medicinebank.org/flashmake.html · Authoring',
        primaryCta: 'Launch Deck Studio',
        quickGuideCta: 'Quick Guide'
      },
      ar: {
        eyebrow: 'أداة تأليف المحتوى · المذاكرة والاسترجاع النشط',
        title: 'استوديو تصميم البطاقات التعليمية (Deck Studio)',
        statusLabel: 'متاح ومباشر · بيئة تأليف',
        shortDesc:
          'استوديو تفاعلي لتصميم وتحرير وتصدير حزم البطاقات الطبية التعليمية المتوافقة مع المناهج الأكاديمية.',
        overview:
          'يمكّن استوديو تصميم البطاقات (Deck Studio) طلاب جامعة المنصورة الأهلية والمساهمين الأكاديميين من إنشاء وتحرير وتجهيز حزم البطاقات التعليمية مباشرة عبر المتصفح. صُمم الاستوديو ليكون بيئة التأليف المكملة لمنظومة البطاقات السريرية، مما يسهّل إعداد محتوى الموديولات وتصديره بمعايير موحدة.',
        capabilities: [
          'محرر بطاقات وحزم تعليمية مباشر في المتصفح',
          'إنشاء بطاقات الفراغات (Cloze) والصور التشريحية',
          'تنسيق سريري متقدم مع دعم معادلات KaTeX',
          'تصدير مباشر لمنظومة ميديسن بانك وصيغ Anki'
        ],
        gettingStarted: [
          'افتح استوديو التصميم (flashmake.html) وأنشئ حزمة موديول جديدة أو حمّل حزمة حالية لتحريرها.',
          'صمّم بطاقات الأسئلة والأجوبة أو إخفاء الكلمات والصور التشريحية مع تصنيفها حسب عنوان المحاضرة.',
          'صدّر الحزمة النهائية للمراجعة الفورية على محطة FSRS-5 أو لمشاركتها مع زملاء دفعتك.'
        ],
        audience: 'معدّو المحتوى العلمي، والمساهمون الأكاديميون، وقادة مجموعات المذاكرة بكليات القطاع الطبي.',
        meta: 'data.medicinebank.org/flashmake.html · استوديو التأليف',
        primaryCta: 'افتح استوديو البطاقات',
        quickGuideCta: 'دليل الاستخدام'
      }
    },
    {
      id: 'patholytica',
      code: 'PUB',
      category: 'publishing',
      status: 'live',
      flagship: false,
      flagshipPrimary: false,
      url: 'https://patholytica.com/',
      secondaryUrl: null,
      en: {
        eyebrow: 'Incubated Venture · Academic Publishing',
        title: 'Patholytica',
        statusLabel: 'Live · Startup Grind MNU Recognized',
        shortDesc:
          'Student-incubated medical publishing and peer-authored academic article platform recognized at Startup Grind MNU.',
        overview:
          'Incubated within the MedicineBank Initiative technical ecosystem and recognized at Startup Grind MNU, Patholytica is a dedicated medical publishing platform where student researchers and peer authors publish structured pathology, clinical science, and medical review articles.',
        capabilities: [
          'Peer-Authored Medical & Pathology Articles',
          'Incubated by MedicineBank Initiative',
          'Recognized at Startup Grind MNU',
          'Editorial Reading & Citation Interface'
        ],
        gettingStarted: [
          'Visit patholytica.com to explore published medical reviews, pathology breakdowns, and student-authored scientific articles.',
          'Filter publications by clinical specialty or disease system to supplement your module coursework.',
          'Connect with the editorial team to contribute peer-reviewed student manuscripts.'
        ],
        audience: 'Student researchers, medical writers, and clinical learners across Mansoura National University and partner faculties.',
        meta: 'patholytica.com · Medical Publishing',
        primaryCta: 'Visit Patholytica',
        quickGuideCta: 'Quick Guide'
      },
      ar: {
        eyebrow: 'مشروع محتضَن · النشر الطبي والأكاديمي',
        title: 'باثوليتيكا (Patholytica)',
        statusLabel: 'متاحة ومباشرة · مكرّمة في Startup Grind MNU',
        shortDesc:
          'منصة طلابية محتضَنة للنشر الطبي والمقالات الأكاديمية المحررة بواسطة الأقران، حازت على تقدير في فعالية Startup Grind بجامعة المنصورة الأهلية.',
        overview:
          'انطلقت منصة باثوليتيكا (Patholytica) ضمن الحاضنة التقنية لمبادرة ميديسن بانك ونالت التكريم في Startup Grind MNU؛ وهي منصة متخصصة في النشر الطبي تتيح للباحثين والكتاب من الطلاب نشر مقالات علمية ومراجعات منهجية في علم الأمراض والعلوم الإكلينيكية.',
        capabilities: [
          'مقالات طبية ومراجعات في علم الأمراض بقلم الطلاب',
          'محتضَنة تقنياً ضمن مبادرة ميديسن بانك',
          'مكرّمة في فعالية Startup Grind MNU',
          'واجهة قراءة تحريرية ومراجع علمية منظمة'
        ],
        gettingStarted: [
          'تصفّح موقع patholytica.com لقراءة المراجعات الطبية المنشورة وشروحات علم الأمراض والمقالات العلمية الطلابية.',
          'استعرض المنشورات حسب التخصص الإكلينيكي أو الجهاز الحيوي لإثراء دراستك الأكاديمية.',
          'تواصل مع هيئة التحرير للمساهمة بالمقالات والأوراق العلمية الطلابية.'
        ],
        audience: 'الباحثون من الطلاب، والكتّاب الطبيون، ودارسو العلوم الإكلينيكية بجامعة المنصورة الأهلية والجامعات الشريكة.',
        meta: 'patholytica.com · النشر الطبي الأكاديمي',
        primaryCta: 'زيارة منصة باثوليتيكا',
        quickGuideCta: 'دليل الاستخدام'
      }
    },
    {
      id: 'mnu-student-voting-portal',
      code: 'VOTE',
      category: 'governance',
      status: 'live',
      flagship: false,
      flagshipPrimary: false,
      url: 'https://vote.medicinebank.org/',
      secondaryUrl: null,
      en: {
        eyebrow: 'Digital Governance · Student Verification',
        title: 'MNU Student Voting Portal',
        statusLabel: 'Live · Verified Ballots',
        shortDesc:
          'Transparent digital voting and student verification portal supporting Mansoura National University student initiatives.',
        overview:
          'Engineered by the Logistics Sector to uphold procedural integrity across campus elections, referendums, and cohort decisions, the MNU Student Voting Portal provides verifiable, tamper-resistant digital ballots for Mansoura National University student initiatives.',
        capabilities: [
          'Verified MNU Student Identity Check',
          'One-Student-One-Vote Cryptographic Integrity',
          'Real-Time Poll & Referendum Auditing',
          'Mobile-Ready Campus Governance Interface'
        ],
        gettingStarted: [
          'Access vote.medicinebank.org during active campus ballots, cohort polls, or initiative elections.',
          'Authenticate using your verified Mansoura National University student credentials.',
          'Cast your ballot and review published transparency tallies upon poll closure.'
        ],
        audience: 'Enrolled Mansoura National University students participating in cohort governance and official student ballots.',
        meta: 'vote.medicinebank.org · Campus Governance',
        primaryCta: 'Open Voting Portal',
        quickGuideCta: 'Quick Guide'
      },
      ar: {
        eyebrow: 'الحوكمة الرقمية · التحقق الطلابي',
        title: 'بوابة التصويت الطلابي بجامعة المنصورة الأهلية',
        statusLabel: 'متاحة ومباشرة · اقتراع موثّق',
        shortDesc:
          'بوابة رقمية شفافة للتصويت والتحقق من هوية الطلاب لدعم المبادرات والاستفتاءات الطلابية بجامعة المنصورة الأهلية.',
        overview:
          'طوّر قطاع اللوجستيات بوابة التصويت الطلابي لضمان أعلى معايير النزاهة والشفافية في الاستفتاءات الأكاديمية وانتخابات المبادرات وقرارات الدفعات؛ إذ توفّر آلية اقتراع رقمية موثقة ومحصّنة ضد التكرار لطلاب جامعة المنصورة الأهلية.',
        capabilities: [
          'التحقق الموثوق من الهوية الطلابية بالجامعة',
          'ضمان صوت واحد لكل طالب بنزاهة رقمية كاملة',
          'رصد وتدقيق شفاف لنتائج الاستفتاءات الطلابية',
          'واجهة استخدام متجاوبة وسريعة عبر الهواتف'
        ],
        gettingStarted: [
          'ادخل إلى vote.medicinebank.org خلال فترات التصويت الرسمي أو استفتاءات الدفعات الأكاديمية.',
          'أكّد هويتك الطلابية باستخدام بياناتك المعتمدة في جامعة المنصورة الأهلية.',
          'أدلِ بصوتك واطّلع على النتائج الموثقة فور إغلاق باب الاقتراع.'
        ],
        audience: 'طلاب جامعة المنصورة الأهلية المقيدون والمشاركون في الحوكمة الطلابية والاستفتاءات الأكاديمية.',
        meta: 'vote.medicinebank.org · الحوكمة الطلابية',
        primaryCta: 'افتح بوابة التصويت',
        quickGuideCta: 'دليل الاستخدام'
      }
    }
  ],

  translations: {
    en: {
      'log.hero.badge': 'Logistics Sector · Technical Infrastructure',
      'log.hero.title': 'Academic Infrastructure & Student Tools',
      'log.hero.dek':
        'The Logistics Sector serves as the engineering and technical backbone of the MedicineBank Initiative at Mansoura National University — operating resilient academic repositories, offline-first spaced-repetition workstations, scientific publishing infrastructure, and campus governance portals for Medicine, Pharmacy, and Dentistry cohorts.',
      'log.hero.ctaFlagship': 'Explore Flagship Platforms',
      'log.hero.ctaDirectory': 'Browse Full Directory',

      'log.kpi.1.value': '2,000+',
      'log.kpi.1.label': 'Active Platform Students',
      'log.kpi.1.sub': 'Daily academic & repository users on MedicineBank.org',
      'log.kpi.2.value': '3,179',
      'log.kpi.2.label': 'Represented Cohort Members',
      'log.kpi.2.sub': 'Serving MNU medical cohorts 2 through 5',
      'log.kpi.3.value': '5',
      'log.kpi.3.label': 'Production Student Platforms',
      'log.kpi.3.sub': 'Publicly accessible digital academic utilities',
      'log.kpi.4.value': '3 Colleges',
      'log.kpi.4.label': 'Open Access Mandate',
      'log.kpi.4.sub': 'Uniting Medicine, Pharmacy & Dentistry at MansNU',

      'log.flagship.eyebrow': 'Core Production Systems',
      'log.flagship.heading': 'Flagship Academic Platforms',
      'log.flagship.sub':
        'Primary student workstations engineered to bridge curriculum distribution gaps and power evidence-based clinical recall across Mansoura National University.',

      'log.directory.eyebrow': 'Verified Public Infrastructure',
      'log.directory.heading': 'Student Platforms & Tools Directory',
      'log.directory.sub':
        'Filter by functional domain or search by keyword across all live student-facing platforms operated and incubated by the Logistics Sector.',
      'log.directory.searchPlaceholder': 'Search tools by name, code (DATA, ANKI, PUB…), or capability…',
      'log.directory.searchAria': 'Filter Logistics platforms by keyword',
      'log.directory.emptyTitle': 'No matching student platforms found',
      'log.directory.emptyDesc':
        'No tools matched your active category or keyword filter. Reset the filters to view all 5 verified MedicineBank platforms.',
      'log.directory.clearFilters': 'Clear Filters',

      'log.gov.eyebrow': 'Infrastructure Maintenance & Open Access Governance',
      'log.gov.heading': 'Maintained for Continuous Academic Reliability',
      'log.gov.desc':
        'Every platform in the MedicineBank Logistics ecosystem is maintained with zero paywalls for enrolled students. Internal indexing utilities and administrative tooling are isolated from public directories to ensure clarity, security, and institutional resilience.',
      'log.gov.cta': 'Propose a Tool or Report an Issue',

      'log.modal.overview': 'Platform Overview',
      'log.modal.capabilities': 'Key Technical Capabilities',
      'log.modal.gettingStarted': 'Getting Started & Offline Workflow',
      'log.modal.audience': 'Intended Cohort & Audience',
      'log.modal.close': 'Close Window',

      'log.suggest.title': 'Propose a Student Tool or Report an Issue',
      'log.suggest.subtitle':
        'Submit a technical report, broken link alert, or new student platform proposal directly to the MedicineBank Logistics Engineering Desk.',
      'log.suggest.typeLabel': 'Submission Type',
      'log.suggest.typeProposal': 'Propose a New Student Tool / Feature',
      'log.suggest.typeIssue': 'Report a Broken Link or Technical Issue',
      'log.suggest.typeDataset': 'Request Module Archive / Deck Update',
      'log.suggest.toolNameLabel': 'Platform or Proposed Tool Name',
      'log.suggest.toolNamePlaceholder': 'e.g., MedicineBank Data Platform or Clinical Calc',
      'log.suggest.detailsLabel': 'Technical Details & Cohort Impact',
      'log.suggest.detailsPlaceholder':
        'Describe the issue, affected module/URL, or how the proposed tool benefits Medicine, Pharmacy, or Dentistry cohorts…',
      'log.suggest.contactLabel': 'Your Name or MNU Email (Optional)',
      'log.suggest.contactPlaceholder': 'name@std.mansnu.edu.eg',
      'log.suggest.errorToolName': 'Please enter the platform or proposed tool name.',
      'log.suggest.errorDetails': 'Please provide at least 15 characters of technical detail.',
      'log.suggest.submitMailto': 'Send via Email Desk',
      'log.suggest.copySummary': 'Copy Report Summary',
      'log.suggest.copiedToast': 'Report summary copied to clipboard.',
      'log.suggest.sentToast': 'Opening email draft to logistics@medicinebank.org…'
    },
    ar: {
      'log.hero.badge': 'قطاع اللوجستيات · البنية التحتية التقنية',
      'log.hero.title': 'البنية التحتية الأكاديمية وأدوات الطلاب',
      'log.hero.dek':
        'يمثّل قطاع اللوجستيات العمود الفقري الهندسي والتقني لمبادرة ميديسن بانك بجامعة المنصورة الأهلية؛ حيث يدير المستودعات الأكاديمية المركزية، ومحطات المذاكرة بالتكرار المتباعد التي تعمل دون إنترنت، ومنصات النشر العلمي، وبوابات الحوكمة الطلابية لكليات الطب والصيدلة وطب الأسنان.',
      'log.hero.ctaFlagship': 'استكشف المنصات الرئيسية',
      'log.hero.ctaDirectory': 'تصفّح دليل الأدوات الكامل',

      'log.kpi.1.value': '+٢,٠٠٠',
      'log.kpi.1.label': 'طالب نشط على المنصة',
      'log.kpi.1.sub': 'يستخدمون المستودع الأكاديمي عبر MedicineBank.org',
      'log.kpi.2.value': '٣,١٧٩',
      'log.kpi.2.label': 'طالب مُمثَّل في الدفعات',
      'log.kpi.2.sub': 'تغطية شاملة للدفعات الأكاديمية من الثانية حتى الخامسة',
      'log.kpi.3.value': '٥',
      'log.kpi.3.label': 'منصات طلابية معتمدة',
      'log.kpi.3.sub': 'أنظمة رقمية متاحة مباشرة لخدمة الطلاب',
      'log.kpi.4.value': '٣ كليات',
      'log.kpi.4.label': 'إتاحة مفتوحة ومجانية',
      'log.kpi.4.sub': 'توحيد كليات الطب البشري والصيدلة وطب الأسنان',

      'log.flagship.eyebrow': 'الأنظمة التشغيلية الأساسية',
      'log.flagship.heading': 'المنصات الأكاديمية الرئيسية',
      'log.flagship.sub':
        'محطات العمل الطلابية الأساسية المصممة لسد فجوة أرشفة المقررات الدراسية وتمكين الاسترجاع السريري المبني على الأدلة في جامعة المنصورة الأهلية.',

      'log.directory.eyebrow': 'البنية الرقمية المتاحة للطلاب',
      'log.directory.heading': 'دليل المنصات والأدوات الطلابية',
      'log.directory.sub':
        'صنّف حسب المجال الوظيفي أو ابحث بالكلمات المفتاحية في جميع المنصات الطلابية المباشرة التي يديرها ويحتضنها قطاع اللوجستيات.',
      'log.directory.searchPlaceholder': 'ابحث باسم المنصة أو الرمز (DATA, ANKI, PUB…) أو الميزة التقنية…',
      'log.directory.searchAria': 'تصفية منصات اللوجستيات بالكلمات المفتاحية',
      'log.directory.emptyTitle': 'لا توجد منصات مطابقة لمعايير البحث',
      'log.directory.emptyDesc':
        'لم تطابق أي أداة الفئة المختارة أو كلمة البحث الحالية. أعد ضبط الفلاتر لعرض جميع منصات ميديسن بانك الخمس.',
      'log.directory.clearFilters': 'إعادة ضبط الفلاتر',

      'log.gov.eyebrow': 'استدامة البنية التحتية وحوكمة الوصول المفتوح',
      'log.gov.heading': 'بنية تقنية مستدامة لخدمة المجتمع الأكاديمي',
      'log.gov.desc':
        'تُدار جميع منصات قطاع اللوجستيات بمبادرة ميديسن بانك بإتاحة مجانية كاملة للطلاب المقيدين دون أي قيود. وقد فُصلت أدوات الفهرسة الداخلية والإدارة عن الدليل العام لضمان الوضوح والأمان واستقرار الأنظمة الطلابية.',
      'log.gov.cta': 'اقترح أداة جديدة أو أبلغ عن عطل تقني',

      'log.modal.overview': 'نظرة عامة على المنصة',
      'log.modal.capabilities': 'القدرات والمزايا التقنية',
      'log.modal.gettingStarted': 'خطوات البدء والعمل دون إنترنت',
      'log.modal.audience': 'الفئة المستهدفة والدفعات المستفيدة',
      'log.modal.close': 'إغلاق النافذة',

      'log.suggest.title': 'اقتراح أداة طلابية أو الإبلاغ عن عطل تقني',
      'log.suggest.subtitle':
        'أرسل بلاغاً تقنياً عن رابط لا يعمل أو مقترحاً لتطوير أداة طلابية جديدة مباشرةً إلى مكتب الهندسة واللوجستيات بمبادرة ميديسن بانك.',
      'log.suggest.typeLabel': 'نوع الطلب',
      'log.suggest.typeProposal': 'اقتراح أداة أو ميزة طلابية جديدة',
      'log.suggest.typeIssue': 'الإبلاغ عن رابط معطّل أو مشكلة تقنية',
      'log.suggest.typeDataset': 'طلب تحديث أرشيف موديول أو حزمة بطاقات',
      'log.suggest.toolNameLabel': 'اسم المنصة الحالية أو الأداة المقترحة',
      'log.suggest.toolNamePlaceholder': 'مثال: منصة بيانات ميديسن بانك أو حاسبة سريرية',
      'log.suggest.detailsLabel': 'التفاصيل التقنية والأثر الأكاديمي',
      'log.suggest.detailsPlaceholder':
        'اشرح المشكلة التقنية أو الرابط المتأثر، أو وضّح كيف ستسهم الأداة المقترحة في خدمة طلاب الطب أو الصيدلة أو طب الأسنان…',
      'log.suggest.contactLabel': 'الاسم أو البريد الجامعي (اختياري)',
      'log.suggest.contactPlaceholder': 'name@std.mansnu.edu.eg',
      'log.suggest.errorToolName': 'يرجى إدخال اسم المنصة أو الأداة المقترحة.',
      'log.suggest.errorDetails': 'يرجى كتابة تفاصيل تقنية واضحة (١٥ حرفاً على الأقل).',
      'log.suggest.submitMailto': 'إرسال عبر البريد الرسمي',
      'log.suggest.copySummary': 'نسخ ملخص البلاغ',
      'log.suggest.copiedToast': 'تم نسخ ملخص البلاغ إلى الحافظة بنجاح.',
      'log.suggest.sentToast': 'جاري فتح مسودة البريد إلى logistics@medicinebank.org…'
    }
  }
};
