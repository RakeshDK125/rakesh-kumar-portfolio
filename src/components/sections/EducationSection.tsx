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
            <h3 className="mb-4 flex items-center gap-2 font-serif text-xl font-bold text-[var(--text-primary)]">
              <Award
                className="h-5 w-5 text-[var(--accent-primary)]"
                aria-hidden="true"
              />
              <span>Verified Certifications</span>
            </h3>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {verifiedCertifications.map((cert) => (
                <article
                  key={cert.id}
                  className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]/60 hover:shadow-md"
                >
                  <div>
                    <p className="font-mono text-[11px] font-medium text-[var(--accent-secondary)]">
                      {cert.issuedDate}
                    </p>
                    <h4 className="mt-2 text-base font-semibold leading-snug text-[var(--text-primary)]">
                      {cert.title}
                    </h4>
                    <p className="mt-1.5 text-xs font-medium text-[var(--accent-primary)]">
                      {cert.issuer}
                    </p>
                    {cert.summary ? (
                      <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {cert.summary}
                      </p>
                    ) : null}
                  </div>

                  <div className="mt-4 border-t border-[var(--border-subtle)] pt-4">
                    {cert.tags && cert.tags.length > 0 ? (
                      <ul className="mb-3 flex flex-wrap gap-1.5">
                        {cert.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-md bg-[var(--bg-elevated)] px-2 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {cert.credentialId ? (
                      <p className="mb-3 break-all font-mono text-[11px] text-[var(--text-secondary)]">
                        Credential: {cert.credentialId}
                      </p>
                    ) : null}

                    {cert.credentialUrl ? (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${
                          cert.credentialUrl.startsWith("/documents/")
                            ? "View Certificate"
                            : "Verify Credential"
                        } for ${cert.title}`}
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] active:scale-[0.98]"
                      >
                        <span>
                          {cert.credentialUrl.startsWith("/documents/")
                            ? "View Certificate"
                            : "Verify Credential"}
                        </span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </FadeIn>
        ) : null}
      </div>
    </section>
  );
}
