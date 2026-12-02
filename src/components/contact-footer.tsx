import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react";
import { useState } from "react";
import { PROFILE } from "../data/profile";

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      className="mx-auto max-w-6xl border-line border-t px-4 py-14 sm:px-6"
      id="iletisim"
    >
      <div className="rounded-2xl border border-line bg-surface p-6 sm:p-9">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-bold text-2xl text-ink tracking-tight sm:text-3xl">
              İletişim
            </h2>
            <p className="mt-2 max-w-xl text-ink-secondary text-sm sm:text-base">
              Test, kalite, üretim mühendisliği veya yazılım geliştirme
              fırsatları için doğrudan e-posta ya da LinkedIn üzerinden
              ulaşabilirsiniz.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 font-medium text-sm text-white transition-colors hover:bg-accent-hover"
              href={`mailto:${PROFILE.email}`}
            >
              <Mail className="h-4 w-4" />
              <span>E-posta Gönder</span>
            </a>
            <button
              className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-elevated px-4 py-2.5 font-medium text-ink text-sm transition-colors hover:border-accent/60"
              onClick={handleCopy}
              type="button"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-accent" />
                  <span>Kopyalandı</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>E-postayı Kopyala</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3 border-line border-t pt-6 sm:grid-cols-2 lg:grid-cols-4">
          <a
            className="flex items-center gap-2.5 rounded-lg border border-line bg-elevated/50 px-3.5 py-2.5 text-ink-secondary text-sm transition-colors hover:border-line-strong hover:text-ink"
            href={`mailto:${PROFILE.email}`}
          >
            <Mail className="h-4 w-4 shrink-0 text-accent" />
            <span className="truncate">{PROFILE.email}</span>
          </a>
          <a
            className="flex items-center gap-2.5 rounded-lg border border-line bg-elevated/50 px-3.5 py-2.5 text-ink-secondary text-sm transition-colors hover:border-line-strong hover:text-ink"
            href={PROFILE.phoneHref}
          >
            <Phone className="h-4 w-4 shrink-0 text-accent" />
            <span>{PROFILE.phone}</span>
          </a>
          <a
            className="flex items-center gap-2.5 rounded-lg border border-line bg-elevated/50 px-3.5 py-2.5 text-ink-secondary text-sm transition-colors hover:border-line-strong hover:text-ink"
            href={PROFILE.linkedin}
            rel="noopener noreferrer"
            target="_blank"
          >
            <Linkedin className="h-4 w-4 shrink-0 text-accent" />
            <span>linkedin.com/in/ilkerozgedik</span>
          </a>
          <a
            className="flex items-center gap-2.5 rounded-lg border border-line bg-elevated/50 px-3.5 py-2.5 text-ink-secondary text-sm transition-colors hover:border-line-strong hover:text-ink"
            href={PROFILE.github}
            rel="noopener noreferrer"
            target="_blank"
          >
            <Github className="h-4 w-4 shrink-0 text-accent" />
            <span>github.com/ilkerozgedik</span>
          </a>
        </div>
      </div>

      <div className="mt-8 flex flex-col items-center justify-between gap-3 text-ink-muted text-xs sm:flex-row">
        <p>
          © {new Date().getFullYear()} {PROFILE.name}. Tüm hakları saklıdır.
        </p>
        <a
          className="inline-flex items-center gap-1.5 text-ink-secondary transition-colors hover:text-ink"
          download="ilker-ozgedik-cv.pdf"
          href={PROFILE.cvPath}
        >
          <Download className="h-3.5 w-3.5" />
          <span>Güncel Özgeçmiş (PDF)</span>
        </a>
      </div>
    </footer>
  );
}
