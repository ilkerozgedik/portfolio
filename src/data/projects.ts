export type ProjectCategory =
  | "Tümü"
  | "Sistem & Rust"
  | "Web & SaaS"
  | "Otomasyon";

export type ProjectItem = {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "Tümü">;
  summary: string;
  stack: string[];
  visibility: "public" | "private";
  featured?: boolean;
  repoUrl?: string;
  liveUrl?: string;
};

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "Tümü",
  "Sistem & Rust",
  "Web & SaaS",
  "Otomasyon",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "trading-bot-rs",
    title: "Binance Spot Strateji Runtime",
    category: "Sistem & Rust",
    summary:
      "Rust ve SQLite ile geliştirilen, korumalı emir yürütme, gözlem-öncelikli çalışma modu ve strateji analiz araçlarına sahip yerel spot işlem altyapısı.",
    stack: ["Rust", "SQLite", "Sistem Programlama"],
    visibility: "private",
    featured: true,
  },
  {
    id: "codegraph-rs",
    title: "CodeGraph CLI",
    category: "Sistem & Rust",
    summary:
      "Artımlı Tree-sitter sembol grafiği, isteğe bağlı LSP bağlantısı ve sıkıştırılmış bağlam çıktısı üreten Rust tabanlı kod analiz aracı.",
    stack: ["Rust", "Tree-sitter", "LSP", "CLI"],
    visibility: "private",
    featured: true,
  },
  {
    id: "menunokta",
    title: "MenüNokta",
    category: "Web & SaaS",
    summary:
      "Restoran ve kafeler için QR kodlu dijital menü yönetimi ve anlık içerik güncelleme sağlayan full-stack SaaS web uygulaması.",
    stack: ["TypeScript", "Next.js", "SaaS"],
    visibility: "private",
  },
  {
    id: "mcp-gateway",
    title: "MCP Gateway",
    category: "Sistem & Rust",
    summary:
      "Geliştirici ve yapay zeka araçları için merkezi protokol yönlendirmesi ve kontrollü araç yürütme sunan Rust ağ geçidi.",
    stack: ["Rust", "MCP", "Altyapı"],
    visibility: "private",
  },
  {
    id: "content-factory",
    title: "Content Factory",
    category: "Otomasyon",
    summary:
      "Rust ve SQLite üzerine kurulu, planlanabilir ve düşük kaynak tüketimli belgesel ve medya üretim otomasyon hattı.",
    stack: ["Rust", "SQLite", "Otomasyon"],
    visibility: "private",
  },
  {
    id: "flappy-bird",
    title: "Flappy Bird (HTML5 Canvas)",
    category: "Web & SaaS",
    summary:
      "Harici kütüphane kullanmadan saf JavaScript ve HTML5 Canvas ile geliştirilmiş, akıcı çarpışma fiziğine sahip hafif tarayıcı oyunu.",
    stack: ["JavaScript", "HTML5 Canvas"],
    visibility: "public",
    repoUrl: "https://github.com/ilkerozgedik/flappy-bird",
    liveUrl: "https://ilkerozgedik.github.io/flappy-bird/",
  },
];
