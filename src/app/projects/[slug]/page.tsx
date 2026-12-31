import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Info,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectVisualDiagram } from "@/components/projects/ProjectVisualDiagram";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { projects } from "@/content/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.title,
    description: project.shortDescription,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index]!;
  const previousProject = projects[(index - 1 + projects.length) % projects.length]!;
  const nextProject = projects[(index + 1) % projects.length]!;
  const relatedProjects = projects
    .filter((item) => item.slug !== project.slug)
    .slice(0, 2);

  return (
    <div className="bg-[var(--bg-primary)] py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/#projects"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to All Projects</span>
          </Link>

          <span className="rounded-full border border-[var(--accent-primary)]/30 bg-[var(--bg-secondary)] px-3.5 py-1.5 font-mono text-xs font-medium text-[var(--accent-primary)]">
            {project.category}
          </span>
        </div>

        <header className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 sm:p-8">
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            {project.title}
          </h1>
          {project.subtitle ? (
            <p className="mt-1.5 text-base font-medium text-[var(--accent-secondary)]">
              {project.subtitle}
            </p>
          ) : null}
          {project.fullTitle && project.fullTitle !== project.title ? (
            <p className="mt-2 text-sm font-medium text-[var(--text-secondary)]">
              {project.fullTitle}
            </p>
          ) : null}

          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            {project.overview}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)]">
              <Clock
                className="h-3.5 w-3.5 text-[var(--accent-primary)]"
                aria-hidden="true"
              />
              <span>Status: {project.status}</span>
            </span>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.repositoryUrl ? (
              <a
                href={project.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent-action)] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-95"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>View Repository</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}

            {project.isResearchFlagship ? (
              <Link
                href="/research"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
              >
                <span>Full Research Overview</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            ) : null}
          </div>
        </header>

        <div className="mt-8 space-y-6">
          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-[var(--text-primary)]">
              Key Capabilities & Contribution
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.keyCapabilities.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-secondary)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 border-t border-[var(--border-subtle)] pt-5">
              <p className="text-xs font-semibold tracking-wider text-[var(--accent-primary)] uppercase">
                Role & Contribution
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.contribution}
              </p>
            </div>
          </section>

          {project.detailBlocks && project.detailBlocks.length > 0 ? (
            <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {project.detailBlocks.map((block) => (
                <div
                  key={block.heading}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5"
                >
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    {block.heading}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {block.content}
                  </p>
                </div>
              ))}
            </section>
          ) : null}

          {project.implementedFeatures || project.plannedFeatures ? (
            <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {project.implementedFeatures ? (
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6">
                  <h2 className="text-base font-semibold text-[var(--text-primary)]">
                    Implemented Features
                  </h2>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {project.implementedFeatures.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {project.plannedFeatures ? (
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6">
                  <h2 className="text-base font-semibold text-[var(--text-primary)]">
                    Planned & Future Extensions
                  </h2>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {project.plannedFeatures.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </section>
          ) : null}

          {project.visuals[0] ? (
            <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 sm:p-8">
              <h2 className="mb-4 text-xl font-semibold text-[var(--text-primary)]">
                System Architecture
              </h2>
              <ProjectVisualDiagram
                slug={project.slug}
                visual={project.visuals[0]}
              />
              <ul className="mt-5 space-y-2 border-t border-[var(--border-subtle)] pt-5 text-sm text-[var(--text-secondary)]">
                {project.architectureSummary.map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">
              Verified Technologies
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)]"
                >
                  {tech}
                </li>
              ))}
            </ul>

            {project.evaluationNote ? (
              <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                <span className="font-semibold text-[var(--text-primary)]">
                  Evaluation Environment:{" "}
                </span>
                {project.evaluationNote}
              </div>
            ) : null}

            {project.disclaimer ? (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <span>{project.disclaimer}</span>
              </div>
            ) : null}
          </section>

          <nav
            aria-label="Project sequence navigation"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            <Link
              href={`/projects/${previousProject.slug}`}
              className="flex min-h-[64px] items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 transition-colors hover:border-[var(--accent-primary)]"
            >
              <ArrowLeft
                className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="font-mono text-[11px] text-[var(--text-secondary)] uppercase">
                  Previous Project
                </p>
                <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                  {previousProject.title}
                </p>
              </div>
            </Link>

            <Link
              href={`/projects/${nextProject.slug}`}
              className="flex min-h-[64px] items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 text-right transition-colors hover:border-[var(--accent-primary)]"
            >
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[11px] text-[var(--text-secondary)] uppercase">
                  Next Project
                </p>
                <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                  {nextProject.title}
                </p>
              </div>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                aria-hidden="true"
              />
            </Link>
          </nav>

          <section aria-labelledby="related-projects-heading" className="pt-2">
            <h2
              id="related-projects-heading"
              className="mb-4 text-lg font-semibold text-[var(--text-primary)]"
            >
              Related Projects
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {relatedProjects.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/projects/${rel.slug}`}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 transition-colors hover:border-[var(--accent-primary)]"
                >
                  <p className="font-mono text-[11px] text-[var(--accent-primary)]">
                    {rel.category}
                  </p>
                  <p className="mt-1.5 text-base font-semibold text-[var(--text-primary)]">
                    {rel.title}
                  </p>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {rel.shortDescription}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
