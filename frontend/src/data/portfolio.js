export const IDENTITY = {
  name: "Ridwan Y. Kulu",
  shortName: "Ridwan Kulu",
  roles: ["Backend Developer", "DCS Turbine Operator"],
  tagline: "Between Code & Power",
  location: "Gorontalo, Indonesia",
  focus: "Full Stack & Creative Web",
  email: "ridwankulu47@gmail.com",
  photo: "/nachtwerk/ridwan-kulu.png",
  cv: "/nachtwerk/cv-ridwan-kulu.pdf",
};

export const LINKS = {
  email: "mailto:ridwankulu47@gmail.com",
  github: "https://github.com/rkulu",
  linkedin: "https://linkedin.com/in/ridwan-kulu",
  instagram: "https://www.instagram.com/rkulu_/",
};

export const ABOUT = {
  en: "I am an Information Systems graduate and DCS Turbine Operator at PLTU Sulbagut-1. Beyond operations, I build APIs, databases, and automation solutions with Docker and CI/CD.",
  id: [
    "Saya percaya website yang baik bukan hanya terlihat bagus, tetapi juga terasa nyaman digunakan. Saya lulus tahun 2023 dengan gelar S1 Sistem Informasi dari Universitas Ichsan Gorontalo Utara (UIGU), dan menikmati membangun sistem backend yang bersih, efisien, dan mudah dikembangkan.",
    "Saat ini saya bekerja sebagai DCS (Turbine) Operator di PLTU Sulbagut-1. Saya memantau dan mengontrol operasi turbin melalui DCS, sembari memperdalam praktik API, database, DevOps, Docker, dan CI/CD.",
  ],
};

export const DCS_DUTIES = [
  "Monitoring steam pressure & temperature",
  "Monitoring rotor speed",
  "Monitoring vibration & bearing temperature",
  "Startup & shutdown according to SOP",
  "Load changes according to procedure",
  "Responding to alarms",
  "Creating logs & shift handover reports",
];

export const SKILLS = [
  {
    idx: "01",
    name: "Backend Development",
    tag: "BATCH-A",
    desc: "Membangun logika server, database, dan alur data yang bersih.",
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
    tag: "BATCH-B",
    desc: "Merancang skema, query, dan penyimpanan data yang efisien.",
    items: [
      { name: "PostgreSQL", pct: 82 },
      { name: "MongoDB", pct: 76 },
      { name: "Redis", pct: 70 },
    ],
  },
  {
    idx: "03",
    name: "DevOps & Infrastructure",
    tag: "BATCH-C",
    desc: "Mengotomasi build, container, dan alur deploy yang andal.",
    items: [
      { name: "Docker", pct: 84 },
      { name: "GitHub Actions", pct: 78 },
      { name: "AWS", pct: 68 },
    ],
  },
  {
    idx: "04",
    name: "Frontend Development",
    tag: "BATCH-D",
    desc: "Fokus pada antarmuka yang cepat, responsif, dan nyaman.",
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
    name: "Komik.RK",
    subtitle: "Comic Reading Portal",
    category: "Web App",
    period: "2025 — Present",
    desc: "Portal komik online dengan katalog series, penjelajahan chapter, reader yang ramah mobile, serta SEO dan analytics.",
    tech: ["Next.js", "React", "TypeScript"],
    features: ["Series catalog", "Chapter browsing", "Mobile-friendly reader", "SEO & analytics"],
    image: "/nachtwerk/komik.png",
  },
  {
    id: "fuzzy-ispa",
    name: "Analisis Logika Fuzzy untuk Diagnosis ISPA",
    subtitle: "Research Publication",
    category: "Research",
    period: "2024",
    desc: "Publikasi penelitian tentang penerapan logika fuzzy untuk sistem diagnosis ISPA (Infeksi Saluran Pernapasan Akut) berbasis Android.",
    tech: ["Fuzzy Logic", "Android"],
    features: ["Fuzzy inference system", "Android-based diagnosis", "Acute respiratory infection (ISPA) focus"],
    image: "/nachtwerk/publication-ispa.svg",
  },
];

export const JOURNEY = [
  {
    year: "2025",
    period: "2025 — Present",
    title: "Operator DCS (Turbine)",
    org: "PT. Shandong Licun Power Plant and Technology · PLTU Sulbagut-1 · 2×50 MW",
    detail:
      "Memantau steam pressure & temperature, rotor speed, vibration, dan bearing temperature. Menjalankan startup, shutdown, dan load changes sesuai SOP; merespons alarm; serta membuat log operasi dan laporan serah terima shift.",
    current: true,
  },
  {
    year: "2019",
    period: "2019 — 2023",
    title: "S1 Sistem Informasi",
    org: "Universitas Ichsan Gorontalo Utara (UIGU) · GPA 3.57 / 4.00",
    detail:
      "Menyelesaikan studi S1 Sistem Informasi dengan fokus pada pengembangan perangkat lunak, database, dan analisis sistem.",
  },
  {
    year: "2016",
    period: "2016 — 2019",
    title: "SMA Negeri 1 Telaga Biru",
    org: "Science track",
    detail: "Sekolah menengah atas di SMA Negeri 1 Telaga Biru, jurusan IPA.",
  },
  {
    year: "2013",
    period: "2013 — 2016",
    title: "SMP Negeri 2 Telaga Biru",
    org: "Junior High School",
    detail: "Sekolah menengah pertama di SMP Negeri 2 Telaga Biru.",
  },
  {
    year: "2007",
    period: "2007 — 2013",
    title: "SD Negeri 8 Telaga Biru",
    org: "Elementary School",
    detail: "Sekolah dasar di SD Negeri 8 Telaga Biru.",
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

export const QUOTE =
  "Between systems, machines, and ideas — there is always something worth building.";
