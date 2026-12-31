import { ArrowLeft, ArrowUpRight, BookOpen, Layers } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { ProjectVisualDiagram } from "@/components/projects/ProjectVisualDiagram";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { projects } from "@/content/projects";
import { adaptiveDigitalTwinResearch } from "@/content/research";

export const metadata: Metadata = {
  title: "Adaptive Digital Twin Research",
  description: adaptiveDigitalTwinResearch.shortDescription,
  alternates: {
    canonical: "/research",
  },
};

export default function ResearchPage() {
  const research = adaptiveDigitalTwinResearch;
  const project = projects.find((p) => p.slug === research.slug);

  return (
    <div className="bg-[var(--bg-primary)] py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/#research"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-primary)]/30 bg-[var(--bg-secondary)] px-3.5 py-1.5 font-mono text-xs font-medium text-[var(--accent-primary)]">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{research.category}</span>
          </span>
        </div>

        <header className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 sm:p-8">
          <h1 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            {research.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {research.shortDescription}
          </p>

          {research.journal.confirmed && research.manuscriptStatus.confirmed ? (
            <div className="mt-5 inline-flex flex-wrap items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2 text-xs font-medium text-[var(--text-primary)]">
              <span>{research.journal.value}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[var(--accent-secondary)]">
                {research.manuscriptStatus.value}
              </span>
            </div>
          ) : null}

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={research.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent-action)] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-95"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>View Framework Repository</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <Link
              href={`/projects/${research.slug}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
            >
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span>View Project Detail Card</span>
            </Link>
          </div>
        </header>

        <div className="mt-8 space-y-6">
          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-[var(--text-primary)]">
              Research Overview & Objective
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {research.overview}
            </p>
            <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4">
              <p className="font-mono text-xs font-semibold tracking-wider text-[var(--accent-secondary)] uppercase">
                Primary Objective
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                {research.objective}
              </p>
            </div>
          </section>

          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-[var(--text-primary)]">
              Methodology & Research Contribution
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {research.methodology.map((step) => (
                <li key={step} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                  />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 border-t border-[var(--border-subtle)] pt-5">
              <p className="text-sm font-medium text-[var(--text-primary)]">
                Contribution Summary
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {research.contribution}
              </p>
            </div>
          </section>

          {project?.visuals[0] ? (
            <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 sm:p-8">
              <h2 className="mb-4 text-xl font-semibold text-[var(--text-primary)]">
                Approved System Architecture
              </h2>
              <ProjectVisualDiagram
                slug={project.slug}
                visual={project.visuals[0]}
              />
            </section>
          ) : null}
        </div>
      </div>
    </div>
  );
}
