import { ArrowUpRight, Calendar, GitFork, Star } from "lucide-react";
import Link from "next/link";
import { profile } from "@/content/profile";
import { formatRepoUpdatedDate } from "@/lib/github";
import type { GitHubRepoSummary } from "@/types/portfolio";
import { FadeIn } from "@/components/animations/MotionPrimitives";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function GitHubSection({
  repositories,
  source,
}: {
  repositories: GitHubRepoSummary[];
  source: "live" | "fallback";
}) {
  return (
    <section
      id="open-source"
      aria-labelledby="github-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <FadeIn>
            <SectionHeading
              id="github-heading"
              eyebrow="GitHub & Open Source"
              title="Public Repositories & Code Artifacts"
              description="Selected public repositories from @RakeshDK125 mapped directly to featured research and engineering projects."
            />
          </FadeIn>

          <FadeIn className="mb-10">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent-action)] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-95"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>View GitHub Profile</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </FadeIn>
        </div>

        <div
          className={`grid grid-cols-1 gap-5 ${
            repositories.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
          }`}
        >
          {repositories.map((repo, idx) => (
            <FadeIn key={repo.name} delay={idx * 0.05}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6 transition-colors hover:border-[var(--accent-primary)]/50">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent-primary)]">
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>{repo.language || "Repository"}</span>
                    </span>
                    <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                      {source === "live" ? "Live GitHub" : "Verified Cache"}
                    </span>
                  </div>

                  <h3 className="mt-3 break-words text-base font-semibold text-[var(--text-primary)]">
                    {repo.mappedProjectTitle || repo.name}
                  </h3>
                  <p className="mt-1 break-all font-mono text-[11px] text-[var(--text-secondary)]">
                    {repo.name}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {repo.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
                  <div className="mb-4 flex flex-wrap items-center gap-4 text-xs text-[var(--text-secondary)]">
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{repo.stars}</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{repo.forks}</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{formatRepoUpdatedDate(repo.updatedAt)}</span>
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={repo.htmlUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                    >
                      <span>View Repository</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    {repo.mappedProjectSlug ? (
                      <Link
                        href={`/projects/${repo.mappedProjectSlug}`}
                        className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary)]"
                      >
                        Details
                      </Link>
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
