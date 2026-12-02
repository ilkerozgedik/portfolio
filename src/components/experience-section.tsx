import { Briefcase, GraduationCap } from "lucide-react";
import { EXPERIENCES, PROFILE } from "../data/profile";

export function ExperienceSection() {
  return (
    <section
      className="mx-auto max-w-6xl border-line border-t px-4 py-14 sm:px-6"
      id="deneyim"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="flex items-center gap-2.5">
            <Briefcase className="h-5 w-5 text-accent" />
            <h2 className="font-bold text-2xl text-ink tracking-tight sm:text-3xl">
              Deneyim
            </h2>
          </div>

          <div className="mt-8 space-y-4">
            {EXPERIENCES.map((item) => (
              <article
                className="rounded-2xl border border-line bg-surface p-6"
                key={item.id}
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                  <div>
                    <h3 className="font-semibold text-ink text-lg">
                      {item.role}
                    </h3>
                    {item.organization && (
                      <p className="mt-0.5 text-ink-secondary text-sm">
                        {item.organization}
                        {item.location ? `, ${item.location}` : ""}
                      </p>
                    )}
                  </div>
                  <span className="shrink-0 font-mono text-ink-muted text-xs">
                    {item.period}
                  </span>
                </div>

                <ul className="mt-4 space-y-2 text-ink-secondary text-sm leading-relaxed">
                  {item.highlights.map((point) => (
                    <li className="flex gap-2.5" key={point}>
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4">
          <div className="flex items-center gap-2.5">
            <GraduationCap className="h-5 w-5 text-accent" />
            <h2 className="font-bold text-2xl text-ink tracking-tight sm:text-3xl">
              Eğitim
            </h2>
          </div>

          <div className="mt-8 rounded-2xl border border-line bg-surface p-6">
            <span className="font-mono text-ink-muted text-xs">
              {PROFILE.education.period}
            </span>
            <h3 className="mt-2 font-semibold text-ink text-lg">
              {PROFILE.education.school}
            </h3>
            <p className="mt-1 text-ink-secondary text-sm">
              {PROFILE.education.faculty}
            </p>
            <p className="mt-1 font-medium text-accent text-sm">
              {PROFILE.education.department}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
