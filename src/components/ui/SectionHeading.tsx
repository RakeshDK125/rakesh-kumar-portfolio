import React from "react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
}) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="mb-2.5 font-mono text-xs font-medium tracking-[0.14em] text-[var(--accent-primary)] uppercase">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="font-serif text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
