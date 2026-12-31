import { Download, Mail, Phone } from "lucide-react";
import Link from "next/link";
import { profile } from "@/content/profile";
import { resumeConfig } from "@/content/resume";
import {
  BehanceIcon,
  GitHubIcon,
  LinkedInIcon,
} from "@/components/ui/BrandIcons";
import { RkMonogram } from "@/components/ui/RkMonogram";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-md">
            <div className="flex items-center gap-2.5">
              <RkMonogram className="h-8 w-8 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  {profile.name}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {profile.programme} — {profile.universityShort}
                </p>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
              {profile.headline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={profile.emailUri}
              aria-label={`Email ${profile.name}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Email</span>
            </a>

            <a
              href={profile.phoneUri}
              aria-label={`Phone ${profile.phone}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Phone</span>
            </a>

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>

            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>

            <a
              href={profile.behanceUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Behance Profile"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              <BehanceIcon className="h-3.5 w-3.5" />
              <span>Behance</span>
            </a>

            {resumeConfig.available ? (
              <a
                href={resumeConfig.filePath}
                download={resumeConfig.fileName}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--accent-action)] px-3.5 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Résumé</span>
              </a>
            ) : null}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-secondary)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} {profile.name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/research" className="hover:text-[var(--text-primary)]">
              Research
            </Link>
            <Link href="/#projects" className="hover:text-[var(--text-primary)]">
              Projects
            </Link>
            <Link href="/#contact" className="hover:text-[var(--text-primary)]">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
