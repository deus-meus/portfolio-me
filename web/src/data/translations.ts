export type Language = 'en' | 'id';

export interface Translations {
  // Navigation & Status Banner
  status: string;
  statusText: string;
  locationText: string;
  noticePeriodText: string;
  emailDirectly: string;
  backendPos: string;
  navOverview: string;
  navTechStack: string;
  navCaseStudies: string;
  navExperience: string;
  navEducation: string;
  navApiPlayground: string;
  downloadCv: string;
  resumeUrl: string;
  contactBtn: string;
  directContact: string;

  // Hero Section
  roleBadge: string;
  heroHeadline: string;
  heroBio: string;
  yearsExp: string;
  yearsExpSub: string;
  coreFocusLabel: string;
  coreFocusVal: string;
  databasesLabel: string;
  databasesVal: string;
  databasesSub: string;
  asyncFlowLabel: string;
  asyncFlowVal: string;
  asyncFlowSub: string;

  // Recruiter Quick Card
  recruiterCardTitle: string;
  recruiterSnapshot: string;
  openToWork: string;
  targetRoleLabel: string;
  targetRoleVal: string;
  primaryStackLabel: string;
  productionGrade: string;
  noticePeriodLabel: string;
  noticePeriodVal: string;
  noticePeriodSub: string;
  locationLabel: string;
  locationVal: string;
  expLabel: string;

  // Tech Stack Section
  techStackTag: string;
  techStackTitle: string;
  techStackDesc: string;
  catLanguages: string;
  catLanguagesBadge: string;
  catLanguagesDesc: string;
  catFrameworks: string;
  catFrameworksBadge: string;
  catFrameworksDesc: string;
  catDatabases: string;
  catDatabasesBadge: string;
  catDatabasesDesc: string;
  catQueues: string;
  catQueuesBadge: string;
  catQueuesDesc: string;
  catDevops: string;
  catDevopsBadge: string;
  catDevopsDesc: string;
  catObservability: string;
  catObservabilityBadge: string;
  catObservabilityDesc: string;

  // Case Studies Section
  caseStudiesTag: string;
  caseStudiesTitle: string;
  caseStudiesDesc: string;
  colProblems: string;
  colSolution: string;
  colResults: string;
  githubRepo: string;
  archBlueprint: string;
  liveDemoApp: string;
  allProjects: string;
  filterBy: string;

  // Case Studies Data Overrides (Indonesian STAR Content for ALL 5 Case Studies)
  caseStudyOverrides: Record<string, {
    title?: string;
    domain_category?: string;
    badge_label?: string;
    problems_challenges?: string[];
    architecture_solution?: string[];
    metrics?: { label: string; value: string; delta: string }[];
  }>;

  // Experience Section
  expTag: string;
  expTitle: string;
  expDesc: string;
  coreFocusPrefix: string;
  presentLabel: string;
  expOverrides: Record<string, {
    role_title?: string;
    company_tagline?: string;
    employment_type?: string;
    location?: string;
    core_focus?: string;
    achievements?: { number: string; title: string; metric: string; description: string }[];
  }>;

  // Credentials / Education Section
  credTag: string;
  credTitle: string;
  credDesc: string;
  verifiedBadge: string;
  inProgressBadge: string;
  issuedLabel: string;
  periodLabel: string;
  credOverrides: Record<string, {
    title?: string;
    issuer?: string;
    issue_date?: string;
  }>;

  // API Playground Section
  apiTag: string;
  apiTitle: string;
  apiDesc: string;
  telemetryTitle: string;
  serverUptime: string;
  goroutines: string;
  heapAlloc: string;
  gcCycles: string;
  tabWebhook: string;
  tabRateLimiter: string;
  simulatorTitle: string;
  providerLabel: string;
  eventTypeLabel: string;
  payloadLabel: string;
  sigLabel: string;
  sigPlaceholder: string;
  dispatchBtn: string;
  dispatchingBtn: string;
  hmacEvaluator: string;
  sigValid: string;
  sigInvalid: string;
  execLatency: string;
  providedSig: string;
  expectedSig: string;
  rateLimiterTitle: string;
  bucketCapacity: string;
  refillRate: string;
  availableTokens: string;
  sendOneReq: string;
  spamBurstReq: string;
  resetBucket: string;
  rateLimitOk: string;
  rateLimitExceeded: string;

  // Toasts
  emailCopied: string;
  curlCopied: string;

  // Footer
  footerSub: string;
  apiOnline: string;
  topBtn: string;
  rightsReserved: string;
}

export const translations: Record<Language, Translations> = {
  en: {
    // Navigation & Status Banner
    status: "READY FOR INTERVIEWS",
    statusText: "AVAILABLE FOR OPPORTUNITIES",
    locationText: "Denpasar, Bali • Open to On-site, Hybrid & Remote (Relocation OK)",
    noticePeriodText: "Notice Period: 1 Month / Immediate",
    emailDirectly: "Email Directly →",
    backendPos: "Backend Engineer Positions",
    navOverview: "Overview",
    navTechStack: "Tech Stack",
    navCaseStudies: "Case Studies",
    navExperience: "Experience",
    navEducation: "Education",
    navApiPlayground: "API Playground",
    downloadCv: "CV (PDF)",
    resumeUrl: "/resume-en.pdf",
    contactBtn: "Contact",
    directContact: "Direct Contact",

    // Hero Section
    roleBadge: "BACKEND ENGINEER",
    heroHeadline: "Engineering Multi-Tenant Backends & Scalable Real-Time Systems.",
    heroBio: "Backend Engineer primarily working day-to-day with TypeScript, NestJS, and Node.js alongside MongoDB, Redis, and Socket.IO to build multi-tenant systems (Nonton+ V2) and ISP services (Netapps with MikroTik & FreeRADIUS). Also experienced with PostgreSQL, Bun, Laravel, Go (Golang), Docker, MinIO, Grafana, and Loki.",
    yearsExp: "2+ Years",
    yearsExpSub: "Backend Engineering",
    coreFocusLabel: "Core Focus",
    coreFocusVal: "REST & Sockets",
    databasesLabel: "Databases",
    databasesVal: "Mongo, PG, Redis",
    databasesSub: "SQL, NoSQL & Cache",
    asyncFlowLabel: "Real-Time",
    asyncFlowVal: "Socket.IO & APIs",
    asyncFlowSub: "Telemetry & Webhooks",

    // Recruiter Quick Card
    recruiterCardTitle: "RECRUITER QUICK CARD",
    recruiterSnapshot: "Verified Candidate Snapshot",
    openToWork: "Open to Work",
    targetRoleLabel: "TARGET ROLE",
    targetRoleVal: "Backend Engineer",
    primaryStackLabel: "PRIMARY PRODUCTION STACK",
    productionGrade: "Production Grade",
    noticePeriodLabel: "NOTICE PERIOD",
    noticePeriodVal: "1 Month / Immediate",
    noticePeriodSub: "Negotiable",
    locationLabel: "LOCATION & BASE",
    locationVal: "Denpasar, Bali • Open to On-site, Hybrid & Remote (Relocation OK)",
    expLabel: "EXPERIENCE",

    // Tech Stack Section
    techStackTag: "[01] TECH STACK & TECHNICAL EXPERTISE",
    techStackTitle: "Backend Architecture Specialization",
    techStackDesc: "Languages, frameworks, data stores, and real-time architectures used in production systems and personal engineering projects.",
    catLanguages: "Languages",
    catLanguagesBadge: "CORE SYNTAX",
    catLanguagesDesc: "Strongly typed, concurrent, and web backend languages.",
    catFrameworks: "Frameworks & Backend",
    catFrameworksBadge: "API & SERVICES",
    catFrameworksDesc: "RESTful API frameworks, runtime engines, and MVC foundations.",
    catDatabases: "Databases & Caching",
    catDatabasesBadge: "SQL, NOSQL & CACHE",
    catDatabasesDesc: "ACID relational transactions, document stores, ORM, and Redis caching.",
    catQueues: "Real-Time & Architecture",
    catQueuesBadge: "CONCURRENCY & EVENTS",
    catQueuesDesc: "Multi-tenant isolation, persistent Socket.IO telemetry, and cryptographic webhooks.",
    catDevops: "DevOps & Infrastructure",
    catDevopsBadge: "DEPLOY & STORAGE",
    catDevopsDesc: "Containerized workflows, object storage, ISP network automation, and Linux.",
    catObservability: "Observability & Testing",
    catObservabilityBadge: "LOGS & QUALITY",
    catObservabilityDesc: "Centralized telemetry, log aggregation, and Go automated testing.",

    // Case Studies Section
    caseStudiesTag: "[02] PRODUCTION CASE STUDIES (STAR FORMAT)",
    caseStudiesTitle: "Production System Case Studies",
    caseStudiesDesc: "Real-world backend projects demonstrating multi-tenant isolation, database optimization, real-time Socket.IO telemetry, and Go API architecture.",
    allProjects: "All Projects",
    filterBy: "Filter Stack:",
    colProblems: "01. Problems & Challenges",
    colSolution: "02. Architecture Solution",
    colResults: "03. Tested Impact & Results",
    githubRepo: "GitHub Repository",
    archBlueprint: "Architecture Blueprint",
    liveDemoApp: "Live Web App",

    caseStudyOverrides: {},

    // Experience Section
    expTag: "[03] WORK HISTORY",
    expTitle: "Professional Experience",
    expDesc: "Track record of multi-tenant backend architecture, real-time Socket.IO telemetry, database optimization, and ISP service integration.",
    coreFocusPrefix: "Core Focus: ",
    presentLabel: "Present",

    expOverrides: {},

    // Credentials Section
    credTag: "[04] CREDENTIALS & QUALIFICATIONS",
    credTitle: "Certifications & Education",
    credDesc: "Formal academic background in information systems, informatics management, and software engineering.",
    verifiedBadge: "Verified",
    inProgressBadge: "In Progress",
    issuedLabel: "Issued: ",
    periodLabel: "Period: ",
    credOverrides: {},

    // API Playground Section
    apiTag: "[05] INTERACTIVE BACKEND & WEBHOOK PLAYGROUND",
    apiTitle: "Live System Telemetry & Webhook Simulator",
    apiDesc: "Test real Go backend runtime queries and simulate cryptographically signed webhooks live in the browser.",
    telemetryTitle: "RUNTIME ENGINE TELEMETRY",
    serverUptime: "Server Uptime",
    goroutines: "Goroutines",
    heapAlloc: "Heap Alloc",
    gcCycles: "GC Cycles",
    tabWebhook: "Webhook HMAC",
    tabRateLimiter: "Rate Limiter Simulator",
    simulatorTitle: "HMAC-SHA256 WEBHOOK INGESTION SIMULATOR",
    providerLabel: "Webhook Provider",
    eventTypeLabel: "Event Type",
    payloadLabel: "JSON Event Payload",
    sigLabel: "Custom Signature (Optional — leave blank to auto-calculate valid HMAC)",
    sigPlaceholder: "e.g. test invalid signature to simulate tamper detection",
    dispatchBtn: "Verify & Dispatch Signature",
    dispatchingBtn: "Dispatching...",
    hmacEvaluator: "Zero-Allocation HMAC Evaluator",
    sigValid: "SIGNATURE VALIDATED (200 OK)",
    sigInvalid: "SIGNATURE MISMATCH / TAMPERED (400)",
    execLatency: "Execution Latency: ",
    providedSig: "Provided: ",
    expectedSig: "Expected: ",
    rateLimiterTitle: "TOKEN BUCKET RATE LIMITER SIMULATOR",
    bucketCapacity: "Bucket Capacity",
    refillRate: "Refill Rate",
    availableTokens: "Available Tokens",
    sendOneReq: "Send 1 Request",
    spamBurstReq: "Spam 10 Requests (Burst)",
    resetBucket: "Reset Bucket",
    rateLimitOk: "200 OK — Request Processed",
    rateLimitExceeded: "429 TOO MANY REQUESTS — Token Bucket Depleted",
    emailCopied: "Email address copied to clipboard!",
    curlCopied: "cURL command copied to clipboard!",

    // Footer
    footerSub: "Engineered with Go Clean Architecture, SQLite WAL, and Swiss Precision React UI.",
    apiOnline: "API Online: 99.95% SLA",
    topBtn: "Top",
    rightsReserved: "All rights reserved. Built with Go & React.",
  },
  id: {
    // Navigation & Status Banner
    status: "SIAP BEKERJA (AVAILABLE)",
    statusText: "TERBUKA UNTUK PELUANG KERJA",
    locationText: "Denpasar, Bali • Siap WFO (On-site), Hybrid & Remote (Siap Relokasi)",
    noticePeriodText: "Masa Notice: 1 Bulan / Langsung Siap",
    emailDirectly: "Kirim Email Langsung →",
    backendPos: "Posisi Backend Engineer",
    navOverview: "Ringkasan",
    navTechStack: "Keahlian",
    navCaseStudies: "Studi Kasus",
    navExperience: "Pengalaman",
    navEducation: "Pendidikan",
    navApiPlayground: "Simulasi API",
    downloadCv: "CV (PDF)",
    resumeUrl: "/cv-id.pdf",
    contactBtn: "Kontak",
    directContact: "Kontak Langsung",

    // Hero Section
    roleBadge: "BACKEND ENGINEER",
    heroHeadline: "Merancang Backend Multi-Tenant & Sistem Real-Time Berskala Produksi.",
    heroBio: "Backend Engineer yang dalam keseharian kerja berfokus pada TypeScript, NestJS, dan Node.js bersama MongoDB, Redis, dan Socket.IO untuk membangun sistem multi-tenant (Nonton+ V2) dan layanan ISP (Netapps dengan MikroTik & FreeRADIUS). Juga berpengalaman menggunakan PostgreSQL, Bun, Laravel, Go (Golang), Docker, MinIO, Grafana, dan Loki.",
    yearsExp: "2+ Tahun",
    yearsExpSub: "Backend Engineering",
    coreFocusLabel: "Fokus Utama",
    coreFocusVal: "REST & Sockets",
    databasesLabel: "Basis Data",
    databasesVal: "Mongo, PG, Redis",
    databasesSub: "SQL, NoSQL & Cache",
    asyncFlowLabel: "Real-Time",
    asyncFlowVal: "Socket.IO & APIs",
    asyncFlowSub: "Telemetri & Webhook",

    // Recruiter Quick Card
    recruiterCardTitle: "RINGKASAN REKRUTER",
    recruiterSnapshot: "Profil Ringkas Kandidat Terverifikasi",
    openToWork: "Siap Bekerja",
    targetRoleLabel: "POSISI TARGET",
    targetRoleVal: "Backend Engineer",
    primaryStackLabel: "TECH STACK UTAMA PRODUKSI",
    productionGrade: "Standar Produksi",
    noticePeriodLabel: "MASA NOTICE",
    noticePeriodVal: "1 Bulan / Langsung Siap",
    noticePeriodSub: "Dapat Dinegosiasikan",
    locationLabel: "LOKASI & DOMISILI",
    locationVal: "Denpasar, Bali • Siap WFO (On-site), Hybrid & Remote (Siap Relokasi)",
    expLabel: "PENGALAMAN",

    // Tech Stack Section
    techStackTag: "[01] TECH STACK & KEAHLIAN TEKNIS",
    techStackTitle: "Spesialisasi Arsitektur Backend",
    techStackDesc: "Bahasa pemrograman, framework, basis data, dan arsitektur real-time yang digunakan di sistem produksi maupun proyek pribadi.",
    catLanguages: "Bahasa Pemrograman",
    catLanguagesBadge: "SINTAKS UTAMA",
    catLanguagesDesc: "Bahasa backend berkonkurensi tinggi dan pengembangan web.",
    catFrameworks: "Framework & Backend",
    catFrameworksBadge: "API & LAYANAN",
    catFrameworksDesc: "Framework RESTful API, runtime modern, dan fondasi MVC.",
    catDatabases: "Basis Data & Caching",
    catDatabasesBadge: "SQL, NOSQL & CACHE",
    catDatabasesDesc: "Transaksi relasional ACID, dokumen NoSQL, ORM, dan Redis caching.",
    catQueues: "Real-Time & Arsitektur",
    catQueuesBadge: "KONKURENSI & EVENT",
    catQueuesDesc: "Isolasi multi-tenant, telemetri Socket.IO persisten, dan webhook kriptografi.",
    catDevops: "DevOps & Infrastruktur",
    catDevopsBadge: "DEPLOY & STORAGE",
    catDevopsDesc: "Kontainerisasi, object storage, otomatisasi jaringan ISP, dan Linux.",
    catObservability: "Observabilitas & Pengujian",
    catObservabilityBadge: "LOG & KUALITAS",
    catObservabilityDesc: "Telemetri terpusat, pemantauan log, dan pengujian otomatis Go.",

    // Case Studies Section
    caseStudiesTag: "[02] STUDI KASUS PRODUKSI (FORMAT STAR)",
    caseStudiesTitle: "Studi Kasus Sistem Produksi",
    caseStudiesDesc: "Proyek nyata backend yang menerapkan isolasi multi-tenant, optimasi kueri basis data, telemetri Socket.IO real-time, dan arsitektur API Go.",
    allProjects: "Semua Proyek",
    filterBy: "Filter Stack:",
    colProblems: "01. Masalah & Tantangan",
    colSolution: "02. Solusi Arsitektur",
    colResults: "03. Hasil & Dampak Teruji",
    githubRepo: "Repositori GitHub",
    archBlueprint: "Dokumentasi Arsitektur",
    liveDemoApp: "Lihat Web App (Live)",

    caseStudyOverrides: {
      "nontonplus-v2-backend": {
        title: "Platform IPTV Perhotelan Multi-Tenant & Telemetri Real-Time (Nonton+ V2)",
        domain_category: "STREAMING PERHOTELAN & TELEMETRI",
        badge_label: "PRODUKSI AKTIF",
        problems_challenges: [
          "Melayani banyak properti hotel dengan isolasi basis data antar-tenant yang aman untuk katalog, interaksi tamu, dan log pemutaran.",
          "Menjaga latensi pembacaan basis data tetap rendah dan kestabilan koneksi persisten Socket.IO untuk kebutuhan telemetri pada 1.000+ unit TV/display kamar hotel."
        ],
        architecture_solution: [
          "Merancang dan membangun arsitektur backend multi-tenant dari awal menggunakan NestJS dan MongoDB dengan isolasi basis data yang aman antar-properti hotel.",
          "Menerapkan Redis caching dan connection pooling, komunikasi dua arah Socket.IO, object storage MinIO, serta observabilitas Grafana dan Loki."
        ],
        metrics: [
          { label: "Performa Kueri p99", value: "<20ms Latensi", delta: "Beban baca DB turun ~45%" },
          { label: "Perangkat Real-Time", value: "1.000+ Unit TV", delta: "Koneksi persisten Socket.IO" },
          { label: "Core Multi-Tenant", value: "NestJS + MongoDB", delta: "Isolasi aman antar-hotel" },
          { label: "Storage & Log", value: "MinIO, Grafana, Loki", delta: "Aset media & pemantauan log" }
        ]
      },
      "padelhive": {
        title: "Platform Booking Lapangan Padel & Payment Engine Berkonkurensi Tinggi",
        domain_category: "E-COMMERCE & RESERVASI REAL-TIME",
        badge_label: "BUN & ELYSIAJS MONOREPO",
        problems_challenges: [
          "Mencegah race condition dan bentrok jadwal slot ketika banyak pengguna memesan jam lapangan yang sama secara bersamaan.",
          "Menangani webhook payment gateway Midtrans secara aman dengan validasi signature HMAC-SHA512, idempotency, dan rekonsiliasi status pembayaran otomatis."
        ],
        architecture_solution: [
          "Membangun sistem reservasi berkonkurensi tinggi dengan isolasi transaksi ACID di PostgreSQL dan Prisma untuk mencegah bentrok jadwal slot.",
          "Mengintegrasikan webhook Midtrans dengan verifikasi kriptografi HMAC-SHA512, penanganan idempotency, dan rekonsiliasi otomatis pada runtime Bun + ElysiaJS."
        ],
        metrics: [
          { label: "Runtime & API", value: "Bun + ElysiaJS", delta: "Backend cepat & type-safe" },
          { label: "Keamanan Slot", value: "Isolasi ACID", delta: "Bebas bentrok / race condition" },
          { label: "Payment Security", value: "HMAC-SHA512", delta: "Validasi webhook Midtrans" },
          { label: "Rekonsiliasi", value: "Idempotent Sync", delta: "Pelacakan status otomatis" }
        ]
      },
      "portfolio-engine": {
        title: "Portfolio Engine & Go API Playground (HMAC-SHA256 & Rate Limiter)",
        domain_category: "GO BACKEND & SIMULATOR KEAMANAN",
        badge_label: "GO SINGLE-BINARY SERVER",
        problems_challenges: [
          "Membangun server single-binary dan portofolio berbasis Go (Golang) dengan clean architecture untuk menjaga latensi respons API pada tingkat sub-milidetik.",
          "Menyediakan verifikasi webhook HMAC-SHA256 berkonsep zero-allocation sekaligus simulator pembatas laju kueri (rate-limiting) yang interaktif."
        ],
        architecture_solution: [
          "Mengembangkan server single-binary berbasis Go, router Chi, mode WAL SQLite, dan frontend React yang terintegrasi dalam satu biner.",
          "Mengimplementasikan verifikasi webhook HMAC-SHA256 berkonsep zero-allocation serta simulator rate-limiting menggunakan algoritma Token Bucket."
        ],
        metrics: [
          { label: "Core Server", value: "Go + Chi Router", delta: "Single-binary Clean Architecture" },
          { label: "Latensi API", value: "Sub-Milidetik", delta: "Konkurensi Go & SQLite WAL" },
          { label: "Verifikasi Webhook", value: "HMAC-SHA256", delta: "Zero-allocation evaluator" },
          { label: "Rate Limiter", value: "Token Bucket", delta: "Simulator pembatas laju kueri" }
        ]
      },
      "navidwirome": {
        title: "Server Streaming Musik & Engine Media Audio Self-Hosted dengan Go & React 19",
        domain_category: "STREAMING MEDIA & ENGINE AUDIO",
        badge_label: "GO BACKEND & REACT 19",
        problems_challenges: [
          "Server musik self-hosted bawaan belum memiliki fitur upload audio langsung via browser, editor metadata pada disk, dan kontrol izin pengguna yang granular.",
          "Streaming audio pada bandwidth jaringan seluler yang fluktuatif sering mengalami socket stall dan latensi buffering awal yang lambat."
        ],
        architecture_solution: [
          "Mengembangkan ekstensi backend Go dengan endpoint upload audio web native, mutator metadata tag ID3/FLAC langsung di disk, dan kontrol izin akses berbasis kapabilitas (can_upload, can_edit_tags).",
          "Mengintegrasikan fingerprinting audio Chromaprint (fpcalc) dengan API AcoustID dan MusicBrainz untuk identifikasi metadata otomatis.",
          "Mengoptimalkan streaming audio dengan format raw/opus 192kbps, preload metadata, dan mekanisme flush koneksi untuk mencegah socket stall.",
          "Membangun antarmuka web modern (ui-new) menggunakan React 19, Tailwind CSS, dan Zustand dengan fitur mini-player melayang dan sidebar ganda."
        ],
        metrics: [
          { label: "Core Engine", value: "Go 1.22+", delta: "Subsonic API & SQLite FTS5" },
          { label: "Streaming", value: "Opus & Raw Stream", delta: "Playback Instan Tanpa Lag" },
          { label: "Tooling Audio", value: "Chromaprint & Mutator", delta: "AcoustID & Edit ID3/FLAC" },
          { label: "Kontainerisasi", value: "Docker & GHCR", delta: "Paket Kontainer Multi-Arch" }
        ]
      }
    },

    // Experience Section
    expTag: "[03] RIWAYAT PEKERJAAN",
    expTitle: "Pengalaman Profesional",
    expDesc: "Rekam jejak pengembangan backend produksi, integrasi real-time, optimasi basis data, dan layanan manajemen operasional.",
    coreFocusPrefix: "Fokus Utama: ",
    presentLabel: "Sekarang",

    expOverrides: {
      "saia-fulltime": {
        role_title: "Backend Engineer",
        company_tagline: "Nonton+ V2 & Netapps — IPTV Perhotelan & Manajemen ISP",
        employment_type: "Full-time • On-site",
        location: "Denpasar, Bali",
        core_focus: "Merancang dan membangun arsitektur backend multi-tenant Nonton+ V2 (NestJS, MongoDB), mengoptimasi kueri dengan Redis caching (<20ms p99, ~45% beban baca turun), mengelola telemetri Socket.IO pada 1.000+ unit TV kamar hotel, serta membangun layanan backend Netapps dengan integrasi MikroTik dan FreeRADIUS.",
        achievements: [
          {
            number: "01.",
            title: "Backend Multi-Tenant Nonton+ V2",
            metric: "NestJS & MongoDB",
            description: "Merancang dan membangun arsitektur backend multi-tenant platform IPTV perhotelan dari awal menggunakan NestJS dan MongoDB, dengan isolasi basis data yang aman antar-properti hotel."
          },
          {
            number: "02.",
            title: "Optimasi Kueri & Redis Cache",
            metric: "<20ms p99 • ~45%",
            description: "Mengoptimasi performa kueri basis data dengan menerapkan Redis caching dan connection pooling, memangkas p99 response time hingga <20ms dan menurunkan beban baca database sebesar ~45%."
          },
          {
            number: "03.",
            title: "Telemetri Real-Time Dua Arah",
            metric: "1.000+ Unit TV",
            description: "Mengembangkan sistem komunikasi data real-time dua arah berbasis Socket.IO, menjaga kestabilan koneksi persisten untuk kebutuhan telemetri pada 1.000+ unit TV/display kamar hotel."
          },
          {
            number: "04.",
            title: "Layanan Backend Netapps (ISP)",
            metric: "MikroTik & RADIUS",
            description: "Membangun layanan backend pada produk Netapps (sistem manajemen operasional ISP), mengintegrasikan API MikroTik dan FreeRADIUS untuk otomatisasi akun pelanggan serta worker tagihan berkala dengan 429 retry backoff."
          }
        ]
      },
      "saia-intern": {
        role_title: "Backend Developer Intern",
        company_tagline: "Nonton+ Hospital — Survei Pasien & Nurse-Call Real-Time",
        employment_type: "Magang",
        location: "Denpasar, Bali",
        core_focus: "Mengembangkan REST API untuk modul survei pasien rawat inap dan sistem panggilan perawat darurat (nurse-call) secara real-time pada aplikasi Nonton+ Hospital menggunakan Node.js dan Socket.IO.",
        achievements: [
          {
            number: "01.",
            title: "API Survei & Nurse-Call Rumah Sakit",
            metric: "Node.js & Socket.IO",
            description: "Mengembangkan REST API untuk modul survei pasien rawat inap dan sistem panggilan perawat darurat (nurse-call) secara real-time pada aplikasi Nonton+ Hospital."
          },
          {
            number: "02.",
            title: "Keandalan Socket & Payload Telemetri",
            metric: "Uji Lintas Fungsi",
            description: "Berkolaborasi dengan tim lintas fungsi untuk menguji keandalan transmisi socket dan parsing payload telemetri pada perangkat ruangan rumah sakit."
          }
        ]
      },
      "natusi": {
        role_title: "Software Engineer Intern",
        company_tagline: "RSUD Dr. Wahidin Sudiro Husodo — Sistem IGD Berbasis Web",
        employment_type: "Magang",
        location: "Mojokerto, Jawa Timur",
        core_focus: "Mengembangkan modul pencatatan digital pemberian obat dan cairan pada sistem IGD berbasis web RSUD Dr. Wahidin Sudiro Husodo menggunakan Laravel dan MySQL, memangkas waktu dokumentasi manual hingga ~30%.",
        achievements: [
          {
            number: "01.",
            title: "Modul Obat & Cairan IGD",
            metric: "Laravel & MySQL",
            description: "Mengembangkan modul pencatatan digital pemberian obat dan cairan pada sistem IGD berbasis web RSUD Dr. Wahidin Sudiro Husodo menggunakan Laravel dan MySQL."
          },
          {
            number: "02.",
            title: "Efisiensi Alur Entri Klinis",
            metric: "Hemat ~30% Waktu",
            description: "Menyederhanakan alur entri data klinis bagi tenaga medis, memangkas waktu dokumentasi manual hingga ~30% dan mencegah kesalahan pencatatan data pasien."
          }
        ]
      },
      "anekapay": {
        role_title: "Backend Developer Intern",
        company_tagline: "Ekstraksi Katalog E-Commerce & Pipeline Pembayaran",
        employment_type: "Magang",
        location: "Kediri, Jawa Timur",
        core_focus: "Membangun web scraper konkuren menggunakan Go (Golang) untuk mengekstraksi data katalog produk, harga, dan informasi merchant dari platform e-commerce serta memproses pipeline JSON untuk integrasi sistem pembayaran.",
        achievements: [
          {
            number: "01.",
            title: "Web Scraper Konkuren Go",
            metric: "Go (Golang)",
            description: "Membangun web scraper konkuren menggunakan Go (Golang) untuk mengekstraksi data katalog produk, harga, dan informasi merchant dari platform e-commerce."
          },
          {
            number: "02.",
            title: "Pipeline Data JSON Transaksi",
            metric: "JSON Pipeline",
            description: "Menyusun dan memproses pipeline data mentah JSON hasil ekstraksi untuk integrasi alur sistem pembayaran dan transaksi."
          }
        ]
      }
    },

    // Credentials Section
    credTag: "[04] PENDIDIKAN & SERTIFIKASI",
    credTitle: "Pendidikan & Sertifikasi",
    credDesc: "Latar belakang pendidikan formal di bidang sistem informasi, manajemen informatika, dan rekayasa perangkat lunak.",
    verifiedBadge: "Terverifikasi",
    inProgressBadge: "Sedang Berjalan",
    issuedLabel: "Diterbitkan: ",
    periodLabel: "Periode: ",
    credOverrides: {
      "UT-S1-SI-2026": {
        title: "S1 Sistem Informasi",
        issuer: "Universitas Terbuka • Indonesia (Kuliah Online)",
        issue_date: "Sep 2026 – Sekarang",
      },
    },

    // API Playground Section
    apiTag: "[05] PLAYGROUND BACKEND & WEBHOOK INTERAKTIF",
    apiTitle: "Telemetri Sistem Langsung & Simulator Webhook",
    apiDesc: "Uji query runtime backend Go secara langsung dan simulasikan webhook bertanda tangan kriptografi live di browser.",
    telemetryTitle: "TELEMETRI MESIN RUNTIME",
    serverUptime: "Uptime Server",
    goroutines: "Goroutines",
    heapAlloc: "Memori Heap",
    gcCycles: "Siklus GC",
    tabWebhook: "Webhook HMAC",
    tabRateLimiter: "Simulasi Rate Limiter",
    simulatorTitle: "SIMULATOR PENERIMAAN WEBHOOK HMAC-SHA256",
    providerLabel: "Penyedia Webhook",
    eventTypeLabel: "Jenis Event",
    payloadLabel: "Payload Event (JSON)",
    sigLabel: "Tanda Tangan Kustom (Opsional — biarkan kosong untuk hitung otomatis HMAC valid)",
    sigPlaceholder: "contoh: tes tanda tangan salah untuk simulasikan manipulasi data",
    dispatchBtn: "Kirim & Verifikasi Tanda Tangan",
    dispatchingBtn: "Mengirim...",
    hmacEvaluator: "Evaluasi HMAC Tanpa Alokasi Memori (Zero-Allocation)",
    sigValid: "TANDA TANGAN TERVERIFIKASI (200 OK)",
    sigInvalid: "TANDA TANGAN TIDAK COCOK / DIMANIPULASI (400)",
    execLatency: "Latensi Eksekusi: ",
    providedSig: "Diberikan: ",
    expectedSig: "Diharapkan: ",
    rateLimiterTitle: "SIMULATOR TOKEN BUCKET RATE LIMITER",
    bucketCapacity: "Kapasitas Bucket",
    refillRate: "Kecepatan Isi Ulang",
    availableTokens: "Token Tersedia",
    sendOneReq: "Kirim 1 Request",
    spamBurstReq: "Spam 10 Request (Burst)",
    resetBucket: "Reset Bucket",
    rateLimitOk: "200 OK — Request Diproses",
    rateLimitExceeded: "429 TOO MANY REQUESTS — Token Bucket Habis",
    emailCopied: "Alamat email berhasil disalin ke clipboard!",
    curlCopied: "Perintah cURL berhasil disalin ke clipboard!",

    // Footer
    footerSub: "Direkayasa dengan Go Clean Architecture, SQLite WAL, dan Swiss Precision React UI.",
    apiOnline: "API Online: 99.95% SLA",
    topBtn: "Atas",
    rightsReserved: "Hak cipta dilindungi undang-undang. Dibuat dengan Go & React.",
  }
};
