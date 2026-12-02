export type ExperienceItem = {
  id: string;
  role: string;
  organization?: string;
  location?: string;
  period: string;
  highlights: string[];
};

export type SkillGroup = {
  id: string;
  title: string;
  items: string[];
};

export type CertificateItem = {
  id: string;
  title: string;
  issuer: string;
};

export const PROFILE = {
  name: "İlker Özgedik",
  role: "Elektrik-Elektronik Mühendisi",
  subtitle: "Test, Kalite, Üretim ve Yazılım Geliştirme",
  location: "Balıkesir, Türkiye",
  email: "ilkerozgedik@gmail.com",
  phone: "+90 543 502 20 33",
  phoneHref: "tel:+905435022033",
  github: "https://github.com/ilkerozgedik",
  linkedin: "https://linkedin.com/in/ilkerozgedik",
  cvPath: `${import.meta.env.BASE_URL}ilker-ozgedik-cv.pdf`,
  summary:
    "Elektrik-Elektronik Mühendisliği mezunuyum. Elektrik motorları üzerinde izolasyon, direnç, hipot-surge, ısı ve mekanik test süreçlerinde aktif görev aldım; test sonuçlarının kayıt altına alınması, raporlanması ve kalite kontrol süreçlerinde pratik deneyim kazandım. PLC temelleri, Excel, Python, Rust ve Next.js yetkinliklerimi birleştirerek test, kalite, üretim ve teknik yazılım alanlarında güvenilir çözümler geliştiriyorum.",
  education: {
    school: "Gazi Üniversitesi",
    faculty: "Teknoloji Fakültesi",
    department: "Elektrik-Elektronik Mühendisliği",
    period: "2016 – 2023",
  },
  languages: [
    { name: "Türkçe", level: "Ana dil" },
    { name: "İngilizce", level: "İleri seviye (C1)" },
  ],
  reference: {
    name: "Halil Çalık",
    title: "Baş Mühendis",
    company: "Şef Sarım San. ve Tic. Ltd. Şti.",
    linkedin: "https://www.linkedin.com/in/halil-%C3%A7al%C4%B1k-65257911b/",
  },
} as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "freelance",
    role: "Freelance Yazılım Geliştirici",
    period: "01/2023 – Devam",
    highlights: [
      "Next.js ve TypeScript ile full-stack web uygulamaları geliştirdim ve yayına aldım.",
      "CI/CD süreçlerini yapılandırarak bulut ortamlarında dağıtım operasyonlarını yürüttüm.",
      "Yazılım, otomasyon ve veri raporlama becerilerimi teknik problem çözme ve süreç iyileştirme çalışmalarında uyguladım.",
    ],
  },
  {
    id: "sef-sarim",
    role: "Elektrik-Elektronik Mühendisi Stajyeri",
    organization: "Şef Sarım San. ve Tic. Ltd. Şti.",
    location: "Balıkesir",
    period: "09/2021 – 01/2022",
    highlights: [
      "Elektrik motorları üzerinde izolasyon, direnç, hipot-surge, ısı ve mekanik güvenlik/performans testlerini yürüttüm.",
      "Test verilerinin düzenli kayıt altına alınması, raporlanması ve kalite kontrol süreçlerine aktif destek verdim.",
      "Üretim sonrası kontrol, test takibi ve teknik dokümantasyon süreçlerinde saha uygulaması gerçekleştirdim.",
    ],
  },
  {
    id: "gensan",
    role: "Elektrik-Elektronik Mühendisi Stajyeri",
    organization: "GENSAN A.Ş.",
    location: "Balıkesir",
    period: "06/2021 – 08/2021",
    highlights: [
      "Elektrik motorlarının teknik çizim ve tasarım süreçlerine aktif destek verdim.",
      "Elektrik motorlarının yapısı, bileşenleri ve üretim odaklı teknik tasarım aşamaları üzerinde uygulamalı çalışmalar yürüttüm.",
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "test-kalite",
    title: "Test ve Kalite",
    items: [
      "Elektrik motor testleri",
      "İzolasyon testi",
      "Direnç testi",
      "Hipot-surge testi",
      "Isı testi",
      "Mekanik testler",
      "Test kayıt ve raporlama",
      "Kalite kontrol süreçleri",
    ],
  },
  {
    id: "uretim-saha",
    title: "Üretim ve Teknik Destek",
    items: [
      "Üretim sonrası kontrol",
      "Teknik dokümantasyon",
      "Saha uygulamaları",
      "Elektrik motorları temelleri",
      "Arıza analizi temelleri",
    ],
  },
  {
    id: "otomasyon-yazilim",
    title: "Otomasyon ve Yazılım",
    items: [
      "PLC temelleri",
      "Python",
      "Rust",
      "TypeScript",
      "JavaScript",
      "Next.js",
      "SQLite",
      "CI/CD ve bulut dağıtım",
      "Microsoft Excel",
    ],
  },
  {
    id: "kisisel",
    title: "Kişisel Yetkinlikler",
    items: [
      "Analitik düşünme",
      "Teknik problem çözme",
      "Ekip çalışması",
      "Öğrenmeye açıklık",
    ],
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "plc",
    title: "Programlanabilir Mantık Denetleyicileri (PLC)",
    issuer: "BELTEK",
  },
  {
    id: "english",
    title: "İngilizce C1",
    issuer: "İngiliz Kültür",
  },
  {
    id: "excel",
    title: "Microsoft Excel",
    issuer: "BTK Akademi",
  },
  {
    id: "python",
    title: "İleri Seviye Python Programlama",
    issuer: "BTK Akademi",
  },
];
