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
      mode: 'supabase', // 'mailto' | 'endpoint' | 'supabase'
      endpointUrl: '', // Drop in Formspree or Web3Forms URL and change mode to 'endpoint'
      supabaseUrl: 'https://zlqbyrooiunzcbqmzlod.supabase.co', // MansNU-MBI Backend project
      supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpscWJ5cm9vaXVuemNicW16bG9kIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYwMDU5MjYsImV4cCI6MjExMTU4MTkyNn0.XWJQIMVMiBDJ9ushc8lUEDqPTav27s01rNmzALGwpRI', // public anon key (RLS: insert-only)
      supabaseTable: 'partnership_inquiries'
    },

    // Official MedicineBank verified channels (matching medicinebank.org/about.php)
    SOCIALS: {
      linkedin: 'https://www.linkedin.com/company/medicinebank/',
      instagram: 'https://www.instagram.com/medicinebank.in?igsh=MXUzdmx6YXM3cW1xeQ==',
      youtube: 'https://youtube.com/@medicinebank.initiative?si=7f8DzbPTSvQMQuYL',
      discord: 'https://discord.gg/jsY3mGPKC4'
    },

    // 4 Official Partnership Tracks
    TRACKS: [
      {
        id: 'academic',
        code: 'TRK-01',
        icon: 'academic',
        badge: 'TRACK 01 · RESEARCH & ACADEMIA',
        title: 'Academic & Research Collaboration',
        desc: 'Co-develop peer-reviewed student research publications, cross-border methodology workshops, and joint academic Q&A symposia modeled on our 4-part peer-to-peer training series (7 completed student methodologies) and international sessions.',
        bullets: [
          'Joint multi-institutional student research cohorts & methodology mentoring',
          'International Q&A symposia & guest faculty lectures (450+ attendee benchmark)',
          'Reciprocal curriculum review & clinical study validation'
        ],
        cta: 'Select Academic Track'
      },
      {
        id: 'sponsorship',
        code: 'TRK-02',
        icon: 'sponsorship',
        badge: 'TRACK 02 · INFRASTRUCTURE & GRANTS',
        title: 'Institutional Sponsorship & Grants',
        desc: 'Underwrite open-access clinical education tools, high-availability server infrastructure, and merit-based academic grants serving 3,179+ medical, pharmacy, and dental students at Mansoura National University and 2,000+ active platform learners.',
        bullets: [
          'Dedicated institutional attribution across MedicineBank academic tools & syllabi',
          'Direct funding for cloud infrastructure, AI clinical simulators & open access',
          'Named scholarship grants & annual student research excellence awards'
        ],
        cta: 'Select Sponsorship Track'
      },
      {
        id: 'media',
        code: 'TRK-03',
        icon: 'media',
        badge: 'TRACK 03 · MEDBANK RECORDS & EVENTS',
        title: 'Events & Media Campaigns',
        desc: 'Partner with MedBank Records—reaching 147,000+ all-time plays and downloads, 4,690+ Spotify followers, and a growing YouTube presence—for flagship medical conferences, clinical awareness campaigns, and executive audio features.',
        bullets: [
          'Co-branded episodes & clinical leadership spotlights on MedBank Records (147,000+ plays)',
          'Media patronage & live editorial coverage for regional medical conferences',
          'Public health awareness campaigns across Spotify (4,690+ followers), YouTube & campus networks'
        ],
        cta: 'Select Media & Events Track'
      },
      {
        id: 'alliances',
        code: 'TRK-04',
        icon: 'alliances',
        badge: 'TRACK 04 · INTER-UNIVERSITY NETWORK',
        title: 'Student Societies & Inter-University Alliances',
        desc: 'Establish bilateral memoranda of understanding (MoUs) with medical student unions, regional chapters, and academic initiatives across MENA, Europe, and Asia for cross-campus exchanges and shared digital learning modules.',
        bullets: [
          'Bilateral student union MoUs & cross-campus academic representation',
          'Shared personalization & technical integration on MedicineBank.org',
          'Co-hosted inter-university clinical competitions, symposia & peer workshops'
        ],
        cta: 'Select Alliance Track'
      }
    ],

    // 3-Step Institutional Collaboration Protocol
    PROTOCOL: [
      {
        num: '01',
        title: 'Inquiry & Scope Brief',
        desc: 'Submit an institutional partnership brief via the Official Relations Desk outlining your organization, selected track, proposed deliverables, and timeline. Every brief is logged with a tracking reference within 48–72 business hours.'
      },
      {
        num: '02',
        title: 'Leadership Review & Alignment Call',
        desc: 'The MedicineBank Executive Board and relevant Sector Directors evaluate academic, technical, and governance alignment, followed by a structured scoping call with your designated institutional representatives.'
      },
      {
        num: '03',
        title: 'Institutional Endorsement & Formal MoU',
        desc: 'Upon mutual scope ratification and formal university faculty endorsement where required, both parties execute a Memorandum of Understanding (MoU) with defined KPIs, attribution standards, and milestone reviews.'
      }
    ],

    // Verified International & Regional Relations Ledger (from medicinebank.org/about.php)
    AFFILIATIONS: [
      {
        id: 'mnu',
        isHome: true,
        status: 'active',
        statusLabel: 'Accredited Home Institution · March 2026',
        org: 'Mansoura National University (MansNU)',
        region: 'Dakahlia, Egypt · Home Institution & Academic Umbrella',
        desc: 'Officially accredited in March 2026 by Mansoura National University, uniting Medicine, Pharmacy, and Dentistry cohorts across 3,179 medical students (cohorts 2–5) and 2,000+ active platform users.'
      },
      {
        id: 'lkc-singapore',
        isHome: false,
        status: 'pending',
        statusLabel: 'Pending Formal University Endorsement',
        org: 'LKC School of Medicine Student Union',
        region: 'Singapore · International Academic Partner',
        desc: 'Verbal agreement established to co-develop joint student research publications and bilateral peer-reviewed methodology initiatives.'
      },
      {
        id: 'react-iraq',
        isHome: false,
        status: 'pending',
        statusLabel: 'Pending Formal University Endorsement',
        org: 'REACT Initiative — Al Kafeel University',
        region: 'Iraq · Regional Research Partner',
        desc: 'Verbal agreement established to launch joint student research publications and cross-campus research methodology training across the region.'
      },
      {
        id: 'triviadox-cairo',
        isHome: false,
        status: 'active',
        statusLabel: 'Active Collaboration',
        org: 'Triviadox — Medical University of Cairo',
        region: 'Cairo, Egypt · Technical & Personalization Partner',
        desc: 'Active technical and personalization collaboration deployed on MedicineBank.org, advancing adaptive medical self-assessment and student learning workflows.'
      },
      {
        id: 'leicester-uk',
        isHome: false,
        status: 'live',
        statusLabel: 'Completed Joint Event',
        org: 'Leicester University Medical Association',
        region: 'United Kingdom · International Symposium Partner',
        desc: 'Joint multi-country research Q&A symposium following our 4-part peer-to-peer training series, drawing 450+ student attendees across international cohorts.'
      }
    ]
  };
})();
