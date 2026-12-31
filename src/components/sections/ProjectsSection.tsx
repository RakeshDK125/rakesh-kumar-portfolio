"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { projects } from "@/content/projects";
import type { ProjectCategory } from "@/types/portfolio";
import { FadeIn } from "@/components/animations/MotionPrimitives";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { SectionHeading } from "@/components/ui/SectionHeading";

const FILTER_CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Research & Innovation",
  "Data Engineering",
  "Artificial Intelligence",
  "Data Science & Analytics",
  "Blockchain Technology",
  "Intelligent Systems & GPU Monitoring",
];

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");

  const filteredProjects = useMemo(() => {
    const featured = projects.filter((p) => p.featured);
    if (selectedCategory === "All") return featured;
    return featured.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            id="projects-heading"
            eyebrow="Selected Projects"
            title="Engineering & Research Portfolio"
            description="Six verified projects spanning adaptive digital twins, streaming log anomaly detection, healthcare AI, HR analytics, blockchain authentication, and multi-agent GPU observability."
          />
        </FadeIn>

        <div
          role="group"
          aria-label="Filter projects by category"
          className="mb-8 flex flex-wrap gap-2"
        >
          {FILTER_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={active}
                className={`inline-flex min-h-[44px] items-center rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors ${
                  active
                    ? "border-[var(--accent-action)] bg-[var(--accent-action)] text-white"
                    : "border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <FadeIn key={project.slug} delay={Math.min(index * 0.04, 0.2)}>
              <article className="group flex h-full flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]/60 hover:shadow-md">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-block rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--accent-primary)]">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="hover:text-[var(--accent-primary)]"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  {project.subtitle ? (
                    <p className="mt-1 text-xs font-medium text-[var(--accent-secondary)]">
                      {project.subtitle}
                    </p>
                  ) : null}

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="mt-5">
                  <ul
                    aria-label={`Technologies used in ${project.title}`}
                    className="flex flex-wrap gap-1.5"
                  >
                    {project.technologies.slice(0, 5).map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md bg-[var(--bg-elevated)] px-2 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-4">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--accent-action)] hover:text-white"
                    >
                      <span>Project Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Live demo for ${project.title}`}
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[var(--accent-action)] px-3.5 py-2 text-xs font-semibold text-white transition-all hover:opacity-95 active:scale-[0.98]"
                      >
                        <span>Live</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}

                    {project.repositoryUrl ? (
                      <a
                        href={project.repositoryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Code repository for ${project.title} on GitHub`}
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>Code</span>
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
