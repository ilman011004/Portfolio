// =====================================================================
// SEMUA ISI PORTOFOLIO ADA DI FILE INI. Edit di sini, tampilan ikut berubah.
// Mendukung Bahasa Indonesia ('id') dan Bahasa Inggris ('en').
// =====================================================================

export const profile = {
  name: 'Ilman Nafian',
  initials: 'IN',
  role: {
    id: 'Fullstack Web Developer & UI/UX Designer',
    en: 'Fullstack Web Developer & UI/UX Designer',
  },
  availability: {
    id: 'Terbuka untuk Full-Time, Magang & Remote',
    en: 'Open for Full-Time, Internship & Remote',
  },
  location: {
    id: 'Batulicin, Kalimantan Selatan · Siap Relokasi & Remote',
    en: 'South Kalimantan, Indonesia · Open to Relocate & Remote',
  },
  headline: {
    id: 'Merancang antarmuka presisi, membangun sistem web hingga production.',
    en: 'Designing crisp interfaces, engineering web systems to production.',
  },
  intro: {
    id: 'Fresh graduate S1 Informatika (IPK 3.67/4.00) dengan pengalaman end-to-end membangun aplikasi web dan mobile—mulai dari riset pengguna & desain Figma, pengembangan Laravel, React, Next.js, dan Flutter, hingga User Acceptance Testing (UAT) dan deployment.',
    en: 'Informatics graduate (GPA 3.67/4.00) with hands-on end-to-end experience building web and mobile products—from stakeholder interviews & Figma UI design to Laravel, React, Next.js, and Flutter engineering, User Acceptance Testing (UAT), and live deployment.',
  },
  about: {
    id: [
      'Saya Ilman Nafian, lulusan S1 Informatika Universitas Muhammadiyah Malang yang menjembatani desain antarmuka dan rekayasa perangkat lunak fullstack. Saya terbiasa menerjemahkan kebutuhan bisnis menjadi wireframe Figma yang dev-ready lalu mengembangkannya hingga ke level back-end, database, dan production.',
      'Pengalaman magang di PT. Arutmin Indonesia dan Codelab Indonesia melatih saya bekerja sistematis dengan pemangku kepentingan nyata—mulai dari observasi lapangan, implementasi kode yang bersih, sesi UAT bersama pengguna, hingga menjaga konsistensi identitas visual pada produk digital.',
    ],
    en: [
      'I am Ilman Nafian, an Informatics graduate from Universitas Muhammadiyah Malang bridging UI/UX craft and fullstack engineering. I translate real business requirements into dev-ready Figma prototypes and build them all the way through front-end, back-end APIs, databases, and production deployment.',
      'Internships at PT. Arutmin Indonesia and Codelab Indonesia trained me to deliver reliably for real stakeholders—conducting user interviews, writing maintainable code, leading User Acceptance Testing (UAT), and maintaining visual consistency across shipped digital products.',
    ],
  },
  facts: [
    {
      label: { id: 'Domisili', en: 'Location' },
      value: { id: 'Tanah Bumbu, Kalimantan Selatan', en: 'Tanah Bumbu, South Kalimantan' },
    },
    {
      label: { id: 'Kesiapan', en: 'Availability' },
      value: { id: 'Siap bekerja segera (On-site / Hybrid / Remote)', en: 'Available immediately (On-site / Hybrid / Remote)' },
    },
    {
      label: { id: 'Bahasa', en: 'Languages' },
      value: { id: 'Indonesia (Aktif) · Inggris (C1 Advanced)', en: 'Indonesian (Native) · English (C1 Advanced)' },
    },
    {
      label: { id: 'Fokus Peran', en: 'Target Roles' },
      value: { id: 'Fullstack / Frontend Developer · UI/UX Designer', en: 'Fullstack / Frontend Developer · UI/UX Designer' },
    },
  ],
  email: 'ilmannafian587@gmail.com',
  phone: '0853-4999-4825',
  whatsapp: '6285349994825',
  linkedin: 'https://www.linkedin.com/in/nafianilman',
  linkedinHandle: 'linkedin.com/in/nafianilman',
  instagram: 'https://www.instagram.com/_nfnman',
  instagramHandle: '_nfnman',
  github: 'https://github.com/ilman011004',
  githubHandle: 'github.com/ilman011004',
  photo: '/foto.jpg',
  cv: '/cv-ilman-nafian.pdf',
}

export const highlights = [
  {
    metric: '3.67',
    suffix: '/4.00',
    label: { id: 'IPK S1 Informatika', en: 'B.Sc. Informatics GPA' },
    detail: { id: 'Universitas Muhammadiyah Malang', en: 'Univ. Muhammadiyah Malang' },
  },
  {
    metric: '7+',
    suffix: '',
    label: { id: 'Proyek Web & Mobile', en: 'Shipped Web & Mobile Apps' },
    detail: { id: 'Termasuk live production CSR', en: 'Including live CSR production' },
  },
  {
    metric: 'HKI',
    suffix: ' 2025',
    label: { id: 'Hak Cipta Program', en: 'Registered Software IP' },
    detail: { id: 'UU No. 28 Tahun 2014', en: 'Indonesian Copyright Act' },
  },
  {
    metric: 'C1',
    suffix: '',
    label: { id: 'English Proficiency', en: 'English Proficiency' },
    detail: { id: 'Advanced Command (UMM, 2026)', en: 'Advanced Command (UMM, 2026)' },
  },
]

export const pillars = [
  {
    id: '01',
    icon: 'code',
    title: { id: 'Fullstack End-to-End', en: 'End-to-End Fullstack' },
    desc: {
      id: 'Membangun aplikasi utuh dari skema database (MySQL, PostgreSQL, Firebase), REST API, hingga antarmuka responsif berbasis Laravel, React, Next.js, dan Flutter.',
      en: 'Building complete applications from relational & cloud database schemas (MySQL, PostgreSQL, Firebase) and REST APIs to responsive interfaces with Laravel, React, Next.js, and Flutter.',
    },
  },
  {
    id: '02',
    icon: 'palette',
    title: { id: 'UI/UX & Desain Dev-Ready', en: 'Dev-Ready UI/UX Craft' },
    desc: {
      id: 'Berpengalaman merancang antarmuka di Figma dan sistem visual yang konsisten, sehingga proses transisi dari desain ke kode berjalan cepat dan presisi.',
      en: 'Experienced in crafting Figma UI prototypes and consistent visual systems, enabling fast, pixel-accurate translation from design specs to production code.',
    },
  },
  {
    id: '03',
    icon: 'shield',
    title: { id: 'Teruji UAT & Production', en: 'UAT & Production Tested' },
    desc: {
      id: 'Terbiasa berkomunikasi langsung dengan pemangku kepentingan, menjalankan User Acceptance Testing (UAT), hingga merilis sistem ke server publik.',
      en: 'Proven in real stakeholder discovery, running structured User Acceptance Testing (UAT), and shipping live public-facing platforms.',
    },
  },
]

export const education = {
  school: 'Universitas Muhammadiyah Malang',
  degree: {
    id: 'Sarjana Informatika (S1)',
    en: 'Bachelor of Informatics (B.Sc.)',
  },
  gpa: '3.67 / 4.00',
  period: '2022 – 2026',
  location: 'Malang, Jawa Timur',
  notes: {
    id: 'Aktif di Developer Community (DevCom UMM), peserta kompetisi Developer Battle 2025, serta pelatihan Data Analyst.',
    en: 'Active member of Developer Community (DevCom UMM), Developer Battle 2025 competitor, and Data Analyst bootcamp graduate.',
  },
}

export const intellectualProperty = {
  badge: { id: 'Hak Kekayaan Intelektual (HKI)', en: 'Registered Software Copyright (HKI)' },
  title: 'Document Scanner & Archive Digital',
  kind: { id: 'Hak Cipta Program Komputer', en: 'Computer Program Copyright' },
  date: { id: 'Diumumkan 18 September 2025 · Malang', en: 'Published Sept 18, 2025 · Malang' },
  description: {
    id: 'Anggota tim pencipta produk website Document Scanner & Archive Digital, terdaftar resmi sebagai Hak Cipta Program Komputer berdasarkan Undang-Undang Nomor 28 Tahun 2014 tentang Hak Cipta.',
    en: 'Co-creator of the Document Scanner & Archive Digital web application, officially registered as a Computer Program Copyright under Indonesian Copyright Law No. 28 of 2014.',
  },
}

export const skillCategories = [
  {
    id: 'frontend',
    icon: 'layers',
    title: { id: 'Frontend & Web UI', en: 'Frontend & Web UI' },
    subtitle: { id: 'Antarmuka modern, cepat & responsif', en: 'Modern, fast & responsive interfaces' },
    items: ['React', 'Next.js', 'JavaScript', 'Tailwind CSS', 'Bootstrap', 'Vite'],
  },
  {
    id: 'backend',
    icon: 'server',
    title: { id: 'Backend & Database', en: 'Backend & Database' },
    subtitle: { id: 'Arsitektur server, API & pengelolaan data', en: 'Server architecture, APIs & data modeling' },
    items: ['Laravel', 'PHP', 'Express.js', 'Prisma', 'MySQL', 'PostgreSQL', 'Firebase'],
  },
  {
    id: 'mobile',
    icon: 'smartphone',
    title: { id: 'Pengembangan Mobile', en: 'Mobile Development' },
    subtitle: { id: 'Aplikasi lintas platform Android & iOS', en: 'Cross-platform Android & iOS apps' },
    items: ['Flutter', 'Dart', 'GetX'],
  },
  {
    id: 'design',
    icon: 'palette',
    title: { id: 'UI/UX, Desain & Workflow', en: 'UI/UX, Design & Workflow' },
    subtitle: { id: 'Prototyping, visual branding & kolaborasi', en: 'Prototyping, visual systems & delivery' },
    items: ['Figma', 'Canva', 'Git', 'GitHub'],
  },
]

export const projects = [
  {
    id: 'yayasan-permata-batulicin',
    title: 'Yayasan Permata Batulicin',
    type: 'Web',
    tag: { id: 'Enterprise CSR · Live Production', en: 'Enterprise CSR · Live Production' },
    year: '2025',
    role: { id: 'Fullstack Web Developer & UI Designer (Magang)', en: 'Fullstack Web Developer & UI Designer (Intern)' },
    client: 'PT. Arutmin Indonesia — Tambang Batulicin',
    description: {
      id: 'Website resmi yayasan CSR PT. Arutmin Indonesia untuk publikasi dan transparansi program Pengembangan Pemberdayaan Masyarakat (PPM). Dibangun end-to-end dari wawancara pemangku kepentingan, pengujian UAT, hingga live deployment.',
      en: 'Official CSR foundation website for PT. Arutmin Indonesia to publish and document Community Development (PPM) programs. Delivered end-to-end from stakeholder interviews and UAT to live production.',
    },
    challenge: {
      id: 'Dokumentasi program pemberdayaan masyarakat dan agenda kegiatan yayasan sebelumnya belum terpusat secara digital sehingga informasi sulit diakses publik maupun mitra eksternal.',
      en: 'Community empowerment documentation and foundation schedules lacked a centralized public portal, limiting transparency and accessibility for citizens and external partners.',
    },
    solution: {
      id: 'Merancang portal profil dan CMS berbasis Laravel & MySQL dengan desain responsif di desktop, tablet, dan mobile—lengkap dengan halaman profil lembaga, filter agenda kegiatan, berita, galeri dokumentasi, serta autentikasi admin.',
      en: 'Engineered a responsive Laravel & MySQL web portal and CMS across desktop, tablet, and mobile—featuring foundation profiles, filterable event schedules, news articles, galleries, and admin authentication.',
    },
    features: {
      id: [
        'Halaman profil lembaga, visi-misi, dan statistik dampak wilayah',
        'Katalog agenda kegiatan dengan pencarian serta filter kategori & status',
        'Publikasi berita & galeri dokumentasi program PPM yang mudah dikelola admin',
        'Lulus sesi User Acceptance Testing (UAT) bersama tim CDEA PT. Arutmin Indonesia',
      ],
      en: [
        'Institutional profile, mission, and regional impact highlights',
        'Searchable & filterable event agenda by category and status',
        'Admin-managed news publishing and PPM documentation gallery',
        'Approved through formal User Acceptance Testing (UAT) with PT. Arutmin CDEA team',
      ],
    },
    impact: {
      id: 'Berhasil dideploy ke produksi (permatabtl.org) dan meningkatkan aksesibilitas dokumentasi serta transparansi program CSR PT. Arutmin Indonesia.',
      en: 'Successfully deployed to live production (permatabtl.org), improving accessibility and public transparency for PT. Arutmin Indonesia CSR programs.',
    },
    stack: ['Laravel', 'PHP', 'MySQL', 'Bootstrap', 'JavaScript'],
    repo: 'https://github.com/ilman011004/yayasan-permata-batulicin',
    demo: 'https://permatabtl.org/',
    image: '/projects/yayasan-permata-batulicin.png',
    featured: true,
  },
  {
    id: 'sekolah-ar-rasyid',
    title: 'Sekolah Ar-Rasyid',
    type: 'Web',
    tag: { id: 'Multi-Jenjang & PPDB Online', en: 'Multi-Tier School & Admission Portal' },
    year: '2026',
    role: { id: 'Fullstack Web Developer', en: 'Fullstack Web Developer' },
    client: 'Yayasan Pendidikan Ar-Rasyid',
    description: {
      id: 'Platform yayasan pendidikan multi-jenjang (PAUD hingga SMA) dengan sub-halaman mandiri per sekolah, sistem Penerimaan Peserta Didik Baru (PPDB/SPMB) online, serta panel admin terpusat.',
      en: 'Multi-level educational foundation platform (Preschool to High School) featuring dedicated school portals, online student admissions (PPDB/SPMB), and centralized admin management.',
    },
    challenge: {
      id: 'Yayasan membutuhkan satu sistem terpadu untuk menaungi beberapa jenjang sekolah yang masing-masing punya informasi program, tenaga pengajar, berita, dan alur pendaftaran berbeda.',
      en: 'The foundation needed one unified platform serving multiple school levels, each requiring independent academic profiles, faculty listings, news feeds, and admissions workflows.',
    },
    solution: {
      id: 'Membangun arsitektur web multi-jenjang menggunakan Laravel, Tailwind CSS, Vite, dan PostgreSQL dengan portal akun orang tua/wali untuk pendaftaran siswa baru secara daring.',
      en: 'Built a structured multi-tier web architecture with Laravel, Tailwind CSS, Vite, and PostgreSQL, complete with a parent/guardian portal for streamlined online registration.',
    },
    features: {
      id: [
        'Portal mandiri untuk jenjang PAUD, SD, SMP, hingga SMA dalam satu ekosistem',
        'Alur pendaftaran siswa baru (PPDB/SPMB) online dengan akun orang tua/wali',
        'Manajemen profil, program akademik, tenaga pengajar, galeri, dan berita',
        'Dashboard admin terpadu untuk verifikasi pendaftar dan pembaruan konten',
      ],
      en: [
        'Dedicated portals for Preschool, Elementary, Junior High, and Senior High levels',
        'Online student admission flow (PPDB/SPMB) with parent/guardian authentication',
        'Dynamic management for school profiles, faculty, galleries, and announcements',
        'Centralized admin dashboard for registration review and content updates',
      ],
    },
    impact: {
      id: 'Menyederhanakan operasional informasi sekolah lintas jenjang dan mendigitalisasi proses pendaftaran siswa baru secara terstruktur.',
      en: 'Unified cross-level school communications and digitized the new student registration workflow into a single scalable codebase.',
    },
    stack: ['Laravel', 'PHP', 'Tailwind CSS', 'Vite', 'PostgreSQL'],
    repo: 'https://github.com/ilman011004/Sch_AR-RASYID_Web',
    demo: '',
    image: '/projects/sekolah-ar-rasyid.png',
  },
  {
    id: 'wisata-tanah-bumbu',
    title: 'Wisata Tanah Bumbu',
    type: 'Web',
    tag: { id: 'Portal Pariwisata & CMS', en: 'Regional Tourism Portal & CMS' },
    year: '2025',
    role: { id: 'Fullstack Web Developer & UI Designer', en: 'Fullstack Web Developer & UI Designer' },
    client: 'Eksplorasi Pariwisata Daerah',
    description: {
      id: 'Portal panduan wisata Kabupaten Tanah Bumbu yang merangkum destinasi wisata, kuliner khas, akomodasi hotel, ulasan pengunjung, dan agenda event daerah dengan manajemen konten lewat panel admin.',
      en: 'Regional tourism guide for Tanah Bumbu Regency showcasing destinations, local culinary spots, hotels, visitor reviews, and cultural events managed through an admin CMS.',
    },
    challenge: {
      id: 'Informasi destinasi pesisir, kuliner lokal, dan kalender event daerah sering tersebar di berbagai media sosial sehingga wisatawan sulit merencanakan kunjungan.',
      en: 'Information about coastal attractions, local cuisine, and regional events was scattered across social channels, making trip planning difficult for visitors.',
    },
    solution: {
      id: 'Merancang portal pariwisata responsif dengan pencarian berbasis wilayah dan kategori, integrasi rating/ulasan pengunjung, serta panel admin untuk kurasi konten.',
      en: 'Designed a responsive tourism portal featuring district and category filters, visitor ratings and reviews, and an admin panel for effortless content curation.',
    },
    features: {
      id: [
        'Direktori destinasi wisata dengan filter jenis wisata & wilayah kecamatan',
        'Katalog kuliner khas daerah, rekomendasi hotel, dan kalender event',
        'Sistem rating, ulasan pengunjung, dan kotak saran terintegrasi',
        'Panel admin lengkap untuk CRUD destinasi, kuliner, akomodasi, dan agenda',
      ],
      en: [
        'Destination directory with attraction-type and district filtering',
        'Curated local culinary guide, hotel recommendations, and event calendar',
        'Integrated visitor ratings, reviews, and feedback submission',
        'Full admin CMS for managing places, culinary listings, hotels, and events',
      ],
    },
    impact: {
      id: 'Menghadirkan satu pintu informasi pariwisata Tanah Bumbu yang ramah perangkat mobile maupun desktop.',
      en: 'Created a unified, mobile-friendly digital gateway for discovering Tanah Bumbu tourism and culture.',
    },
    stack: ['Laravel', 'PHP', 'Tailwind CSS', 'Vite', 'MySQL'],
    repo: 'https://github.com/ilman011004/Wisata.Tanbu-web',
    demo: '',
    image: '/projects/wisata-tanah-bumbu.png',
  },
  {
    id: 'anime-web',
    title: 'AnimeVerse (Anime Web)',
    type: 'Web',
    tag: { id: 'Fullstack React + Express API', en: 'Fullstack React + Express API' },
    year: '2025',
    role: { id: 'Fullstack JavaScript Developer', en: 'Fullstack JavaScript Developer' },
    client: 'Proyek Fullstack Mandiri',
    description: {
      id: 'Aplikasi web katalog dan pemutar episode anime dengan antarmuka dark-mode modern. Terintegrasi dengan API AniList untuk metadata, YouTube player untuk episode, dan dashboard admin terproteksi.',
      en: 'Modern dark-mode anime catalog and episode streaming web app integrating the AniList API for metadata, embedded YouTube episode playback, and a protected admin dashboard.',
    },
    challenge: {
      id: 'Menyajikan katalog media yang kaya data, pencarian instan, dan manajemen episode yang efisien tanpa harus menginput seluruh metadata anime secara manual.',
      en: 'Delivering a rich media catalog with fast search and efficient episode management without manually authoring every title’s metadata.',
    },
    solution: {
      id: 'Membangun front-end React + Tailwind CSS yang terhubung ke REST API Express.js & PostgreSQL, menggabungkan pengambilan metadata eksternal dari AniList dengan manajemen lokal di dashboard admin.',
      en: 'Built a React + Tailwind CSS front-end backed by an Express.js & PostgreSQL REST API, blending AniList metadata ingestion with authenticated admin CRUD controls.',
    },
    features: {
      id: [
        'Pencarian katalog real-time, halaman sinopsis detail, dan pemutar episode',
        'Integrasi eksternal dengan AniList API dan media YouTube',
        'Dashboard admin berautentikasi untuk kelola judul anime dan daftar episode',
        'Desain dark UI modern yang responsif di desktop, laptop, dan tablet',
      ],
      en: [
        'Real-time catalog search, synopsis detail pages, and episode player',
        'External metadata sync with AniList API and YouTube video playback',
        'Authenticated admin panel to manage anime catalogs and episodes',
        'Sleek responsive dark UI tailored for desktop and tablet viewing',
      ],
    },
    impact: {
      id: 'Membuktikan kemampuan membangun arsitektur fullstack JavaScript modern (React + Express.js + PostgreSQL) dengan integrasi pihak ketiga.',
      en: 'Demonstrates end-to-end modern JavaScript fullstack engineering (React + Express.js + PostgreSQL) with external API integration.',
    },
    stack: ['React', 'Tailwind CSS', 'Express.js', 'PostgreSQL'],
    repo: 'https://github.com/ilman011004/Anime-web',
    demo: '',
    image: '/projects/anime-web.png',
  },
  {
    id: 'laundry-app',
    title: 'Laundry App',
    type: 'Aplikasi',
    tag: { id: 'Multi-Cabang · Flutter + Prisma', en: 'Multi-Branch POS · Flutter + Prisma' },
    year: '2025',
    role: { id: 'Fullstack Mobile Developer', en: 'Fullstack Mobile Developer' },
    client: 'Sistem Operasional UMKM Laundry',
    description: {
      id: 'Aplikasi manajemen operasional laundry multi-cabang dengan pemisahan hak akses Pemilik dan Kasir. Mencakup pencatatan pesanan, pembuatan nota, pelacakan pengiriman, kas, pengeluaran, dan laporan keuangan.',
      en: 'Multi-branch laundry operations mobile app with Owner and Cashier role separation—covering order intake, receipts, delivery tracking, cashflow, expenses, and financial reporting.',
    },
    challenge: {
      id: 'Pemilik usaha laundry dengan banyak cabang sering kesulitan memantau transaksi harian tiap kasir, arus kas, dan pengeluaran secara serentak.',
      en: 'Multi-outlet laundry owners struggle to monitor cashier orders, delivery statuses, and branch cashflow accurately in real time.',
    },
    solution: {
      id: 'Mengembangkan aplikasi mobile Flutter yang terhubung ke REST API Express.js, Prisma ORM, dan PostgreSQL dengan arsitektur role-based untuk pemilik dan banyak kasir per cabang.',
      en: 'Engineered a Flutter mobile app powered by Express.js, Prisma ORM, and PostgreSQL with role-based workflows for owners and multiple branch cashiers.',
    },
    features: {
      id: [
        'Dukungan multi-cabang: satu pemilik dapat mengelola banyak akun kasir',
        'Alur kasir cepat untuk pencatatan pesanan dan penyusunan nota transaksi',
        'Pemantauan pelanggan, status pengiriman, arus kas, dan pengeluaran',
        'Rekap laporan keuangan terstruktur berbasis PostgreSQL & Prisma ORM',
      ],
      en: [
        'Multi-branch hierarchy: one business owner overseeing multiple cashiers',
        'Streamlined cashier order entry and automatic receipt generation',
        'Customer tracking, delivery management, cashbook, and expense logging',
        'Structured financial reporting powered by PostgreSQL & Prisma ORM',
      ],
    },
    impact: {
      id: 'Menyediakan cetak biru sistem POS dan kontrol keuangan multi-cabang yang siap dikembangkan untuk operasional bisnis nyata.',
      en: 'Delivers a scalable multi-branch POS and cashflow control architecture ready for real SME business operations.',
    },
    stack: ['Flutter', 'Express.js', 'Prisma', 'PostgreSQL'],
    repo: 'https://github.com/ilman011004/Laundry-App',
    demo: '',
    image: '',
  },
  {
    id: 'tanbu-mobile',
    title: 'Tanbu Mobile',
    type: 'Aplikasi',
    tag: { id: 'Organisasi & QR Attendance', en: 'Community App & QR Attendance' },
    year: '2025',
    role: { id: 'Mobile App Developer', en: 'Mobile App Developer' },
    client: 'Himpunan Mahasiswa Tanah Bumbu Malang',
    description: {
      id: 'Aplikasi mobile untuk mahasiswa Tanah Bumbu di Malang. Dilengkapi pembayaran asrama & iuran, jadwal kegiatan, absensi pemindai QR, informasi pendaftaran kampus, serta panel admin organisasi.',
      en: 'Community mobile app for Tanah Bumbu students in Malang featuring dormitory fee tracking, event schedules, QR-code attendance scanning, university admission info, and admin tools.',
    },
    challenge: {
      id: 'Pengelolaan iuran asrama, absensi kegiatan organisasi, dan distribusi informasi bagi mahasiswa perantauan maupun calon mahasiswa masih dilakukan manual.',
      en: 'Tracking dormitory dues, event attendance, and campus guides for regional students and newcomers relied on manual spreadsheets and chat groups.',
    },
    solution: {
      id: 'Membangun aplikasi lintas platform Flutter dengan state management GetX dan backend real-time Firebase untuk anggota maupun pengurus admin.',
      en: 'Developed a cross-platform Flutter application using GetX state management and Firebase real-time services for both members and organization admins.',
    },
    features: {
      id: [
        'Pencatatan dan status tagihan pembayaran asrama serta iuran anggota',
        'Absensi kegiatan cepat menggunakan pemindai QR Code',
        'Informasi jadwal kegiatan, mutasi, biodata, dan panduan pendaftaran kampus',
        'Mode admin untuk mengelola keuangan, agenda, absensi, dan program kerja',
      ],
      en: [
        'Dormitory payment and membership due tracking with live status',
        'Fast event check-in using built-in QR Code scanner',
        'Schedules, activity logs, member profiles, and campus admission guides',
        'Admin controls for finances, events, attendance, and organization programs',
      ],
    },
    impact: {
      id: 'Menyatukan layanan operasional asrama dan kegiatan mahasiswa daerah dalam satu aplikasi mobile yang praktis.',
      en: 'Centralized dormitory billing and student community operations into one practical mobile experience.',
    },
    stack: ['Flutter', 'Dart', 'Firebase', 'GetX'],
    repo: 'https://github.com/ilman011004/tanbumobile',
    demo: '',
    image: '/projects/tanbu-mobile.png',
  },
  {
    id: 'social-app-ri',
    title: 'Social App RI',
    type: 'Aplikasi',
    tag: { id: 'Microblog · Focus Content Mode', en: 'Microblog · Focus Content Mode' },
    year: '2024',
    role: { id: 'Mobile Developer (Proyek Tim)', en: 'Mobile Developer (Team Project)' },
    client: 'Proyek Kolaborasi Akademik',
    description: {
      id: 'Aplikasi media sosial bergaya microblog dengan fitur unggulan Focs-C (Focus Content)—mode kurasi konten agar pengguna tetap terhubung sesuai minat tanpa distraksi.',
      en: 'Microblogging social mobile app featuring Focs-C (Focus Content)—a curated distraction-free feed mode alongside posts, comments, messaging, trends, and privacy controls.',
    },
    challenge: {
      id: 'Pengguna media sosial sering kewalahan dengan linimasa yang bising dan tidak relevan saat ingin mencari konten topik tertentu.',
      en: 'Social media feeds frequently overwhelm users with noisy, off-topic content when trying to follow focused topics.',
    },
    solution: {
      id: 'Berkolaborasi membangun aplikasi Flutter + Firebase + GetX yang memisahkan linimasa reguler dan Focs Mode berbasis kategori minat, lengkap dengan interaksi sosial penuh.',
      en: 'Collaborated on a Flutter, Firebase, and GetX mobile app introducing a topic-filtered Focs Mode alongside standard social feeds, messaging, and profile management.',
    },
    features: {
      id: [
        'Mode Focs-C (Focus Content) untuk menyaring linimasa sesuai kategori topik',
        'Fitur posting teks/gambar, komentar, pencarian tren, dan pesan antar pengguna',
        'Pengaturan privasi akun, aktivitas harian, serta notifikasi real-time',
        'Dibangun secara kolaboratif menggunakan Git workflow dan arsitektur GetX',
      ],
      en: [
        'Focs-C (Focus Content) mode to filter feeds by focused topic categories',
        'Media posts, comments, trend search, and direct user messaging',
        'Account privacy settings, daily activity overview, and real-time notifications',
        'Built collaboratively with Git workflows and modular GetX architecture',
      ],
    },
    impact: {
      id: 'Melatih kolaborasi tim lintas developer pada repositori bersama untuk membangun fitur sosial real-time berbasis Firebase.',
      en: 'Strengthened collaborative team engineering using shared Git workflows and real-time Firebase architectures.',
    },
    stack: ['Flutter', 'Dart', 'Firebase', 'GetX'],
    repo: 'https://github.com/SulthanRiq/SocialAppRI',
    demo: '',
    image: '/projects/social-app-ri.png',
  },
]

export const experiences = [
  {
    role: { id: 'Magang Desain Grafis', en: 'Graphic Design Intern' },
    org: 'Codelab Indonesia',
    place: 'Remote',
    period: { id: 'Maret 2026 – Mei 2026', en: 'Mar 2026 – May 2026' },
    duration: { id: '3 bulan', en: '3 mos' },
    kind: 'Desain',
    kindEn: 'Design',
    points: {
      id: [
        'Merancang konten visual edukatif seputar teknologi dan pengembangan karier untuk kanal digital.',
        'Mendesain poster dan materi promosi untuk event Summercamp Codelab Bootcamp dan TechSprint Innovation Cup 2026.',
        'Menjaga konsistensi identitas visual (branding, palet warna, tipografi) pada seluruh materi publikasi.',
      ],
      en: [
        'Created educational visual content covering technology and career development for digital channels.',
        'Designed event posters and campaign assets for Summercamp Codelab Bootcamp and TechSprint Innovation Cup 2026.',
        'Maintained strict brand consistency (color systems, typography, layout grids) across all published assets.',
      ],
    },
  },
  {
    role: {
      id: 'Staff Administrasi & Operator Komputer (Part-Time)',
      en: 'Administration Staff & Computer Operator (Part-Time)',
    },
    org: 'Prodi Doktor Sosiologi, Universitas Muhammadiyah Malang',
    place: 'Malang, Jawa Timur',
    period: { id: 'Oktober 2025 – Maret 2026', en: 'Oct 2025 – Mar 2026' },
    duration: { id: '6 bulan', en: '6 mos' },
    kind: 'Administrasi',
    kindEn: 'Operations',
    points: {
      id: [
        'Menginput, mengolah, dan memverifikasi data administratif program studi secara presisi menggunakan Microsoft Word & Excel.',
        'Mengarsipkan dokumen akademik dan administratif secara terstruktur dalam format digital maupun fisik.',
        'Menyiapkan dokumen serta data pendukung untuk kebutuhan proses akreditasi program studi.',
      ],
      en: [
        'Managed and validated academic department administrative records using Microsoft Word and Excel.',
        'Organized structured digital and physical archives for academic and administrative documentation.',
        'Prepared supporting datasets and documentation for doctoral program accreditation processes.',
      ],
    },
  },
  {
    role: {
      id: 'Magang Web Developer — Community Development & External Affairs (CDEA)',
      en: 'Web Developer Intern — Community Development & External Affairs (CDEA)',
    },
    org: 'PT. Arutmin Indonesia, Tambang Batulicin',
    place: 'Tanah Bumbu, Kalimantan Selatan',
    period: { id: 'Agustus 2025 – September 2025', en: 'Aug 2025 – Sep 2025' },
    duration: { id: '1,5 bulan', en: '1.5 mos' },
    kind: 'Pengembangan',
    kindEn: 'Engineering',
    points: {
      id: [
        'Melakukan observasi dan wawancara langsung bersama pemangku kepentingan untuk menganalisis kebutuhan website profil yayasan CSR.',
        'Membangun UI, front-end, dan back-end website (permatabtl.org) menggunakan Laravel, PHP, MySQL, Bootstrap CSS, dan JavaScript.',
        'Memimpin sesi User Acceptance Testing (UAT) bersama pemangku kepentingan hingga deployment produksi sukses, meningkatkan aksesibilitas & transparansi program PPM.',
      ],
      en: [
        'Conducted stakeholder observations and interviews to scope requirements for the CSR foundation web platform.',
        'Engineered UI, front-end, and back-end systems (permatabtl.org) using Laravel, PHP, MySQL, Bootstrap CSS, and JavaScript.',
        'Executed User Acceptance Testing (UAT) with stakeholders through successful production launch, increasing PPM program transparency.',
      ],
    },
  },
  {
    role: {
      id: 'Asisten Trainer Kursus Komputer & Desain Grafis — Batulicin Community Center (BCC)',
      en: 'Assistant Trainer, Computer & Graphic Design — Batulicin Community Center (BCC)',
    },
    org: 'PT. Arutmin Indonesia, Tambang Batulicin',
    place: 'Tanah Bumbu, Kalimantan Selatan',
    period: { id: 'Agustus 2025 – September 2025', en: 'Aug 2025 – Sep 2025' },
    duration: { id: '1,5 bulan', en: '1.5 mos' },
    kind: 'Pelatihan',
    kindEn: 'Mentoring',
    points: {
      id: [
        'Mendampingi instruktur utama melatih masyarakat binaan dalam pengoperasian komputer dasar dan Microsoft Office (Word & Excel), termasuk bimbingan praktik one-on-one.',
        'Membimbing sesi praktik desain grafis Canva mulai dari tahap ideasi hingga menghasilkan poster dan konten media sosial siap pakai.',
      ],
      en: [
        'Assisted lead instructors in training local community participants in core computing and Microsoft Office (Word & Excel), providing one-on-one coaching.',
        'Guided hands-on graphic design workshops with Canva from ideation to publish-ready posters and social content.',
      ],
    },
  },
]

export const organizations = [
  {
    role: { id: 'Ketua Bidang Informasi & Komunikasi (INFOKOM)', en: 'Head of Information & Communications (INFOKOM)' },
    org: 'Himpunan Mahasiswa Tanah Bumbu Malang (HIMATANBU)',
    place: 'Malang, Jawa Timur',
    period: { id: '2024 – 2025', en: '2024 – 2025' },
    kind: 'Kepemimpinan',
    kindEn: 'Leadership',
    points: {
      id: [
        'Merencanakan strategi konten dan publikasi informasi kegiatan organisasi.',
        'Mengelola kanal media sosial Instagram dan TikTok serta mengoordinasikan produksi desain visual di setiap program.',
        'Menjadi penghubung komunikasi strategis antara pengurus inti dan seluruh anggota.',
      ],
      en: [
        'Planned content strategy and digital publication calendars for student organization programs.',
        'Managed Instagram and TikTok channels while coordinating visual design assets across events.',
        'Acted as the central communications bridge between executive boards and members.',
      ],
    },
  },
  {
    role: { id: 'Anggota Bidang Acara', en: 'Events Division Member' },
    org: 'Developer Community (DevCom) — Universitas Muhammadiyah Malang',
    place: 'Malang, Jawa Timur',
    period: { id: '2023 – 2025', en: '2023 – 2025' },
    kind: 'Komunitas Tech',
    kindEn: 'Tech Community',
    points: {
      id: [
        'Membangun forum diskusi teknis dan kolaborasi antar developer mahasiswa Informatika.',
        'Menyelenggarakan agenda sharing session, diskusi rutin, serta berpartisipasi dalam kompetisi Developer Battle 2025.',
      ],
      en: [
        'Facilitated technical discussion forums and peer collaboration among Informatics student developers.',
        'Organized recurring engineering meetups and participated in the Developer Battle 2025 competition.',
      ],
    },
  },
  {
    role: { id: 'Koordinator Kelompok', en: 'Team Coordinator' },
    org: 'Pengabdian Mahasiswa Masyarakat (PMM)',
    place: 'Universitas Muhammadiyah Malang',
    period: { id: 'Juli 2024 – Agustus 2024', en: 'Jul 2024 – Aug 2024' },
    kind: 'Kepemimpinan',
    kindEn: 'Leadership',
    points: {
      id: [
        'Mengoordinasikan tim lintas anggota dalam merencanakan, mengeksekusi, dan mengevaluasi program pengabdian masyarakat.',
        'Menjaga kolaborasi efektif antara tim pelaksana dan mitra masyarakat agar kegiatan memberi dampak terukur.',
      ],
      en: [
        'Coordinated cross-functional student team planning, execution, and delivery for community service initiatives.',
        'Managed partner communication with local communities to ensure measurable program outcomes.',
      ],
    },
  },
]

export const certificates = [
  {
    title: {
      id: 'English Proficiency (Advanced Command of English — C1)',
      en: 'English Proficiency (Advanced Command of English — C1)',
    },
    issuer: 'Language Center Universitas Muhammadiyah Malang',
    year: '2026',
    badge: 'C1 Advanced',
    featured: true,
    image: '/certificates/Sertif-Taep.jpg',
  },
  {
    title: {
      id: 'Sertifikat Magang Desain Grafis',
      en: 'Graphic Design Internship Certificate',
    },
    issuer: 'Codelab Indonesia',
    year: '2026',
    badge: 'Visual & Branding',
    image: '/certificates/sertif-desain.png',
  },
  {
    title: {
      id: 'Sertifikat Bootcamp Data Analyst',
      en: 'Data Analyst Bootcamp Certificate',
    },
    issuer: 'Special Skill',
    year: '2025',
    badge: 'Data Analytics',
    image: '/certificates/Sertif-DataAnalis.jpg',
  },
  {
    title: {
      id: 'Sertifikat Asisten Pelatihan Komputer & Desain Grafis',
      en: 'Computer & Graphic Design Assistant Trainer',
    },
    issuer: 'Batulicin Community Center · PT. Arutmin Indonesia',
    year: '2025',
    badge: 'Community Training',
    image: '/certificates/Sertif-AsistenTrainer.jpg',
  },
]

export const uiText = {
  id: {
    nav: [
      { href: '#tentang', label: 'Tentang' },
      { href: '#keahlian', label: 'Keahlian' },
      { href: '#proyek', label: 'Proyek' },
      { href: '#pengalaman', label: 'Pengalaman' },
      { href: '#sertifikat', label: 'Sertifikat' },
      { href: '#kontak', label: 'Kontak' },
    ],
    downloadCv: 'Unduh CV',
    hireMe: 'Hubungi Saya',
    viewProjects: 'Lihat Studi Kasus',
    liveShipped: 'Live Production',
    featuredLabel: 'Proyek Unggulan',
    sections: {
      about: {
        eyebrow: '01 / PROFIL & KREDENSIAL',
        title: 'Tentang Saya',
        intro: 'Menggabungkan ketajaman desain visual dengan rekayasa sistem fullstack yang siap digunakan pengguna nyata.',
      },
      skills: {
        eyebrow: '02 / TECH STACK & KEAHLIAN',
        title: 'Keahlian Teknis',
        intro: 'Teknologi dan alat yang saya gunakan sehari-hari untuk membangun aplikasi web, mobile, dan antarmuka pengguna.',
      },
      projects: {
        eyebrow: '03 / STUDI KASUS & KARYA',
        title: 'Proyek Pilihan',
        intro: 'Setiap proyek dirancang dari kebutuhan nyata—klik proyek untuk melihat arsitektur, fitur utama, dan dampaknya.',
      },
      experience: {
        eyebrow: '04 / REKAM JEJAK',
        title: 'Pengalaman & Organisasi',
        intro: 'Pengalaman industri, operasional akademik, hingga kepemimpinan komunitas dan organisasi.',
      },
      certificates: {
        eyebrow: '05 / VALIDASI & SERTIFIKASI',
        title: 'Sertifikat',
        intro: 'Kredensial bahasa, desain, analitik data, dan kontribusi pelatihan masyarakat. Klik gambar untuk memperbesar.',
      },
    },
    filters: {
      all: 'Semua',
      web: 'Web',
      app: 'Aplikasi Mobile',
    },
    projectActions: {
      caseStudy: 'Detail Studi Kasus',
      liveDemo: 'Buka Website Live',
      github: 'Kode GitHub',
      close: 'Tutup',
      role: 'Peran',
      client: 'Konteks / Klien',
      challenge: 'Tantangan',
      solution: 'Solusi & Pendekatan',
      features: 'Fitur Utama',
      impact: 'Hasil & Dampak',
      stack: 'Teknologi Digunakan',
    },
    expTabs: {
      work: 'Pengalaman Kerja & Magang',
      org: 'Organisasi & Kepemimpinan',
    },
    certZoom: 'Klik untuk perbesar',
    contact: {
      eyebrow: '06 / MARI BERKOLABORASI',
      title: 'Siap berkontribusi di tim Anda.',
      subtitle: 'Sedang mencari Fullstack Developer, Frontend Engineer, atau UI/UX Designer yang rapi, adaptif, dan siap belajar cepat? Mari berdiskusi.',
      copyEmail: 'Salin Email',
      copied: 'Email Tersalin!',
      sendEmail: 'Kirim Email',
      chatWa: 'Chat WhatsApp',
      backToTop: 'Kembali ke atas',
    },
  },
  en: {
    nav: [
      { href: '#tentang', label: 'About' },
      { href: '#keahlian', label: 'Skills' },
      { href: '#proyek', label: 'Projects' },
      { href: '#pengalaman', label: 'Experience' },
      { href: '#sertifikat', label: 'Certificates' },
      { href: '#kontak', label: 'Contact' },
    ],
    downloadCv: 'Download CV',
    hireMe: 'Get in Touch',
    viewProjects: 'Explore Case Studies',
    liveShipped: 'Live Production',
    featuredLabel: 'Featured Case Study',
    sections: {
      about: {
        eyebrow: '01 / PROFILE & CREDENTIALS',
        title: 'About Me',
        intro: 'Combining visual design discipline with fullstack engineering to ship reliable, user-ready digital products.',
      },
      skills: {
        eyebrow: '02 / TECH STACK & TOOLKIT',
        title: 'Technical Skills',
        intro: 'Technologies and tools I rely on to architect web apps, cross-platform mobile apps, and polished user interfaces.',
      },
      projects: {
        eyebrow: '03 / SELECTED WORK',
        title: 'Featured Projects',
        intro: 'Real-world web and mobile applications—select any project to inspect its challenge, architecture, key features, and impact.',
      },
      experience: {
        eyebrow: '04 / TRACK RECORD',
        title: 'Experience & Leadership',
        intro: 'Industry internships, university operations, and technical community leadership.',
      },
      certificates: {
        eyebrow: '05 / CREDENTIALS',
        title: 'Certifications',
        intro: 'Verified credentials in English proficiency, graphic design, data analytics, and community training. Click to inspect.',
      },
    },
    filters: {
      all: 'All',
      web: 'Web',
      app: 'Mobile Apps',
    },
    projectActions: {
      caseStudy: 'Case Study',
      liveDemo: 'Visit Live Site',
      github: 'GitHub Repo',
      close: 'Close',
      role: 'Role',
      client: 'Context / Client',
      challenge: 'Challenge',
      solution: 'Solution & Approach',
      features: 'Key Features',
      impact: 'Outcome & Impact',
      stack: 'Tech Stack',
    },
    expTabs: {
      work: 'Work & Internships',
      org: 'Organizations & Leadership',
    },
    certZoom: 'Click to enlarge',
    contact: {
      eyebrow: '06 / LET’S CONNECT',
      title: 'Ready to contribute to your team.',
      subtitle: 'Hiring a detail-oriented Fullstack Developer, Frontend Engineer, or UI/UX Designer who ships cleanly? Let’s talk.',
      copyEmail: 'Copy Email',
      copied: 'Email Copied!',
      sendEmail: 'Send Email',
      chatWa: 'WhatsApp Me',
      backToTop: 'Back to top',
    },
  },
}
