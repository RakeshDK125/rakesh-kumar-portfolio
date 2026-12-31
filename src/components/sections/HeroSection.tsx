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
        className="editorial-grid pointer-events-none absolute inset-0 opacity-75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(96,165,250,0.12),transparent_60%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[var(--bg-primary)]/35 to-[var(--bg-primary)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-10 pb-14 sm:px-6 sm:pt-14 sm:pb-20 lg:px-8 lg:pt-16 lg:pb-24">
        {/* Commanding Masthead Name */}
        <HeroEntrance className="text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/90 px-4 py-1.5 text-xs font-medium text-[var(--text-secondary)] shadow-xs">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[var(--accent-secondary)]"
            />
            <span>
              {profile.programme} — {profile.universityShort}
            </span>
          </div>

          <h1
            id="hero-heading"
            className="mt-5 font-serif text-[clamp(2.5rem,7.2vw,5.4rem)] leading-[1.03] font-bold tracking-tight text-[var(--text-primary)]"
          >
            Rakesh Kumar{" "}
            <span className="italic text-[var(--accent-primary)]">K</span>
          </h1>
        </HeroEntrance>

        {/* Balanced Split Stage */}
        <div className="mt-10 grid grid-cols-1 items-center gap-12 sm:mt-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <HeroEntrance>
              <p className="font-mono text-xs font-medium tracking-[0.14em] text-[var(--accent-secondary)] uppercase">
                {profile.university}
              </p>

              <p className="mt-3 font-serif text-3xl leading-[1.12] font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem]">
                Engineering{" "}
                <span className="italic text-[var(--accent-primary)]">
                  Intelligence.
                </span>{" "}
                Transforming Data into{" "}
                <span className="italic text-[var(--accent-primary)]">
                  Impact.
                </span>
              </p>

              <p className="mt-4 font-mono text-xs leading-relaxed font-medium tracking-wide text-[var(--text-secondary)] sm:text-sm">
                {profile.headline}
              </p>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                {profile.supportingIntro}
              </p>
            </HeroEntrance>

            <HeroEntrance>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="#projects"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[var(--accent-action)] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.97]"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  href="#contact"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-6 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] active:scale-[0.97]"
                >
                  <span>Contact Me</span>
                </Link>

                {resumeConfig.available ? (
                  <>
                    <a
                      href={resumeConfig.filePath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] active:scale-[0.97]"
                    >
                      <FileText className="h-4 w-4" aria-hidden="true" />
                      <span>View Résumé</span>
                    </a>
                    <a
                      href={resumeConfig.filePath}
                      download={resumeConfig.fileName}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] active:scale-[0.97]"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>Download Résumé</span>
                    </a>
                  </>
                ) : null}
              </div>
            </HeroEntrance>

            <HeroEntrance>
              <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-[var(--border-subtle)] pt-6">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile of Rakesh Kumar K"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] active:scale-[0.97]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>

                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile of Rakesh Kumar K"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] active:scale-[0.97]"
                >
                  <LinkedInIcon className="h-4 w-4 text-[var(--accent-primary)]" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={profile.behanceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Behance profile of Rakesh Kumar K"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-medium text-[var(--text-secondary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)] active:scale-[0.97]"
                >
                  <BehanceIcon className="h-4 w-4" />
                  <span>Behance</span>
                </a>

                <a
                  href={profile.emailUri}
                  aria-label={`Email ${profile.email}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-medium text-[var(--text-secondary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)] active:scale-[0.97]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email</span>
                </a>
              </div>
            </HeroEntrance>
          </div>

          <div className="lg:col-span-5">
            <HeroEntrance>
              <div className="relative mx-auto max-w-[400px]">
                {/* Precision architectural frame lines (Midnight Intelligence motif) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 hidden rounded-[28px] border border-dashed border-[var(--accent-primary)]/30 sm:block"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-5 -left-5 hidden h-2.5 w-2.5 rounded-xs border border-[var(--accent-primary)] bg-[var(--bg-primary)] sm:block"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-5 -right-5 hidden h-2.5 w-2.5 rounded-xs border border-[var(--accent-primary)] bg-[var(--bg-primary)] sm:block"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-5 -left-5 hidden h-2.5 w-2.5 rounded-xs border border-[var(--accent-secondary)] bg-[var(--bg-primary)] sm:block"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-5 -bottom-5 hidden h-2.5 w-2.5 rounded-xs border border-[var(--accent-secondary)] bg-[var(--bg-primary)] sm:block"
                />
                <PortraitFrame />
              </div>
            </HeroEntrance>
          </div>
        </div>
      </div>
    </section>
  );
}
