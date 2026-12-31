import { ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { FadeIn } from "@/components/animations/MotionPrimitives";
import {
  BehanceIcon,
  GitHubIcon,
  LinkedInIcon,
} from "@/components/ui/BrandIcons";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PROFILES = [
  {
    id: "github",
    title: "GitHub",
    handle: "@RakeshDK125",
    description:
      "Source code, research frameworks, reproducible pipelines, and engineering prototypes.",
    cta: "View GitHub Profile",
    href: profile.githubUrl,
    Icon: GitHubIcon,
  },
  {
    id: "linkedin",
    title: "LinkedIn",
    handle: "Rakesh Kumar K",
    description:
      "Academic background, professional updates, and direct recruiter networking.",
    cta: "View LinkedIn Profile",
    href: profile.linkedinUrl,
    Icon: LinkedInIcon,
  },
  {
    id: "behance",
    title: "Behance",
    handle: "rakeshkumark5",
    description:
      "Supplementary visual showcase platform for design artifacts and interface studies.",
    cta: "View Behance Profile",
    href: profile.behanceUrl,
    Icon: BehanceIcon,
  },
];

export function ProfilesSection() {
  return (
    <section
      aria-labelledby="profiles-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            id="profiles-heading"
            eyebrow="Professional Profiles"
            title="Verified External Platforms"
          />
        </FadeIn>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {PROFILES.map(({ id, title, handle, description, cta, href, Icon }, idx) => (
            <FadeIn key={id} delay={idx * 0.05}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6 transition-all hover:-translate-y-0.5 hover:border-[var(--accent-primary)]/60 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--bg-elevated)] text-[var(--accent-primary)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 text-[var(--text-secondary)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-[var(--text-primary)]">
                    {title}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-[var(--accent-secondary)]">
                    {handle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {description}
                  </p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)]">
                  {cta}
                </span>
              </a>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
