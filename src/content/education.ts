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

export const certifications: CertificationEntry[] = [
  {
    id: "ibm-advanced-gen-ai",
    title: "Advanced Generative AI",
    issuer: "IBM Career Education Program (IBM Developer Skills Network)",
    issuedDate: "July 16, 2026",
    credentialId: "7d8f246eebff46bb855a772f6db7f825",
    credentialUrl:
      "https://courses.ibmcep.cognitiveclass.ai/certificates/7d8f246eebff46bb855a772f6db7f825",
    summary:
      "Completed IBM Career Education Program assessment on advanced generative AI architectures and practical workflows.",
    tags: ["Generative AI", "IBMCE", "CEGENAI1IN"],
    verified: true,
  },
  {
    id: "coursera-supervised-ml",
    title: "Supervised Machine Learning: Regression and Classification",
    issuer: "DeepLearning.AI & Stanford University (Coursera)",
    issuedDate: "February 7, 2026",
    credentialId: "H4UM2597E0N8",
    credentialUrl: "https://www.coursera.org/verify/H4UM2597E0N8",
    summary:
      "Authorized by DeepLearning.AI and Stanford University covering linear/logistic regression, gradient descent, and classification.",
    tags: ["Machine Learning", "Regression", "Classification"],
    verified: true,
  },
  {
    id: "vit-quantum-computing-vap",
    title:
      "Quantum Computing – Foundations, Algorithms, and Emerging Directions",
    issuer: "Vellore Institute of Technology (VIT), Vellore — Value Added Program",
    issuedDate: "February 16 – March 28, 2026",
    summary:
      "Completed a 4-week (36-hour) Value Added Program at Vellore Institute of Technology (VIT), Vellore, including hands-on sessions and a final assessment covering quantum computing foundations, quantum algorithms, Qiskit, PennyLane, and TensorFlow.",
    tags: ["Quantum Computing", "Qiskit", "PennyLane", "TensorFlow"],
    verified: true,
  },
];
