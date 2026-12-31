import { Briefcase, GraduationCap, Sparkles } from "lucide-react";
import { profile } from "@/content/profile";
import { FadeIn } from "@/components/animations/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            id="about-heading"
            eyebrow="About Me"
            title="Research-Driven Engineering & Applied Intelligence"
          />
        </FadeIn>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <FadeIn className="lg:col-span-7">
            <div className="space-y-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6 sm:p-8">
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base leading-relaxed text-[var(--text-secondary)]"
                >
                  {paragraph}
                </p>
              ))}

              <div className="mt-6 border-t border-[var(--border-subtle)] pt-6">
                <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
                  <Sparkles
                    className="h-4 w-4 text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                  <span>Core Professional Interests</span>
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {profile.interests.map((interest) => (
                    <li
                      key={interest}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                    >
                      {interest}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.08} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between gap-5">
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--bg-elevated)] text-[var(--accent-primary)]">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] font-medium tracking-wider text-[var(--accent-primary)] uppercase">
                      Academic Profile
                    </p>
                    <h3 className="text-base font-semibold text-[var(--text-primary)]">
                      {profile.programme}
                    </h3>
                  </div>
                </div>

                <dl className="mt-5 space-y-3 border-t border-[var(--border-subtle)] pt-4 text-sm">
                  <div className="flex flex-col gap-0.5">
                    <dt className="text-xs text-[var(--text-secondary)]">
                      Institution
                    </dt>
                    <dd className="font-medium text-[var(--text-primary)]">
                      {profile.university}
                    </dd>
                  </div>

                  {profile.academicPeriod.confirmed ? (
                    <div className="flex flex-col gap-0.5">
                      <dt className="text-xs text-[var(--text-secondary)]">
                        Academic Period
                      </dt>
                      <dd className="font-medium text-[var(--text-primary)]">
                        {profile.academicPeriod.value}
                      </dd>
                    </div>
                  ) : null}

                  {profile.expectedGraduation.confirmed ? (
                    <div className="flex flex-col gap-0.5">
                      <dt className="text-xs text-[var(--text-secondary)]">
                        Expected Graduation
                      </dt>
                      <dd className="font-medium text-[var(--text-primary)]">
                        {profile.expectedGraduation.value}
                      </dd>
                    </div>
                  ) : null}

                  {profile.cgpa.confirmed ? (
                    <div className="flex flex-col gap-0.5">
                      <dt className="text-xs text-[var(--text-secondary)]">
                        CGPA
                      </dt>
                      <dd className="font-mono font-semibold text-[var(--accent-secondary)]">
                        {profile.cgpa.value}
                      </dd>
                    </div>
                  ) : null}
                </dl>
              </div>

              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--bg-elevated)] text-[var(--accent-secondary)]">
                    <Briefcase className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] font-medium tracking-wider text-[var(--accent-secondary)] uppercase">
                      Availability
                    </p>
                    <h3 className="text-base font-semibold text-[var(--text-primary)]">
                      Target Opportunities
                    </h3>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {profile.availability}
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
