import { ExternalLink, Github, Lock } from "lucide-react";
import { useState } from "react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
} from "../data/projects";

export function ProjectsSection() {
  const [selected, setSelected] = useState<ProjectCategory>("Tümü");

  const filtered =
    selected === "Tümü"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selected);

  return (
    <section
      className="mx-auto max-w-6xl border-line border-t px-4 py-14 sm:px-6"
      id="projeler"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-bold text-2xl text-ink tracking-tight sm:text-3xl">
            Projeler
          </h2>
          <p className="mt-2 max-w-xl text-ink-secondary text-sm sm:text-base">
            Sistem programlama, web uygulamaları ve otomasyon alanlarında
            geliştirdiğim seçili açık kaynak ve özel çalışmalar.
          </p>
        </div>

        <div
          aria-label="Proje kategorileri"
          className="flex flex-wrap gap-2"
          role="tablist"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = selected === category;
            return (
              <button
                aria-selected={active}
                className={`rounded-lg px-3.5 py-1.5 font-medium text-sm transition-colors ${
                  active
                    ? "bg-accent text-white"
                    : "border border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink"
                }`}
                key={category}
                onClick={() => setSelected(category)}
                role="tab"
                type="button"
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <article
            className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-line-strong"
            key={project.id}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-accent text-xs">
                  {project.category}
                </span>
                {project.visibility === "private" ? (
                  <span className="inline-flex items-center gap-1 rounded-md border border-line bg-elevated px-2 py-0.5 text-ink-muted text-xs">
                    <Lock className="h-3 w-3" />
                    Özel Repo
                  </span>
                ) : (
                  <span className="rounded-md bg-accent-soft px-2 py-0.5 text-accent text-xs">
                    Açık Kaynak
                  </span>
                )}
              </div>

              <h3 className="mt-3 font-semibold text-ink text-lg">
                {project.title}
              </h3>
              <p className="mt-2 text-ink-secondary text-sm leading-relaxed">
                {project.summary}
              </p>
            </div>

            <div className="mt-6">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    className="rounded-md border border-line bg-elevated/70 px-2.5 py-1 font-mono text-ink-secondary text-xs"
                    key={tech}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {(project.liveUrl || project.repoUrl) && (
                <div className="mt-4 flex flex-wrap items-center gap-4 border-line border-t pt-4 text-sm">
                  {project.liveUrl && (
                    <a
                      className="inline-flex items-center gap-1.5 font-medium text-accent transition-colors hover:text-accent-hover"
                      href={project.liveUrl}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Canlı Demo</span>
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      className="inline-flex items-center gap-1.5 text-ink-secondary transition-colors hover:text-ink"
                      href={project.repoUrl}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>Kaynak Kod</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
