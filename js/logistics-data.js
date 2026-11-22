/**
 * MedicineBank Initiative — Mansoura National University (MansNU)
 * Logistics Sector Data (English-Only)
 *
 * ============================================================================
 * 1-LINE CONFIGURATION SWAPS FOR LOGISTICS MAINTAINERS:
 * ============================================================================
 * When Samir deploys the upgraded MedicineBank Data website, swap the URL below
 * on a single line and commit — Flagship #1, Directory cards, Quick Guide modal,
 * and Header Search Overlay will update automatically.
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
      label: 'All Platforms'
    },
    {
      id: 'archive',
      label: 'Academic Archive'
    },
    {
      id: 'study',
      label: 'Study & Recall'
    },
    {
      id: 'publishing',
      label: 'Publishing'
    },
    {
      id: 'governance',
      label: 'Campus Governance'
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
    {
      id: 'medbank-flashcards-curriculum',
      code: 'ANKI',
      category: 'study',
      status: 'live',
      flagship: true,
      flagshipPrimary: false,
      url: 'https://data.medicinebank.org/',
      secondaryUrl: 'https://data.medicinebank.org/flash.html',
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
    {
      id: 'flashcards-deck-studio',
      code: 'STUDIO',
      category: 'study',
      status: 'live',
      flagship: false,
      flagshipPrimary: false,
      url: 'https://data.medicinebank.org/flashmake.html',
      secondaryUrl: null,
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
    {
      id: 'patholytica',
      code: 'PUB',
      category: 'publishing',
      status: 'live',
      flagship: false,
      flagshipPrimary: false,
      url: 'https://patholytica.com/',
      secondaryUrl: null,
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
    {
      id: 'mnu-student-voting-portal',
      code: 'VOTE',
      category: 'governance',
      status: 'live',
      flagship: false,
      flagshipPrimary: false,
      url: 'https://vote.medicinebank.org/',
      secondaryUrl: null,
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
    }
  ],

  messages: {
    errorToolName: 'Please enter the platform or proposed tool name.',
    errorDetails: 'Please provide at least 15 characters of technical detail.',
    copiedToast: 'Report summary copied to clipboard.',
    sentToast: 'Opening email draft to logistics@medicinebank.org…'
  }
};
