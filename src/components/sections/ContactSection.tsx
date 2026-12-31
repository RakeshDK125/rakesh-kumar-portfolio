import { ArrowUpRight, Download, FileText, Mail, Phone } from "lucide-react";
import { profile } from "@/content/profile";
import { resumeConfig } from "@/content/resume";
import { FadeIn } from "@/components/animations/MotionPrimitives";
import {
  BehanceIcon,
  GitHubIcon,
  LinkedInIcon,
} from "@/components/ui/BrandIcons";
import { CopyButton } from "@/components/ui/CopyButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactFormClient } from "./ContactFormClient";

export function ContactSection({
  contactFormEnabled,
}: {
  contactFormEnabled: boolean;
}) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[var(--bg-primary)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            id="contact-heading"
            eyebrow="Contact"
            title="Let's Build Something Meaningful."
            description="Open to internships, research collaborations and professional opportunities in AI, Machine Learning, Data Science, Data Engineering and Software Development."
          />
        </FadeIn>

        <div
          className={`grid grid-cols-1 gap-8 ${
            contactFormEnabled ? "lg:grid-cols-12" : "lg:grid-cols-12"
          }`}
        >
          <FadeIn
            className={contactFormEnabled ? "lg:col-span-5" : "lg:col-span-12"}
          >
            <div
              className={`grid grid-cols-1 gap-4 ${
                contactFormEnabled ? "" : "md:grid-cols-2"
              }`}
            >
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] font-medium tracking-wider text-[var(--accent-primary)] uppercase">
                      Email
                    </p>
                    <a
                      href={profile.emailUri}
                      className="mt-1.5 inline-flex min-h-[44px] items-center gap-2 break-all text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent-primary)] sm:text-base"
                    >
                      <Mail
                        className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                        aria-hidden="true"
                      />
                      <span>{profile.email}</span>
                    </a>
                  </div>
                  <CopyButton value={profile.email} label="Email address" />
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] font-medium tracking-wider text-[var(--accent-secondary)] uppercase">
                      Phone
                    </p>
                    <a
                      href={profile.phoneUri}
                      className="mt-1.5 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent-primary)] sm:text-base"
                    >
                      <Phone
                        className="h-4 w-4 shrink-0 text-[var(--accent-secondary)]"
                        aria-hidden="true"
                      />
                      <span>{profile.phone}</span>
                    </a>
                  </div>
                  <CopyButton value={profile.phone} label="Phone number" />
                </div>
              </div>

              <div
                className={`rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 ${
                  contactFormEnabled ? "" : "md:col-span-2"
                }`}
              >
                <p className="font-mono text-[11px] font-medium tracking-wider text-[var(--text-secondary)] uppercase">
                  Connect Directly
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent-action)] px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-95"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    <span>Connect on LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>

                  <a
                    href={profile.behanceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                  >
                    <BehanceIcon className="h-4 w-4" />
                    <span>Behance</span>
                  </a>

                  {resumeConfig.available ? (
                    <>
                      <a
                        href={resumeConfig.filePath}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
                      >
                        <FileText className="h-4 w-4" aria-hidden="true" />
                        <span>View Résumé</span>
                      </a>
                      <a
                        href={resumeConfig.filePath}
                        download={resumeConfig.fileName}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>Download Résumé</span>
                      </a>
                    </>
                  ) : null}
                </div>
              </div>
            </div>
          </FadeIn>

          {contactFormEnabled ? (
            <FadeIn delay={0.08} className="lg:col-span-7">
              <ContactFormClient />
            </FadeIn>
          ) : null}
        </div>
      </div>
    </section>
  );
}
