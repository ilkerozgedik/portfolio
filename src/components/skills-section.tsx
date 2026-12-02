import { Award, ExternalLink, Layers, UserCheck } from "lucide-react";
import { CERTIFICATES, PROFILE, SKILL_GROUPS } from "../data/profile";

export function SkillsSection() {
  return (
    <>
      <section
        className="mx-auto max-w-6xl border-line border-t px-4 py-14 sm:px-6"
        id="yetkinlikler"
      >
        <div className="flex items-center gap-2.5">
          <Layers className="h-5 w-5 text-accent" />
          <h2 className="font-bold text-2xl text-ink tracking-tight sm:text-3xl">
            Yetkinlikler
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {SKILL_GROUPS.map((group) => (
            <div
              className="rounded-2xl border border-line bg-surface p-6"
              key={group.id}
            >
              <h3 className="font-semibold text-base text-ink">
                {group.title}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    className="rounded-lg border border-line bg-elevated px-3 py-1.5 text-ink-secondary text-sm"
                    key={skill}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        className="mx-auto max-w-6xl border-line border-t px-4 py-14 sm:px-6"
        id="sertifikalar"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5">
              <Award className="h-5 w-5 text-accent" />
              <h2 className="font-bold text-2xl text-ink tracking-tight sm:text-3xl">
                Sertifikalar
              </h2>
            </div>

            <div className="mt-6 space-y-3">
              {CERTIFICATES.map((cert) => (
                <div
                  className="flex flex-col justify-between gap-1 rounded-xl border border-line bg-surface px-5 py-4 sm:flex-row sm:items-center"
                  key={cert.id}
                >
                  <span className="font-medium text-ink text-sm sm:text-base">
                    {cert.title}
                  </span>
                  <span className="font-mono text-accent text-xs">
                    {cert.issuer}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <UserCheck className="h-5 w-5 text-accent" />
              <h2 className="font-bold text-2xl text-ink tracking-tight sm:text-3xl">
                Referans
              </h2>
            </div>

            <div className="mt-6 rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold text-ink text-lg">
                {PROFILE.reference.name}
              </h3>
              <p className="mt-1 text-ink-secondary text-sm">
                {PROFILE.reference.title}
              </p>
              <p className="mt-0.5 text-ink-muted text-sm">
                {PROFILE.reference.company}
              </p>
              <a
                className="mt-4 inline-flex items-center gap-1.5 font-medium text-accent text-sm transition-colors hover:text-accent-hover"
                href={PROFILE.reference.linkedin}
                rel="noopener noreferrer"
                target="_blank"
              >
                <ExternalLink className="h-4 w-4" />
                <span>LinkedIn Profili</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
