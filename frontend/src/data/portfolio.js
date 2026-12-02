const IMG = "https://customer-assets-lxgj4vgw.emergentagent.net/job_between-code--9grqzy02/artifacts/0b92653602fcfe57_Ridwan%20Kulu%20WorkStyle.webp";

export const IDENTITY = {
  name: "Ridwan Y. Kulu",
  shortName: "Ridwan Kulu",
  tagline: "Between Code & Power",
  location: "Gorontalo, Indonesia",
  email: "ridwankulu47@gmail.com",
  photo: IMG,
  cv: "/nachtwerk/cv-ridwan-kulu.pdf",
};

export const LINKS = {
  email: "mailto:ridwankulu47@gmail.com",
  github: "https://github.com/rkulu",
  linkedin: "https://linkedin.com/in/ridwan-kulu",
  instagram: "https://www.instagram.com/rkulu_/",
};

export const SKILLS = [
  {
    idx: "01",
    name: "Backend Development",
    tag: "SYS.CORE",
    items: [
      { name: "Laravel", pct: 88 },
      { name: "TypeScript", pct: 86 },
      { name: "NestJS", pct: 84 },
      { name: "Express.js", pct: 82 },
      { name: "Spring Boot", pct: 78 },
      { name: "Golang", pct: 68 },
    ],
  },
  {
    idx: "02",
    name: "Database & Data",
    tag: "SYS.DATA",
    items: [
      { name: "PostgreSQL", pct: 82 },
      { name: "MongoDB", pct: 76 },
      { name: "Redis", pct: 70 },
    ],
  },
  {
    idx: "03",
    name: "DevOps & Infrastructure",
    tag: "SYS.DEPLOY",
    items: [
      { name: "Docker", pct: 84 },
      { name: "GitHub Actions", pct: 78 },
      { name: "AWS", pct: 68 },
    ],
  },
  {
    idx: "04",
    name: "Frontend Development",
    tag: "SYS.UI",
    items: [
      { name: "React", pct: 76 },
      { name: "Vue.js", pct: 72 },
      { name: "Flutter", pct: 70 },
    ],
  },
];

export const PROJECTS = [
  {
    id: "komik-rk",
    num: "01",
    name: "Komik.RK",
    subtitle: "Comic Reading Portal",
    category: "Web App",
    period: "2025 — Present",
    desc: {
      en: "An online comic portal with series catalog, chapter browsing, a mobile-friendly reader, plus SEO and analytics.",
      id: "Portal komik online dengan katalog series, penjelajahan chapter, reader yang ramah mobile, serta SEO dan analytics.",
    },
    tech: ["Next.js", "React", "TypeScript"],
    features: ["Series catalog", "Chapter browsing", "Mobile-friendly reader", "SEO & analytics"],
    image: "/nachtwerk/komik.png",
    url: "https://komik.rkulu.my.id",
    urlLabel: "komik.rkulu.my.id",
  },
  {
    id: "fuzzy-ispa",
    num: "02",
    name: "Analisis Logika Fuzzy untuk Diagnosis ISPA",
    subtitle: "Research Publication",
    category: "Research",
    period: "2024",
    desc: {
      en: "A research publication on applying fuzzy logic to an Android-based diagnosis system for ISPA (Acute Respiratory Infection).",
      id: "Publikasi penelitian tentang penerapan logika fuzzy untuk sistem diagnosis ISPA (Infeksi Saluran Pernapasan Akut) berbasis Android.",
    },
    tech: ["Fuzzy Logic", "Android"],
    features: ["Fuzzy inference system", "Android-based diagnosis", "Acute respiratory infection (ISPA) focus"],
    image: "/nachtwerk/publication-ispa.svg",
    url: "https://djournals.com/klik/article/view/2014",
    urlLabel: "djournals.com/klik",
  },
];

export const JOURNEY = [
  {
    year: "2025",
    period: "2025 — Present",
    title: "Operator DCS (Turbine)",
    org: "PT. Shandong Licun Power Plant and Technology · PLTU Sulbagut-1 · 2×50 MW",
    detail: {
      en: "Monitoring steam pressure & temperature, rotor speed, vibration, and bearing temperature. Running startups, shutdowns, and load changes per SOP; responding to alarms; writing operation logs and shift handover reports.",
      id: "Memantau steam pressure & temperature, rotor speed, vibration, dan bearing temperature. Menjalankan startup, shutdown, dan load changes sesuai SOP; merespons alarm; serta membuat log operasi dan laporan serah terima shift.",
    },
    current: true,
  },
  {
    year: "2019",
    period: "2019 — 2023",
    title: "S1 Sistem Informasi",
    org: "Universitas Ichsan Gorontalo Utara (UIGU) · GPA 3.57 / 4.00",
    detail: {
      en: "Completed a Bachelor of Information Systems, focused on software development, databases, and systems analysis.",
      id: "Menyelesaikan studi S1 Sistem Informasi dengan fokus pada pengembangan perangkat lunak, database, dan analisis sistem.",
    },
  },
  {
    year: "2016",
    period: "2016 — 2019",
    title: "SMA Negeri 1 Telaga Biru",
    org: "Science track",
    detail: {
      en: "Senior high school at SMA Negeri 1 Telaga Biru, science major.",
      id: "Sekolah menengah atas di SMA Negeri 1 Telaga Biru, jurusan IPA.",
    },
  },
  {
    year: "2013",
    period: "2013 — 2016",
    title: "SMP Negeri 2 Telaga Biru",
    org: "Junior High School",
    detail: {
      en: "Junior high school at SMP Negeri 2 Telaga Biru.",
      id: "Sekolah menengah pertama di SMP Negeri 2 Telaga Biru.",
    },
  },
  {
    year: "2007",
    period: "2007 — 2013",
    title: "SD Negeri 8 Telaga Biru",
    org: "Elementary School",
    detail: {
      en: "Elementary school at SD Negeri 8 Telaga Biru.",
      id: "Sekolah dasar di SD Negeri 8 Telaga Biru.",
    },
  },
];

export const CHAPTERS = [
  { n: "01", slug: "The Entrance", id: "ch-01" },
  { n: "02", slug: "The Operator", id: "ch-02" },
  { n: "03", slug: "The Toolkit", id: "ch-03" },
  { n: "04", slug: "Selected Work", id: "ch-04" },
  { n: "05", slug: "The Journey", id: "ch-05" },
  { n: "06", slug: "Afterlight", id: "ch-06" },
];

export const DUTIES = {
  en: [
    "Monitoring steam pressure & temperature",
    "Monitoring rotor speed",
    "Monitoring vibration & bearing temperature",
    "Startup & shutdown according to SOP",
    "Load changes according to procedure",
    "Responding to alarms",
    "Creating logs & shift handover reports",
  ],
  id: [
    "Memantau steam pressure & temperature",
    "Memantau kecepatan rotor",
    "Memantau vibrasi & suhu bearing",
    "Startup & shutdown sesuai SOP",
    "Perubahan beban sesuai prosedur",
    "Merespons alarm",
    "Membuat log & laporan serah terima shift",
  ],
};

export const T = {
  en: {
    navTag: "Backend Developer — Portfolio",
    lang: "EN",
    heroKicker: "Portfolio / 2026 — Open to collaboration",
    role1: "Backend Developer",
    role2: "DCS Turbine Operator",
    heroLead:
      "An Information Systems graduate and DCS Turbine Operator at PLTU Sulbagut-1. Beyond plant operations, I build APIs, databases, and automation with Docker and CI/CD.",
    ctaEnter: "Enter the complex",
    ctaCv: "Download CV",
    scroll: "Scroll to enter",
    sysOnline: "SYS ONLINE",
    rail: "COMPLEX DEPTH",
    telemetryTitle: "Unit 01 — Steam Turbine",
    telemetryLive: "LIVE",
    tFreq: "Frequency",
    tLoad: "Load",
    tRpm: "Rotor Speed",
    tVib: "Vibration",
    tTime: "Local Time",
    telemetryNote: "* Simulated readout — not real operational data",
    opKicker: "02 — Behind the power",
    opTitle: "The Operator",
    opLead:
      "I am an Information Systems graduate and DCS Turbine Operator at PLTU Sulbagut-1. Beyond operations, I build APIs, databases, and automation solutions with Docker and CI/CD.",
    opBody:
      "I believe a good website is not just about looking nice — it has to feel right to use. I graduated in 2023 with a Bachelor of Information Systems from Universitas Ichsan Gorontalo Utara (UIGU), and I enjoy building backend systems that are clean, efficient, and easy to maintain.",
    opBody2:
      "I currently work as a DCS (Turbine) Operator at PLTU Sulbagut-1, monitoring and controlling turbine operations through the DCS — while deepening my practice in APIs, databases, DevOps, Docker, and CI/CD.",
    opLocLabel: "Based in",
    opPhotoTag: "ON DUTY // PLTU SULBAGUT-1",
    tkKicker: "03 — The tools behind the system",
    tkTitle: "The Toolkit",
    tkLead:
      "The technologies I use to turn ideas into complete applications — from server logic to databases, from interfaces to deploy pipelines.",
    wkKicker: "04 — Built beyond the control room",
    wkTitle: "Selected Work",
    wkLead: "Projects I have worked on — from web applications to research publications.",
    visitProject: "Visit project",
    readJournal: "Read journal",
    jyKicker: "05 — From learning to operating",
    jyTitle: "The Journey",
    jyLead:
      "The path from school benches to the control room — small steps that shaped how I work today.",
    afKicker: "06 — The power continues",
    quote: "Between systems, machines, and ideas — there is always something worth building.",
    afContact: "Get In Touch",
    afSub: "Open channel — usually replies within a day",
    afCv: "Download Full CV",
    afOnline: "ONLINE",
    footerCrafted: "Crafted with care",
  },
  id: {
    navTag: "Backend Developer — Portfolio",
    lang: "ID",
    heroKicker: "Portfolio / 2026 — Terbuka untuk kolaborasi",
    role1: "Backend Developer",
    role2: "Operator Turbin DCS",
    heroLead:
      "Lulusan Sistem Informasi dan Operator Turbin DCS di PLTU Sulbagut-1. Di luar operasi pembangkit, saya membangun API, database, dan solusi otomasi dengan Docker dan CI/CD.",
    ctaEnter: "Masuk ke Kompleks",
    ctaCv: "Unduh CV",
    scroll: "Scroll untuk masuk",
    sysOnline: "SYS ONLINE",
    rail: "KEDALAMAN KOMPLEKS",
    telemetryTitle: "Unit 01 — Steam Turbine",
    telemetryLive: "LIVE",
    tFreq: "Frekuensi",
    tLoad: "Beban",
    tRpm: "Kecepatan Rotor",
    tVib: "Vibrasi",
    tTime: "Jam Lokal",
    telemetryNote: "* Readout simulasi — bukan data operasi riil",
    opKicker: "02 — Di balik daya",
    opTitle: "The Operator",
    opLead:
      "Saya lulusan Sistem Informasi dan Operator Turbin DCS di PLTU Sulbagut-1. Di luar operasi, saya membangun API, database, dan solusi otomasi dengan Docker dan CI/CD.",
    opBody:
      "Saya percaya website yang baik bukan hanya terlihat bagus, tetapi juga terasa nyaman digunakan. Saya lulus tahun 2023 dengan gelar S1 Sistem Informasi dari Universitas Ichsan Gorontalo Utara (UIGU), dan menikmati membangun sistem backend yang bersih, efisien, dan mudah dikembangkan.",
    opBody2:
      "Saat ini saya bekerja sebagai DCS (Turbine) Operator di PLTU Sulbagut-1 — memantau dan mengontrol operasi turbin melalui DCS, sembari memperdalam praktik API, database, DevOps, Docker, dan CI/CD.",
    opLocLabel: "Berbasis di",
    opPhotoTag: "BERTUGAS // PLTU SULBAGUT-1",
    tkKicker: "03 — Perangkat di balik sistem",
    tkTitle: "The Toolkit",
    tkLead:
      "Teknologi yang saya gunakan untuk mengubah ide menjadi aplikasi utuh — dari logika server hingga database, dari antarmuka hingga alur deploy.",
    wkKicker: "04 — Dibangun di luar ruang kontrol",
    wkTitle: "Selected Work",
    wkLead: "Kumpulan proyek yang pernah saya kerjakan — dari aplikasi web hingga publikasi riset.",
    visitProject: "Kunjungi proyek",
    readJournal: "Baca jurnal",
    jyKicker: "05 — Dari belajar ke beroperasi",
    jyTitle: "The Journey",
    jyLead:
      "Perjalanan dari bangku sekolah hingga ruang kontrol — langkah kecil yang membentuk cara saya bekerja hari ini.",
    afKicker: "06 — The power continues",
    quote: "Between systems, machines, and ideas — there is always something worth building.",
    afContact: "Hubungi Saya",
    afSub: "Saluran terbuka — biasanya dibalas dalam sehari",
    afCv: "Unduh CV Lengkap",
    afOnline: "ONLINE",
    footerCrafted: "Crafted with care",
  },
};
