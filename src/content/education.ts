import type { CertificationEntry, EducationEntry } from "@/types/portfolio";
import { profile } from "./profile";

export const educationEntries: EducationEntry[] = [
  {
    id: "vit-mtech-ds",
    institution: profile.university,
    location: "Vellore, Tamil Nadu, India",
    degree: profile.programme,
    period: profile.academicPeriod,
    expectedGraduation: profile.expectedGraduation,
    cgpa: profile.cgpa,
    highlights: [
      "Focused on Artificial Intelligence, Machine Learning, Data Science, Generative AI, and Data Engineering.",
      "Active in applied research on adaptive digital twins, explainable streaming anomaly detection, and multi-agent systems.",
    ],
  },
];

// Keep empty until verified certificate details are supplied.
// The Certifications section automatically stays hidden when no verified items exist.
export const certifications: CertificationEntry[] = [];
