import { Download, Menu, X } from "lucide-react";
import { useState } from "react";
import { PROFILE } from "../data/profile";

const NAV_ITEMS = [
  { label: "Projeler", href: "#projeler" },
  { label: "Deneyim", href: "#deneyim" },
  { label: "Yetkinlikler", href: "#yetkinlikler" },
  { label: "Sertifikalar", href: "#sertifikalar" },
  { label: "İletişim", href: "#iletisim" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-line border-b bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          className="font-semibold text-base text-ink tracking-tight transition-colors hover:text-accent"
          href="#ust"
        >
          {PROFILE.name}
        </a>

        <nav
          aria-label="Ana gezinme"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              className="text-ink-secondary text-sm transition-colors hover:text-ink"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-3.5 py-2 font-medium text-sm text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
            download="ilker-ozgedik-cv.pdf"
            href={PROFILE.cvPath}
          >
            <Download className="h-4 w-4" />
            <span>CV İndir</span>
          </a>

          <button
            aria-expanded={menuOpen}
            aria-label="Menüyü aç veya kapat"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line text-ink-secondary transition-colors hover:border-line-strong hover:text-ink md:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
            type="button"
          >
            {menuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobil gezinme"
          className="border-line border-t bg-surface px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                className="rounded-lg px-3 py-2 text-ink-secondary text-sm transition-colors hover:bg-elevated hover:text-ink"
                href={item.href}
                key={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
