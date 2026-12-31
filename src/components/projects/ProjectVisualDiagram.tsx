"use client";

import { Maximize2, X } from "lucide-react";
import React, { useEffect, useState } from "react";
import type { ProjectVisual } from "@/types/portfolio";

interface DiagramNode {
  title: string;
  subtitle: string;
  accent?: boolean;
}

function getDiagramNodes(slug: string): DiagramNode[] {
  switch (slug) {
    case "adaptive-digital-twin-research":
      return [
        { title: "Sensor Telemetry", subtitle: "Continuous multi-channel streams" },
        { title: "Drift Detection", subtitle: "ADWIN distribution monitoring", accent: true },
        { title: "Adaptive State Core", subtitle: "Dynamic representation & policy" },
        { title: "Decision Advisory", subtitle: "Multi-agent insight & FastAPI UI", accent: true },
      ];
    case "real-time-explainable-log-anomaly-detection":
      return [
        { title: "Log Producers", subtitle: "Flask JSONL & BGL preprocessing" },
        { title: "Kafka + Drain3", subtitle: "Stream transport & template parsing", accent: true },
        { title: "Hybrid Detectors", subtitle: "Statistical, Isolation Forest, Rules" },
        { title: "Explainable Evidence", subtitle: "PostgreSQL & React inspection", accent: true },
      ];
    case "mediassist":
      return [
        { title: "Patient Interface", subtitle: "Symptom, wellness & reminders" },
        { title: "Gemini Guidance", subtitle: "Structured conversational support", accent: true },
        { title: "Facility Locator", subtitle: "Leaflet & OpenStreetMap layers" },
        { title: "Cloud & Offline Sync", subtitle: "Firebase & IndexedDB (Dexie)", accent: true },
      ];
    case "data-driven-hr-analytics":
      return [
        { title: "Dataset Ingestion", subtitle: "CSV / Excel via PapaParse & xlsx" },
        { title: "Exploratory Transform", subtitle: "Workforce aggregation & segmentation", accent: true },
        { title: "Visual Analytics", subtitle: "Interactive Recharts dashboards" },
        { title: "Summary Export", subtitle: "jsPDF reports & Gemini insights", accent: true },
      ];
    case "blockchain-fake-product-identification":
      return [
        { title: "Manufacturer Entry", subtitle: "Register product provenance" },
        { title: "QR Identifier", subtitle: "Unique scannable product token", accent: true },
        { title: "Wallet Verification", subtitle: "MetaMask via Ethers.js / Web3.js" },
        { title: "Authenticity Result", subtitle: "Traceable status & Supabase sync", accent: true },
      ];
    case "gpu-sage":
      return [
        { title: "1 Hz Acquisition", subtitle: "NVML -> nvidia-smi -> psutil" },
        { title: "Pub/Sub Event Bus", subtitle: "Bounded multi-agent messaging", accent: true },
        { title: "Anomaly & Forecast", subtitle: "Rolling Z-score, EWMA & OLS trend" },
        { title: "Advisory Output", subtitle: "SQLite WAL & Streamlit UI (Read-Only)", accent: true },
      ];
    default:
      return [
        { title: "Input Layer", subtitle: "Structured ingestion" },
        { title: "Processing Core", subtitle: "Model & rule evaluation", accent: true },
        { title: "Persistence", subtitle: "Validated data store" },
        { title: "Presentation", subtitle: "Accessible web interface", accent: true },
      ];
  }
}

function DiagramCanvas({
  slug,
  visual,
  compact = false,
}: {
  slug: string;
  visual: ProjectVisual;
  compact?: boolean;
}) {
  const nodes = getDiagramNodes(slug);

  return (
    <div
      className={`rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] ${
        compact ? "p-4" : "p-5 sm:p-6"
      }`}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-medium tracking-wider text-[var(--accent-primary)] uppercase">
          {visual.isActualScreenshot
            ? "Verified Screenshot"
            : "Conceptual Architecture Diagram"}
        </span>
        <span className="font-mono text-[11px] text-[var(--text-secondary)]">
          {visual.kind}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {nodes.map((node, index) => (
          <div
            key={node.title}
            className={`relative rounded-xl border p-3.5 ${
              node.accent
                ? "border-[var(--accent-primary)]/40 bg-[var(--bg-elevated)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
            }`}
          >
            <div className="mb-1.5 flex items-center justify-between">
              <span className="font-mono text-[10px] font-semibold text-[var(--accent-secondary)]">
                0{index + 1}
              </span>
              {index < nodes.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="hidden font-mono text-xs text-[var(--text-secondary)] lg:inline"
                >
                  →
                </span>
              ) : null}
            </div>
            <p className="text-sm font-semibold text-[var(--text-primary)]">
              {node.title}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
              {node.subtitle}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectVisualDiagram({
  slug,
  visual,
  allowExpand = true,
}: {
  slug: string;
  visual: ProjectVisual;
  allowExpand?: boolean;
}) {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!expanded) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setExpanded(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [expanded]);

  return (
    <div>
      <div className="relative">
        <DiagramCanvas slug={slug} visual={visual} />
        {allowExpand ? (
          <button
            type="button"
            onClick={() => setExpanded(true)}
            aria-label={`Inspect Diagram for ${visual.title}`}
            className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Inspect Diagram</span>
          </button>
        ) : null}
      </div>

      <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
        {visual.caption}
      </p>

      {expanded ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={visual.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={() => setExpanded(false)}
        >
          <div
            className="w-full max-w-4xl rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <h3 className="text-base font-semibold text-[var(--text-primary)] sm:text-lg">
                {visual.title}
              </h3>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label="Close diagram preview"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <DiagramCanvas slug={slug} visual={visual} />
            <p className="mt-4 text-sm text-[var(--text-secondary)]">
              {visual.caption}
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
