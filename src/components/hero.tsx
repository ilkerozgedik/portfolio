import {
  Check,
  Copy,
  FileText,
  Github,
  GraduationCap,
  Languages,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { useState } from "react";
import { PROFILE } from "../data/profile";

export function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16"
      id="ust"
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 sm:p-9 lg:col-span-8">
          <div>
            <p className="font-mono text-accent text-sm">{PROFILE.subtitle}</p>
            <h1 className="mt-3 font-bold text-3xl text-ink tracking-tight sm:text-5xl">
              {PROFILE.name}
            </h1>
            <p className="mt-5 max-w-2xl text-base text-ink-secondary leading-relaxed sm:text-lg">
              {PROFILE.summary}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 font-medium text-sm text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
              href={PROFILE.cvPath}
              rel="noopener noreferrer"
              target="_blank"
            >
              <FileText className="h-4 w-4" />
              <span>CV Görüntüle (PDF)</span>
            </a>
            <a
              className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-elevated px-5 py-2.5 font-medium text-ink text-sm transition-colors hover:border-accent/60 hover:text-white"
              href="#iletisim"
            >
              <Mail className="h-4 w-4" />
              <span>İletişime Geç</span>
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-4">
          <div className="rounded-2xl border border-line bg-surface p-6">
            <h2 className="font-semibold text-ink text-sm">Kısa Profil</h2>
            <dl className="mt-4 space-y-3.5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div>
                  <dt className="text-ink-muted text-xs">Konum</dt>
                  <dd className="text-ink">{PROFILE.location}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div>
                  <dt className="text-ink-muted text-xs">Eğitim</dt>
                  <dd className="text-ink">
                    {PROFILE.education.school}, {PROFILE.education.department}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Languages className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div>
                  <dt className="text-ink-muted text-xs">Diller</dt>
                  <dd className="text-ink">Türkçe (Ana dil), İngilizce (C1)</dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-6">
            <h2 className="font-semibold text-ink text-sm">Bağlantılar</h2>
            <div className="mt-4 flex flex-col gap-2">
              <a
                className="flex items-center justify-between rounded-lg border border-line bg-elevated/60 px-3.5 py-2.5 text-ink-secondary text-sm transition-colors hover:border-line-strong hover:text-ink"
                href={PROFILE.github}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="flex items-center gap-2.5">
                  <Github className="h-4 w-4 text-accent" />
                  <span>GitHub</span>
                </span>
                <span className="font-mono text-ink-muted text-xs">
                  /ilkerozgedik
                </span>
              </a>
              <a
                className="flex items-center justify-between rounded-lg border border-line bg-elevated/60 px-3.5 py-2.5 text-ink-secondary text-sm transition-colors hover:border-line-strong hover:text-ink"
                href={PROFILE.linkedin}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="flex items-center gap-2.5">
                  <Linkedin className="h-4 w-4 text-accent" />
                  <span>LinkedIn</span>
                </span>
                <span className="font-mono text-ink-muted text-xs">
                  /in/ilkerozgedik
                </span>
              </a>
              <button
                className="flex items-center justify-between rounded-lg border border-line bg-elevated/60 px-3.5 py-2.5 text-left text-ink-secondary text-sm transition-colors hover:border-line-strong hover:text-ink"
                onClick={handleCopyEmail}
                type="button"
              >
                <span className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-accent" />
                  <span>{PROFILE.email}</span>
                </span>
                {copied ? (
                  <Check className="h-4 w-4 text-accent" />
                ) : (
                  <Copy className="h-4 w-4 text-ink-muted" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
