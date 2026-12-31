"use client";

import { useState } from "react";
import { profile } from "@/content/profile";

export function PortraitFrame() {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[400px]">
      {/* Restrained ambient glow behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-br from-[var(--accent-primary)]/15 via-transparent to-[var(--accent-secondary)]/15 blur-2xl"
      />
      <div className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-2 shadow-xl">
        <div className="relative aspect-[900/1118] w-full overflow-hidden rounded-xl bg-[var(--bg-elevated)]">
          {failed ? (
            <div
              className="flex h-full w-full flex-col items-center justify-center bg-[var(--bg-elevated)] text-center"
              role="img"
              aria-label={profile.portrait.alt}
            >
              <span className="font-mono text-5xl font-semibold tracking-wider text-[var(--accent-primary)]">
                {profile.monogram}
              </span>
              <span className="mt-2 text-sm text-[var(--text-secondary)]">
                {profile.name}
              </span>
            </div>
          ) : (
            <picture>
              <source
                srcSet="/images/rakesh-portrait-md.avif 600w, /images/rakesh-portrait.avif 900w"
                sizes="(max-width: 640px) 340px, 400px"
                type="image/avif"
              />
              <source
                srcSet="/images/rakesh-portrait-md.webp 600w, /images/rakesh-portrait.webp 900w"
                sizes="(max-width: 640px) 340px, 400px"
                type="image/webp"
              />
              <img
                src={profile.portrait.fallback}
                alt={profile.portrait.alt}
                width={profile.portrait.width}
                height={profile.portrait.height}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                onError={() => setFailed(true)}
                className="h-full w-full object-cover object-top"
              />
            </picture>
          )}
        </div>
        <div className="mt-2.5 flex items-center justify-between px-2 pb-1 text-xs text-[var(--text-secondary)]">
          <span className="font-medium text-[var(--text-primary)]">
            {profile.name}
          </span>
          <span className="font-mono text-[11px] text-[var(--accent-primary)]">
            {profile.universityShort}
          </span>
        </div>
      </div>
    </div>
  );
}
