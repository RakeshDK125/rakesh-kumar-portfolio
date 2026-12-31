import React from "react";

export function RkMonogram({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="10"
        className="fill-[var(--bg-elevated)] stroke-[var(--border-subtle)]"
        strokeWidth="1.5"
      />
      <path
        d="M11 29V11H17.5C20.2 11 21.8 12.4 21.8 14.8C21.8 16.9 20.5 18.2 18.3 18.6L22.2 29M11 19H17.2"
        className="stroke-[var(--accent-primary)]"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M25.5 11V29M31.5 11L25.8 19.5L32 29"
        className="stroke-[var(--accent-secondary)]"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
