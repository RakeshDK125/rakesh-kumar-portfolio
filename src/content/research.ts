import type { ResearchProfile } from "@/types/portfolio";

export const adaptiveDigitalTwinResearch: ResearchProfile = {
  slug: "adaptive-digital-twin-research",
  title: "Adaptive Digital Twin Research",
  category: "Research & Innovation",
  shortDescription:
    "Research focused on adaptive digital twin technology and intelligent systems, exploring data-driven approaches to dynamic system representation, monitoring and decision support.",
  overview:
    "Conventional industrial digital twins largely act as passive observational mirrors, reflecting sensor streams without adapting to non-stationary operating conditions. This research investigates an adaptive digital twin framework (AIDA-Twin) that bridges continuous telemetry monitoring with dynamic state representation and guided decision support.",
  objective:
    "Design and evaluate a modular digital twin architecture capable of recognizing distributional shifts in continuous sensor streams, adapting operational representations, and supporting explainable fault isolation and decision workflows.",
  methodology: [
    "Continuous telemetry ingestion and online distribution-shift monitoring using adaptive windowing (ADWIN) principles.",
    "Modular fast-adaptation policy exploration combining meta-reinforcement learning concepts with continuous state representations.",
    "Multi-agent coordination over an asynchronous message bus to separate anomaly detection, causal tracing, and decision advisory.",
    "Reproducible evaluation workflows containerized with Docker and backed by FastAPI services and interactive monitoring views.",
  ],
  contribution:
    "Architected and implemented the open-source Adaptive Digital Twin Framework repository, integrating backend API services, monitoring dashboards, reproducible test suites, and technical documentation.",
  architecturePillars: [
    {
      title: "Telemetry & Drift Monitoring",
      description:
        "Ingests multi-channel sensor streams and monitors non-stationary shifts in real time to flag regime changes early.",
    },
    {
      title: "Adaptive Intelligence Core",
      description:
        "Combines data-driven state modeling and adaptive policy mechanisms to maintain accurate system representations across changing conditions.",
    },
    {
      title: "Multi-Agent Decision Support",
      description:
        "Coordinates specialized analytical components to trace potential root causes and surface structured operational recommendations.",
    },
  ],
  // Subject to confirmation before public display
  journal: {
    value: "Results in Engineering — Elsevier",
    confirmed: false,
  },
  manuscriptStatus: {
    value: "Under Peer Review",
    confirmed: false,
  },
  repositoryUrl: "https://github.com/RakeshDK125/Adaptive-Digital-Twin-Framework",
  githubRepoName: "Adaptive-Digital-Twin-Framework",
};
