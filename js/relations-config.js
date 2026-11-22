/**
 * MedicineBank — MansNU MBI
 * External Relations & Partnerships Configuration (js/relations-config.js)
 *
 * Static configuration for the Relations Sector portal (relations.html).
 * Edit CONTACT_EMAIL or INQUIRY_ADAPTER below to update the official receiving
 * address or switch from static mailto generation to a serverless webhook / Supabase table.
 */
(function () {
  'use strict';

  window.MB_RELATIONS_CONFIG = {
    // 1-LINE EDIT: Official receiving email for partnership & institutional inquiries
    CONTACT_EMAIL: 'relations@medicinebank.org',

    // Optional downloadable PDF URL for the Institutional Brief.
    // Leave empty ('') to trigger clean browser print-to-PDF via @media print stylesheet.
    BRIEF_PDF_URL: '',

    // Pluggable submission adapter supporting static GitHub Pages ('mailto'),
    // serverless form endpoints ('endpoint' e.g. Formspree / Web3Forms), or 'supabase'.
    INQUIRY_ADAPTER: {
      mode: 'mailto', // 'mailto' | 'endpoint' | 'supabase'
      endpointUrl: '', // Drop in Formspree or Web3Forms URL and change mode to 'endpoint'
      supabaseUrl: '', // Optional Supabase project URL
      supabaseAnonKey: '', // Optional anon key
      supabaseTable: 'partnership_inquiries'
    },

    // Official MedicineBank verified channels (matching medicinebank.org/about.php)
    SOCIALS: {
      linkedin: 'https://www.linkedin.com/company/medicinebank/',
      instagram: 'https://www.instagram.com/medicinebank.in?igsh=MXUzdmx6YXM3cW1xeQ==',
      youtube: 'https://youtube.com/@medicinebank.initiative?si=7f8DzbPTSvQMQuYL',
      discord: 'https://discord.gg/jsY3mGPKC4'
    },

    // 4 Official Partnership Tracks (Bilingual EN / AR)
    TRACKS: [
      {
        id: 'academic',
        code: 'TRK-01',
        icon: 'academic',
        badge: {
          en: 'TRACK 01 · RESEARCH & ACADEMIA',
          ar: 'المسار ٠١ · الأبحاث والشؤون الأكاديمية'
        },
        title: {
          en: 'Academic & Research Collaboration',
          ar: 'التعاون الأكاديمي والبحثي'
        },
        desc: {
          en: 'Co-develop peer-reviewed student research publications, cross-border methodology workshops, and joint academic Q&A symposia modeled on our 4-part peer-to-peer training series (7 completed student methodologies) and international sessions.',
          ar: 'التطوير المشترك للأبحاث الطلابية المحكمة، وورش عمل منهجيات البحث العابرة للحدود، والندوات الأكاديمية المشتركة استناداً إلى سلسلتنا التدريبية المكونة من ٤ أجزاء (٧ منهجيات بحثية طلابية مكتملة) وجلساتنا الدولية.'
        },
        bullets: {
          en: [
            'Joint multi-institutional student research cohorts & methodology mentoring',
            'International Q&A symposia & guest faculty lectures (450+ attendee benchmark)',
            'Reciprocal curriculum review & bilingual clinical study validation'
          ],
          ar: [
            'مجموعات بحثية طلابية مشتركة بين الجامعات وإشراف منهجي متكامل',
            'ندوات علمية دولية ومحاضرات لأعضاء هيئة التدريس (بمعيار ٤٥٠+ مشارك)',
            'مراجعة أكاديمية متبادلة وتدقيق دراسات الحالة السريرية ثنائية اللغة'
          ]
        },
        cta: {
          en: 'Select Academic Track',
          ar: 'اختر المسار الأكاديمي'
        }
      },
      {
        id: 'sponsorship',
        code: 'TRK-02',
        icon: 'sponsorship',
        badge: {
          en: 'TRACK 02 · INFRASTRUCTURE & GRANTS',
          ar: 'المسار ٠٢ · البنية التحتية والمنح'
        },
        title: {
          en: 'Institutional Sponsorship & Grants',
          ar: 'الرعاية المؤسسية والمنح التعليمية'
        },
        desc: {
          en: 'Underwrite open-access clinical education tools, high-availability server infrastructure, and merit-based academic grants serving 3,179+ medical, pharmacy, and dental students at Mansoura National University and 2,000+ active platform learners.',
          ar: 'دعم أدوات التعليم الطبي مفتوحة المصدر، والبنية التحتية التقنية عالية الاعتمادية، والمنح الأكاديمية التي تخدم أكثر من ٣,١٧٩ طالباً في كليات الطب والصيدلة وطب الأسنان بجامعة المنصورة الأهلية وأكثر من ٢,٠٠٠ مستخدم نشط.'
        },
        bullets: {
          en: [
            'Dedicated institutional attribution across MedicineBank academic tools & syllabi',
            'Direct funding for cloud infrastructure, AI clinical simulators & open access',
            'Named scholarship grants & annual student research excellence awards'
          ],
          ar: [
            'إسناد مؤسسي رسمي عبر أدوات ومناهج مبادرة ميديسن بانك الأكاديمية',
            'تمويل مباشر للبنية التحتية السحابية ومشغلات المحاكاة السريرية الذكية',
            'منح دراسية مسماة وجوائز سنوية للتميز في الأبحاث الطبية الطلابية'
          ]
        },
        cta: {
          en: 'Select Sponsorship Track',
          ar: 'اختر مسار الرعاية'
        }
      },
      {
        id: 'media',
        code: 'TRK-03',
        icon: 'media',
        badge: {
          en: 'TRACK 03 · MEDBANK RECORDS & EVENTS',
          ar: 'المسار ٠٣ · البودكاست والفعاليات'
        },
        title: {
          en: 'Events & Media Campaigns',
          ar: 'الفعاليات والحملات الإعلامية'
        },
        desc: {
          en: 'Partner with MedBank Records—reaching 147,000+ all-time plays and downloads, 4,690+ Spotify followers, and a growing YouTube presence—for flagship medical conferences, clinical awareness campaigns, and executive audio features.',
          ar: 'شراكة إعلامية عبر بودكاست «MedBank Records» — الذي حقق أكثر من ١٤٧,٠٠٠ استماع وتحميل، و٤,٦٩٠ متابعاً على سبوتيفاي، وحضوراً متنامياً على يوتيوب — لتغطية المؤتمرات الطبية وحملات التوعية الصحية والحوارات القيادية.'
        },
        bullets: {
          en: [
            'Co-branded episodes & clinical leadership spotlights on MedBank Records (147,000+ plays)',
            'Media patronage & live editorial coverage for regional medical conferences',
            'Public health awareness campaigns across Spotify (4,690+ followers), YouTube & campus networks'
          ],
          ar: [
            'حلقات مشتركة واستضافات لقادة القطاع الصحي عبر بودكاست MedBank Records (١٤٧,٠٠٠+ استماع)',
            'رعاية إعلامية وتغطية تحريرية مباشرة للمؤتمرات والملتقيات الطبية الإقليمية',
            'حملات توعية صحية متكاملة عبر سبوتيفاي (٤,٦٩٠+ متابع) ويوتيوب وشبكات الحرم الجامعي'
          ]
        },
        cta: {
          en: 'Select Media & Events Track',
          ar: 'اختر مسار الإعلام والفعاليات'
        }
      },
      {
        id: 'alliances',
        code: 'TRK-04',
        icon: 'alliances',
        badge: {
          en: 'TRACK 04 · INTER-UNIVERSITY NETWORK',
          ar: 'المسار ٠٤ · التحالفات الطلابية والجامعية'
        },
        title: {
          en: 'Student Societies & Inter-University Alliances',
          ar: 'الجمعيات الطلابية والتحالفات بين الجامعات'
        },
        desc: {
          en: 'Establish bilateral memoranda of understanding (MoUs) with medical student unions, regional chapters, and academic initiatives across MENA, Europe, and Asia for cross-campus exchanges and shared digital learning modules.',
          ar: 'إبرام مذكرات تفاهم ثنائية مع اتحادات طلاب الطب والجمعيات العلمية والمبادرات الأكاديمية في الشرق الأوسط وأوروبا وآسيا للتبادل المعرفي ومشاركة وحدات التعلم الرقمي.'
        },
        bullets: {
          en: [
            'Bilateral student union MoUs & cross-campus academic representation',
            'Shared personalization & technical integration on MedicineBank.org',
            'Co-hosted inter-university clinical competitions, symposia & peer workshops'
          ],
          ar: [
            'مذكرات تفاهم ثنائية مع الاتحادات الطلابية وتمثيل أكاديمي متبادل',
            'تكامل تقني ومشاركة للأدوات التعليمية المخصصة عبر منصة MedicineBank.org',
            'تنظيم مشترك للمسابقات السريرية والندوات العلمية وورش العمل بين الجامعات'
          ]
        },
        cta: {
          en: 'Select Alliance Track',
          ar: 'اختر مسار التحالفات'
        }
      }
    ],

    // 3-Step Institutional Collaboration Protocol (Bilingual EN / AR)
    PROTOCOL: [
      {
        num: '01',
        title: {
          en: 'Inquiry & Scope Brief',
          ar: 'تقديم طلب الشراكة وملخص النطاق'
        },
        desc: {
          en: 'Submit an institutional partnership brief via the Official Relations Desk outlining your organization, selected track, proposed deliverables, and timeline. Every brief is logged with a tracking reference within 48–72 business hours.',
          ar: 'تقديم مقترح شراكة مؤسسي عبر مكتب العلاقات الخارجية يوضح الجهة، والمسار المستهدف، والمخرجات المقترحة، والإطار الزمني. يتم تسجيل ومراجعة كل طلب برقم مرجعي خلال ٤٨ إلى ٧٢ ساعة عمل.'
        }
      },
      {
        num: '02',
        title: {
          en: 'Leadership Review & Alignment Call',
          ar: 'مراجعة القيادة واجتماع المواءمة'
        },
        desc: {
          en: 'The MedicineBank Executive Board and relevant Sector Directors evaluate academic, technical, and governance alignment, followed by a structured scoping call with your designated institutional representatives.',
          ar: 'يقوم المجلس التنفيذي لمبادرة ميديسن بانك ومديرو القطاعات المعنية بتقييم التوافق الأكاديمي والتقني والحوكمي، يليه اجتماع تنسيقي مع ممثلي جهتكم لضبط نطاق العمل المشترك.'
        }
      },
      {
        num: '03',
        title: {
          en: 'Institutional Endorsement & Formal MoU',
          ar: 'الاعتماد المؤسسي وتوقيع مذكرة التفاهم'
        },
        desc: {
          en: 'Upon mutual scope ratification and formal university faculty endorsement where required, both parties execute a Memorandum of Understanding (MoU) with defined KPIs, attribution standards, and milestone reviews.',
          ar: 'عقب المصادقة المتبادلة على نطاق العمل واستكمال الاعتمادات الجامعية الرسمية اللازمة، يوقع الطرفان مذكرة تفاهم رسمية تتضمن مؤشرات أداء واضحة ومعايير التوثيق ومحطات المراجعة.'
        }
      }
    ],

    // Verified International & Regional Relations Ledger (from medicinebank.org/about.php)
    AFFILIATIONS: [
      {
        id: 'mnu',
        isHome: true,
        status: 'active',
        statusLabel: {
          en: 'Accredited Home Institution · March 2026',
          ar: 'المؤسسة الأم المعتمدة · مارس ٢٠٢٦'
        },
        org: {
          en: 'Mansoura National University (MansNU)',
          ar: 'جامعة المنصورة الأهلية (MansNU)'
        },
        region: {
          en: 'Dakahlia, Egypt · Home Institution & Academic Umbrella',
          ar: 'الدقهلية، مصر · المقر المؤسسي والمظلة الأكاديمية'
        },
        desc: {
          en: 'Officially accredited in March 2026 by Mansoura National University, uniting Medicine, Pharmacy, and Dentistry cohorts across 3,179 medical students (cohorts 2–5) and 2,000+ active platform users.',
          ar: 'معتمدة رسمياً في مارس ٢٠٢٦ من جامعة المنصورة الأهلية، لتوحيد طلاب كليات الطب والصيدلة وطب الأسنان عبر ٣,١٧٩ طالباً (الدفعات ٢–٥) وأكثر من ٢,٠٠٠ مستخدم نشط للمنصة.'
        }
      },
      {
        id: 'lkc-singapore',
        isHome: false,
        status: 'pending',
        statusLabel: {
          en: 'Pending Formal University Endorsement',
          ar: 'قيد الاعتماد الجامعي الرسمي'
        },
        org: {
          en: 'LKC School of Medicine Student Union',
          ar: 'اتحاد طلاب كلية الطب لي كونغ تشيان (LKC)'
        },
        region: {
          en: 'Singapore · International Academic Partner',
          ar: 'سنغافورة · شريك أكاديمي دولي'
        },
        desc: {
          en: 'Verbal agreement established to co-develop joint student research publications and bilateral peer-reviewed methodology initiatives.',
          ar: 'اتفاق مبدئي لتأسيس وإصدار أبحاث طلابية دولية مشتركة ومبادرات منهجية محكمة بين الجانبين.'
        }
      },
      {
        id: 'react-iraq',
        isHome: false,
        status: 'pending',
        statusLabel: {
          en: 'Pending Formal University Endorsement',
          ar: 'قيد الاعتماد الجامعي الرسمي'
        },
        org: {
          en: 'REACT Initiative — Al Kafeel University',
          ar: 'مبادرة REACT — جامعة الكفيل'
        },
        region: {
          en: 'Iraq · Regional Research Partner',
          ar: 'العراق · شريك بحثي إقليمي'
        },
        desc: {
          en: 'Verbal agreement established to launch joint student research publications and cross-campus research methodology training across the region.',
          ar: 'اتفاق مبدئي لإطلاق منشورات بحثية طلابية مشتركة ومسارات تدريب منهجي للأقران على المستوى الإقليمي.'
        }
      },
      {
        id: 'triviadox-cairo',
        isHome: false,
        status: 'active',
        statusLabel: {
          en: 'Active Collaboration',
          ar: 'تعاون تقني نشط'
        },
        org: {
          en: 'Triviadox — Medical University of Cairo',
          ar: 'Triviadox — كلية الطب بالقاهرة'
        },
        region: {
          en: 'Cairo, Egypt · Technical & Personalization Partner',
          ar: 'القاهرة، مصر · شريك تقني وتطويري'
        },
        desc: {
          en: 'Active technical and personalization collaboration deployed on MedicineBank.org, advancing adaptive medical self-assessment and student learning workflows.',
          ar: 'تعاون تقني نشط في تخصيص وتطوير تجربة التعلم عبر منصة MedicineBank.org لتعزيز التقييم الذاتي التفاعلي لطلاب الطب.'
        }
      },
      {
        id: 'leicester-uk',
        isHome: false,
        status: 'live',
        statusLabel: {
          en: 'Completed Joint Event',
          ar: 'فعالية دولية مشتركة مكتملة'
        },
        org: {
          en: 'Leicester University Medical Association',
          ar: 'الجمعية الطبية بجامعة ليستر (Leicester University)'
        },
        region: {
          en: 'United Kingdom · International Symposium Partner',
          ar: 'المملكة المتحدة · شريك الندوات العلمية الدولية'
        },
        desc: {
          en: 'Joint multi-country research Q&A symposium following our 4-part peer-to-peer training series, drawing 450+ student attendees across international cohorts.',
          ar: 'تنظيم مشترك لندوة دولية موسعة للأسئلة والأجوبة البحثية عقب سلسلتنا التدريبية المكونة من ٤ أجزاء، استقطبت أكثر من ٤٥٠ طالباً من عدة دول.'
        }
      }
    ]
  };
})();
