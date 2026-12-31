import type { ResumeConfig } from "@/types/portfolio";

/**
 * Centralized resume configuration.
 * To enable the resume across Navigation, Hero, Contact, and Footer:
 * 1. Place the verified PDF at: public/documents/Rakesh_Kumar_K_Resume.pdf
 * 2. Set `available: true` below.
 */
export const resumeConfig: ResumeConfig = {
  available: false,
  filePath: "/documents/Rakesh_Kumar_K_Resume.pdf",
  fileName: "Rakesh_Kumar_K_Resume.pdf",
};
