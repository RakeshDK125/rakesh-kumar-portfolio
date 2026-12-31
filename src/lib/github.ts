import { projects } from "@/content/projects";
import { profile } from "@/content/profile";
import type { GitHubRepoSummary } from "@/types/portfolio";

interface GitHubApiRepo {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  private?: boolean;
}

const APPROVED_REPO_FALLBACKS: GitHubRepoSummary[] = [
  {
    name: "Adaptive-Digital-Twin-Framework",
    htmlUrl: "https://github.com/RakeshDK125/Adaptive-Digital-Twin-Framework",
    description:
      "Adaptive Intelligent Digital Twin (AIDA-Twin) research framework combining telemetry monitoring, concept-drift detection, and multi-agent decision support.",
    language: "Python",
    stars: 0,
    forks: 0,
    updatedAt: "2026-10-31T16:49:04Z",
    mappedProjectSlug: "adaptive-digital-twin-research",
    mappedProjectTitle: "Adaptive Digital Twin Research",
    isFallback: true,
  },
  {
    name: "BLOCKCHAIN-BASED---FAKE-PRODUCT-IDENTIFICATION-USING-QR-CODE",
    htmlUrl:
      "https://github.com/RakeshDK125/BLOCKCHAIN-BASED---FAKE-PRODUCT-IDENTIFICATION-USING-QR-CODE",
    description:
      "QR-code and wallet-backed product authentication workflow designed to verify product provenance and detect counterfeits.",
    language: "TypeScript",
    stars: 0,
    forks: 0,
    updatedAt: "2025-11-06T06:28:22Z",
    mappedProjectSlug: "blockchain-fake-product-identification",
    mappedProjectTitle: "Blockchain-Based Fake Product Identification",
    isFallback: true,
  },
  {
    name: "Rakesh-Mediassist",
    htmlUrl: "https://github.com/RakeshDK125/Rakesh-Mediassist",
    description:
      "AI-powered healthcare assistance repository supporting symptom guidance, wellness organization, and map-based clinic discovery.",
    language: "TypeScript",
    stars: 0,
    forks: 0,
    updatedAt: "2025-10-22T12:02:07Z",
    mappedProjectSlug: "mediassist",
    mappedProjectTitle: "MediAssist",
    isFallback: true,
  },
];

const REPO_TO_PROJECT = new Map(
  projects
    .filter((p) => p.githubRepoName)
    .map((p) => [p.githubRepoName as string, { slug: p.slug, title: p.title }])
);

/**
 * Fetches public GitHub repositories for the configured username and filters
 * strictly to repositories mapped to approved portfolio works.
 * Falls back to verified static metadata on API/rate-limit/network failures.
 */
export async function getApprovedGitHubRepositories(): Promise<{
  repositories: GitHubRepoSummary[];
  source: "live" | "fallback";
}> {
  const endpoint = `https://api.github.com/users/${encodeURIComponent(
    profile.githubUsername
  )}/repos?per_page=100&sort=updated`;

  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "rakesh-kumar-portfolio",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const response = await fetch(endpoint, {
      headers,
      signal: AbortSignal.timeout(5000),
      next: { revalidate: 3600 },
    });

    const remaining = response.headers.get("x-ratelimit-remaining");
    if (!response.ok || remaining === "0") {
      return { repositories: APPROVED_REPO_FALLBACKS, source: "fallback" };
    }

    const rawRepos = (await response.json()) as GitHubApiRepo[];
    if (!Array.isArray(rawRepos)) {
      return { repositories: APPROVED_REPO_FALLBACKS, source: "fallback" };
    }

    const mapped: GitHubRepoSummary[] = [];
    for (const repo of rawRepos) {
      if (repo.private) continue;
      const projectMeta = REPO_TO_PROJECT.get(repo.name);
      if (!projectMeta) continue;

      const fallbackMatch = APPROVED_REPO_FALLBACKS.find(
        (item) => item.name === repo.name
      );

      mapped.push({
        name: repo.name,
        htmlUrl: repo.html_url,
        description:
          repo.description &&
          repo.description.trim().length > 0 &&
          repo.description.trim() !== "My project background image"
            ? repo.description.trim()
            : fallbackMatch?.description ?? "",
        language: repo.language ?? fallbackMatch?.language ?? null,
        stars: repo.stargazers_count ?? 0,
        forks: repo.forks_count ?? 0,
        updatedAt: repo.updated_at,
        mappedProjectSlug: projectMeta.slug,
        mappedProjectTitle: projectMeta.title,
        isFallback: false,
      });
    }

    if (mapped.length === 0) {
      return { repositories: APPROVED_REPO_FALLBACKS, source: "fallback" };
    }

    return { repositories: mapped, source: "live" };
  } catch {
    return { repositories: APPROVED_REPO_FALLBACKS, source: "fallback" };
  }
}

export function formatRepoUpdatedDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return "Recently updated";
  }
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}
