"use client";

import React from "react";
import { domAnimation, LazyMotion, m, useReducedMotion } from "motion/react";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function FadeIn({
  children,
  delay = 0,
  className = "",
  y = 12,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <LazyMotion features={domAnimation}>
      <m.div
        initial={{ opacity: 0, y }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.4, delay, ease: EDITORIAL_EASE }}
        className={className}
      >
        {children}
      </m.div>
    </LazyMotion>
  );
}

export function HeroEntrance({
  children,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  // Render hero immediately without hydration-blocking opacity:0 to maximize LCP and avoid main-thread TBT
  return <div className={className}>{children}</div>;
}
