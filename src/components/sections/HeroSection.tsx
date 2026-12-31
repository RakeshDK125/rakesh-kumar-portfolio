import { ArrowRight, Download, FileText, Mail } from "lucide-react";
import Link from "next/link";
import { profile } from "@/content/profile";
import { resumeConfig } from "@/content/resume";
import { HeroEntrance } from "@/components/animations/MotionPrimitives";
import {
  BehanceIcon,
  GitHubIcon,
  LinkedInIcon,
} from "@/components/ui/BrandIcons";
import { PortraitFrame } from "@/components/ui/PortraitFrame";

export function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]"
    >
      <div
        aria-hidden="true"
        className="editorial-grid pointer-events-none absolute inset-0 opacity-65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[var(--bg-primary)]/40 to-[var(--bg-primary)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <HeroEntrance delay={0}>
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)]">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[var(--accent-secondary)]"
                />
                <span>
                  {profile.programme} — {profile.universityShort}
                </span>
              </div>
            </HeroEntrance>

            <HeroEntrance delay={0.05}>
              <h1
                id="hero-heading"
                className="mt-5 font-serif text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.6rem] lg:leading-[1.08]"
              >
                {profile.name}
              </h1>
              <p className="mt-3 text-xl font-medium tracking-tight text-[var(--accent-primary)] sm:text-2xl">
                {profile.heroStatement}
              </p>
            </HeroEntrance>

            <HeroEntrance delay={0.1}>
              <p className="mt-4 font-mono text-xs leading-relaxed font-medium tracking-wide text-[var(--text-secondary)] sm:text-sm">
                {profile.headline}
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                {profile.supportingIntro}
              </p>
            </HeroEntrance>

            <HeroEntrance delay={0.15}>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[var(--accent-action)] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:opacity-95 active:scale-[0.98]"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] active:scale-[0.98]"
                >
                  <span>Contact Me</span>
                </Link>

                {resumeConfig.available ? (
                  <>
                    <a
                      href={resumeConfig.filePath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                    >
                      <FileText className="h-4 w-4" aria-hidden="true" />
                      <span>View Résumé</span>
                    </a>
                    <a
                      href={resumeConfig.filePath}
                      download={resumeConfig.fileName}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>Download Résumé</span>
                    </a>
                  </>
                ) : null}
              </div>
            </HeroEntrance>

            <HeroEntrance delay={0.2}>
              <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-[var(--border-subtle)] pt-6">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile of Rakesh Kumar K"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>

                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile of Rakesh Kumar K"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                >
                  <LinkedInIcon className="h-4 w-4 text-[var(--accent-primary)]" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={profile.behanceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Behance profile of Rakesh Kumar K"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
                >
                  <BehanceIcon className="h-4 w-4" />
                  <span>Behance</span>
                </a>

                <a
                  href={profile.emailUri}
                  aria-label={`Email ${profile.email}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email</span>
                </a>
              </div>
            </HeroEntrance>
          </div>

          <div className="lg:col-span-5">
            <HeroEntrance delay={0.1}>
              <PortraitFrame />
            </HeroEntrance>
          </div>
        </div>
      </div>
    </section>
  );
}
