import { ArrowRight, BookOpen } from "lucide-react";
import Link from "next/link";
import { adaptiveDigitalTwinResearch } from "@/content/research";
import { FadeIn } from "@/components/animations/MotionPrimitives";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ResearchSection() {
  const research = adaptiveDigitalTwinResearch;

  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            id="research-heading"
            eyebrow="Featured Research"
            title="Adaptive Digital Twin & Intelligent Systems"
            description="Investigating data-driven digital twin architectures that monitor regime shifts and deliver structured decision support."
          />
        </FadeIn>

        <FadeIn delay={0.05}>
          <article className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 shadow-xs sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-primary)]/30 bg-[var(--bg-elevated)] px-3 py-1 font-mono text-xs font-medium text-[var(--accent-primary)]">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{research.category}</span>
              </span>

              {research.journal.confirmed && research.manuscriptStatus.confirmed ? (
                <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]">
                  {research.journal.value} · {research.manuscriptStatus.value}
                </span>
              ) : null}
            </div>

            <h3 className="mt-4 text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
              {research.title}
            </h3>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
              {research.shortDescription}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {research.architecturePillars.map((pillar, index) => (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4"
                >
                  <span className="font-mono text-[11px] font-semibold text-[var(--accent-secondary)]">
                    0{index + 1}
                  </span>
                  <h4 className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                    {pillar.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/research"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent-action)] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-95"
              >
                <span>Explore Research Overview</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href={research.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>View Research Repository</span>
              </a>
            </div>
          </article>
        </FadeIn>
      </div>
    </section>
  );
}
