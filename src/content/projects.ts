import type { ProjectItem } from "@/types/portfolio";

export const projects: ProjectItem[] = [
  {
    slug: "adaptive-digital-twin-research",
    title: "Adaptive Digital Twin Research",
    subtitle: "AIDA-Twin — Adaptive Intelligent Digital Twin Framework",
    category: "Research & Innovation",
    shortDescription:
      "Research focused on adaptive digital twin technology and intelligent systems, exploring data-driven approaches to dynamic system representation, monitoring and decision support.",
    overview:
      "Adaptive Digital Twin Research explores how data-driven digital twins can move beyond static observational dashboards toward dynamic state modeling, regime-shift awareness, and structured decision support for complex physical and industrial systems.",
    keyCapabilities: [
      "Online concept-drift awareness across continuous multi-channel telemetry streams",
      "Adaptive policy and state modeling for non-stationary operating regimes",
      "Multi-agent coordination separating monitoring, causal analysis, and decision support",
      "FastAPI backend services paired with interactive React monitoring views and Docker packaging",
    ],
    technologies: ["Python", "FastAPI", "React", "Docker", "Reinforcement Learning", "Agentic AI"],
    status: "Active Research & Open-Source Framework",
    contribution:
      "Designed and implemented the modular AIDA-Twin framework, reproducible experiment pipelines, and documentation.",
    visuals: [
      {
        id: "adt-arch",
        title: "Adaptive Digital Twin Architecture",
        caption:
          "Conceptual architecture illustrating telemetry ingestion, drift monitoring, adaptive modeling, and multi-agent decision support.",
        kind: "architecture",
        isActualScreenshot: false,
      },
    ],
    architectureSummary: [
      "Telemetry ingestion layer processes continuous sensor streams and validates schema integrity.",
      "Drift detection module identifies distributional shifts across operating regimes.",
      "Adaptive intelligence core updates system state estimates and produces decision advisories.",
      "FastAPI and React dashboard layer exposes telemetry summaries and verification artifacts.",
    ],
    githubRepoName: "Adaptive-Digital-Twin-Framework",
    repositoryUrl: "https://github.com/RakeshDK125/Adaptive-Digital-Twin-Framework",
    featured: true,
    isResearchFlagship: true,
  },
  {
    slug: "real-time-explainable-log-anomaly-detection",
    title: "Real-Time Explainable Log Anomaly Detection",
    fullTitle:
      "Real-Time Explainable Log Anomaly Detection: An Open-Source Streaming Data Pipeline Validated on BGL and Live System Logs",
    category: "Data Engineering",
    shortDescription:
      "An explainable streaming data pipeline designed to process system logs, identify anomalous behavior and deliver meaningful monitoring insights through an integrated data engineering workflow.",
    overview:
      "An end-to-end streaming data engineering prototype built to ingest structured application and system logs, extract log templates and time-window features, detect anomalous sequences, and surface human-readable diagnostic evidence on a monitoring interface.",
    keyCapabilities: [
      "Structured log ingestion from a local Flask service and BGL log preprocessing workflows",
      "Log template parsing using Drain3 and event-time sliding-window feature extraction",
      "Hybrid anomaly detection combining statistical, rule-based, Isolation Forest, and workflow detectors",
      "Deterministic evidence-based explanation engine linking alerts to contributing log signals",
    ],
    implementedFeatures: [
      "Flask request-log generator with rotating JSON Lines telemetry and bounded fault injection scenarios",
      "Apache Kafka streaming ingestion, Drain3 template parsing, and sliding-window feature extraction",
      "Statistical, rule-based, Isolation Forest, workflow, and weighted hybrid anomaly detectors",
      "Deterministic explanation engine, local API service, PostgreSQL persistence, and React/TypeScript dashboard",
    ],
    plannedFeatures: [
      "Full-corpus BGL replay verification over Apache Kafka at scale",
      "Optional Apache NiFi, Elasticsearch/Kibana, Spark, and Airflow profile benchmarking",
    ],
    detailBlocks: [
      {
        heading: "Problem & Objective",
        content:
          "Raw operational logs are high-volume and semi-structured, making manual root-cause triage slow. The objective is to parse streaming logs into structured templates, score behavioral deviations across event windows, and pair alerts with transparent evidence.",
      },
      {
        heading: "Streaming Workflow & Preprocessing",
        content:
          "Incoming records from live Flask JSON Lines logs and BGL datasets pass through log collectors into Apache Kafka topics, where Drain3 extracts canonical templates and event-time windows compute frequency and error-rate features.",
      },
      {
        heading: "Anomaly Detection & Explainability",
        content:
          "Multiple complementary detectors—statistical baselines, rule checks, Isolation Forest, and workflow sequence analysis—feed a deterministic explanation module that highlights the exact templates and feature shifts driving each alert.",
      },
    ],
    disclaimer:
      "Research prototype designed for local streaming evaluation and BGL log preprocessing; architecture diagrams represent verified system design rather than a hosted live production dashboard.",
    technologies: [
      "Python",
      "Apache Kafka",
      "Drain3",
      "PostgreSQL",
      "Flask",
      "React",
      "TypeScript",
      "Scikit-learn",
      "Apache NiFi",
    ],
    status: "Local Research Prototype Verified",
    contribution:
      "Designed and built the end-to-end streaming pipeline, log preprocessing, anomaly detectors, explanation engine, and monitoring UI.",
    visuals: [
      {
        id: "log-pipeline",
        title: "Streaming Log Anomaly Pipeline",
        caption:
          "Conceptual dataflow diagram from log generation and BGL preprocessing through Kafka, Drain3, hybrid detectors, and explainable alerting.",
        kind: "pipeline",
        isActualScreenshot: false,
      },
    ],
    architectureSummary: [
      "Log Producers: Rotating JSON Lines from Flask service plus BGL dataset preprocessing scripts.",
      "Ingestion & Parsing: Apache Kafka message transport feeding Drain3 structured template extraction.",
      "Detection & Explainability: Statistical, rule, workflow, and Isolation Forest detectors paired with deterministic evidence generation.",
      "Storage & UI: PostgreSQL persistence exposed via local API to a React and TypeScript inspection dashboard.",
    ],
    featured: true,
  },
  {
    slug: "mediassist",
    title: "MediAssist",
    subtitle: "AI-Powered Medical Assistant",
    category: "Artificial Intelligence",
    shortDescription:
      "An AI-powered healthcare assistance platform designed to integrate symptom guidance, wellness tools, medicine reminders, nearby hospital discovery and emergency-support features into a unified user experience.",
    overview:
      "MediAssist is an AI-enabled personal healthcare companion designed to centralize everyday health organization—combining conversational symptom guidance, medication schedules, wellness tracking, and map-based nearby hospital discovery in a responsive web application.",
    keyCapabilities: [
      "Conversational AI symptom guidance powered by the Gemini API with structured user prompts",
      "Medication schedule reminders and personal wellness tracking modules",
      "Nearby hospital and clinic discovery built on Leaflet and OpenStreetMap data",
      "Emergency-support quick actions alongside Firebase cloud sync and IndexedDB offline resilience",
    ],
    disclaimer:
      "MediAssist is an informational assistance prototype and is not clinically validated; it does not provide medical diagnoses or replace qualified clinical advice.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Firebase",
      "Gemini API",
      "Leaflet",
      "OpenStreetMap",
      "IndexedDB",
    ],
    status: "Completed Application Prototype",
    contribution:
      "Developed the frontend application architecture, Gemini-assisted guidance workflows, map integration, and Firebase/offline persistence.",
    visuals: [
      {
        id: "mediassist-arch",
        title: "MediAssist Application Modules",
        caption:
          "System overview connecting the React client, Gemini API guidance layer, OpenStreetMap hospital locator, and Firebase/IndexedDB storage.",
        kind: "architecture",
        isActualScreenshot: false,
      },
    ],
    architectureSummary: [
      "React + TypeScript + Tailwind CSS interface organized into symptom guidance, reminders, wellness, and emergency views.",
      "Gemini API integration handles natural-language health queries with safety disclaimers.",
      "Leaflet and OpenStreetMap layers locate nearby healthcare facilities.",
      "Firebase and Dexie (IndexedDB) manage user records and offline availability.",
    ],
    githubRepoName: "Rakesh-Mediassist",
    repositoryUrl: "https://github.com/RakeshDK125/Rakesh-Mediassist",
    liveUrl: "https://medical-assistant-by-rakesh-kumar-k.vercel.app/",
    featured: true,
  },
  {
    slug: "data-driven-hr-analytics",
    title: "Data-Driven HR Analytics",
    category: "Data Science & Analytics",
    shortDescription:
      "A data analytics project focused on transforming workforce information into meaningful insights through exploratory analysis, visualization and data-driven approaches to human resource decision-making.",
    overview:
      "Data-Driven HR Analytics is an interactive workforce analytics platform that enables structured CSV and spreadsheet ingestion, exploratory data analysis, and visual reporting to help examine employee patterns and organizational trends.",
    keyCapabilities: [
      "Client-side CSV and Excel dataset parsing via PapaParse and SheetJS (xlsx)",
      "Interactive workforce charts and KPI breakdowns constructed with Recharts",
      "Exploratory segmentation across department, tenure, compensation, and satisfaction indicators",
      "Report export workflows with jsPDF and optional Gemini API analytical summaries",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Recharts",
      "PapaParse",
      "Gemini API",
      "Exploratory Data Analysis",
    ],
    status: "Completed Analytics Application",
    contribution:
      "Built the interactive analytics dashboard, data-ingestion pipeline, exploratory visualizations, and export functionality.",
    visuals: [
      {
        id: "hr-workflow",
        title: "HR Analytics Exploration Workflow",
        caption:
          "Conceptual data flow showing structured workforce file ingestion, exploratory transformation, interactive charting, and summary export.",
        kind: "workflow",
        isActualScreenshot: false,
      },
    ],
    architectureSummary: [
      "Structured CSV and Excel upload layer powered by PapaParse and xlsx.",
      "Client-side aggregation computes clean exploratory distributions without exposing private files.",
      "Recharts visualization suite renders comparative workforce views and trend breakdowns.",
      "Export utilities generate shareable PDF summaries alongside optional AI narrative synthesis.",
    ],
    featured: true,
  },
  {
    slug: "blockchain-fake-product-identification",
    title: "Blockchain-Based Fake Product Identification",
    subtitle: "QR Code-Based Product Authentication",
    category: "Blockchain Technology",
    shortDescription:
      "A blockchain-based product authentication solution designed to address counterfeit products through QR-code verification and a traceable product identification workflow.",
    overview:
      "Fake Product Identifier (FPI) is a decentralized verification application that links physical goods to immutable digital records via scannable QR codes and wallet-authenticated provenance checks to help distinguish authentic items from counterfeits.",
    keyCapabilities: [
      "Unique QR-code generation and verification tied to registered product identifiers",
      "MetaMask wallet connection handling account and network change events via Ethers.js and Web3.js",
      "Role-aware manufacturer registration and consumer verification workflow",
      "Traceable product lookup backed by Supabase metadata and blockchain verification hooks",
    ],
    disclaimer:
      "Prototype implementation demonstrating QR-linked product verification and wallet authentication flows; does not assert production mainnet deployment or cryptographic immunity.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Ethers.js",
      "Web3.js",
      "MetaMask",
      "QRCode",
      "Supabase",
    ],
    status: "Completed Prototype",
    contribution:
      "Implemented the TypeScript React frontend, MetaMask wallet integration, QR generation/verification flow, and repository documentation.",
    visuals: [
      {
        id: "fpi-workflow",
        title: "QR-Linked Product Verification Workflow",
        caption:
          "Verification sequence from product registration and QR generation to wallet-backed authenticity inspection.",
        kind: "workflow",
        isActualScreenshot: false,
      },
    ],
    architectureSummary: [
      "Manufacturer interface registers product metadata and generates a unique QR code.",
      "Ethers.js and Web3.js manage MetaMask wallet authentication and account state listeners.",
      "Consumer scan decodes the product identifier and checks authenticity against stored provenance records.",
      "Supabase supports complementary off-chain product metadata and verification lookups.",
    ],
    githubRepoName: "BLOCKCHAIN-BASED---FAKE-PRODUCT-IDENTIFICATION-USING-QR-CODE",
    repositoryUrl:
      "https://github.com/RakeshDK125/BLOCKCHAIN-BASED---FAKE-PRODUCT-IDENTIFICATION-USING-QR-CODE",
    featured: true,
  },
  {
    slug: "gpu-sage",
    title: "GPU-SAGE",
    subtitle: "Multi-Agent GPU Intelligence Platform",
    fullTitle:
      "GPU-SAGE: A Multi-Agent Platform for NVIDIA GPU Telemetry Monitoring, Anomaly Detection, Thermal Trend Forecasting and Explainable Advisories",
    category: "Intelligent Systems & GPU Monitoring",
    shortDescription:
      "A multi-agent GPU monitoring platform that combines real-time telemetry collection, statistical anomaly detection, thermal trend forecasting and explainable advisories to support hardware observability and informed operational decisions.",
    overview:
      "GPU-SAGE (Systemic AI GPU Evaluator) is a collaborative academic engineering project built in Python to address sub-minute GPU observability gaps. It polls hardware telemetry once per second, coordinates specialized agents over a bounded publish/subscribe event bus, detects statistical anomalies, forecasts thermal trends, and emits human-readable operational advisories.",
    keyCapabilities: [
      "Real-time 1 Hz telemetry monitoring via NVIDIA NVML with fallbacks to nvidia-smi and host psutil counters",
      "Event-driven multi-agent architecture over a bounded publish/subscribe message bus",
      "Statistical anomaly detection using rolling Z-scores, EWMA smoothing, and fixed thermal/power/utilization thresholds",
      "Linear least-squares thermal trend forecasting and explainable advisory recommendations",
      "SQLite (WAL mode) persistence and interactive Streamlit observability dashboard",
    ],
    evaluationNote:
      "Evaluated primarily on an NVIDIA Tesla T4 in Google Colab (Environment A) under synthetic GPU workloads, and validated on a separate Intel Core Windows laptop fallback environment (Environment B) using host-level psutil counters.",
    disclaimer:
      "Collaborative academic engineering project at VIT, Vellore. Version 1.0 is advisory only—it does not perform autonomous clock throttling, automatic workload migration, or validated hardware-failure prediction.",
    technologies: [
      "Python",
      "NVIDIA NVML",
      "nvidia-smi",
      "NumPy",
      "SQLite",
      "Streamlit",
      "psutil",
    ],
    status: "Version 1.0 Academic Prototype (Advisory Only)",
    contribution:
      "Collaborative academic engineering project co-developed with teammates at VIT, Vellore, covering telemetry collection, multi-agent coordination, anomaly detection, and Streamlit visualization.",
    visuals: [
      {
        id: "gpusage-telemetry",
        title: "GPU-SAGE Multi-Agent Telemetry Architecture",
        caption:
          "Conceptual system diagram showing the NVML/nvidia-smi/psutil acquisition cascade, event bus, anomaly & forecast agents, SQLite WAL storage, and Streamlit dashboard.",
        kind: "telemetry",
        isActualScreenshot: false,
      },
    ],
    architectureSummary: [
      "Acquisition Cascade: Polls NVIDIA NVML every second, falling back gracefully to nvidia-smi or host psutil telemetry.",
      "Bounded Event Bus: Routes telemetry, anomaly, forecast, and advisory events across decoupled Python agents.",
      "Analysis Agents: Compute rolling Z-scores, EWMA baselines, least-squares temperature slopes, and threshold checks.",
      "Explainable Advisory & Storage: Maps confirmed anomalies to advisory actions (e.g., THROTTLE_CLOCK, MIGRATE_WORKLOAD) with explanations, stored in SQLite WAL and displayed in Streamlit.",
    ],
    featured: true,
  },
];
