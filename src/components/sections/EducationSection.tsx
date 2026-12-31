import { Award, ExternalLink, GraduationCap, MapPin } from "lucide-react";
import { certifications, educationEntries } from "@/content/education";
import { FadeIn } from "@/components/animations/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function EducationSection() {
  const verifiedCertifications = certifications.filter((c) => c.verified);

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            id="education-heading"
            eyebrow="Academic Foundation"
            title="Education & Academic Background"
          />
        </FadeIn>

        <div className="space-y-6">
          {educationEntries.map((entry) => (
            <FadeIn key={entry.id}>
              <article className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-elevated)] text-[var(--accent-primary)]">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-[var(--text-primary)] sm:text-xl">
                        {entry.degree}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[var(--accent-primary)]">
                        {entry.institution}
                      </p>
                      <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{entry.location}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {entry.period.confirmed ? (
                      <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)]">
                        {entry.period.value}
                      </span>
                    ) : null}
                    {entry.expectedGraduation.confirmed ? (
                      <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-secondary)]">
                        Class of {entry.expectedGraduation.value}
                      </span>
                    ) : null}
                    {entry.cgpa.confirmed ? (
                      <span className="rounded-lg border border-[var(--accent-secondary)]/40 bg-[var(--bg-elevated)] px-3 py-1.5 font-mono text-xs font-semibold text-[var(--accent-secondary)]">
                        CGPA: {entry.cgpa.value}
                      </span>
                    ) : null}
                  </div>
                </div>

                <ul className="mt-5 space-y-2 border-t border-[var(--border-subtle)] pt-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {entry.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </FadeIn>
          ))}
        </div>

        {verifiedCertifications.length > 0 ? (
          <FadeIn delay={0.08} className="mt-10">
            <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-[var(--text-primary)]">
              <Award
                className="h-5 w-5 text-[var(--accent-primary)]"
                aria-hidden="true"
              />
              <span>Verified Certifications</span>
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {verifiedCertifications.map((cert) => (
                <article
                  key={cert.id}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5"
                >
                  <p className="text-base font-semibold text-[var(--text-primary)]">
                    {cert.title}
                  </p>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {cert.issuer} · {cert.issuedDate}
                  </p>
                  {cert.credentialId ? (
                    <p className="mt-2 font-mono text-xs text-[var(--text-secondary)]">
                      Credential ID: {cert.credentialId}
                    </p>
                  ) : null}
                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium text-[var(--accent-primary)] hover:underline"
                    >
                      <span>Verify Credential</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </article>
              ))}
            </div>
          </FadeIn>
        ) : null}
      </div>
    </section>
  );
}
