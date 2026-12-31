import { z } from "zod";

export const CONTACT_LIMITS = {
  fullNameMin: 2,
  fullNameMax: 100,
  emailMax: 160,
  subjectMin: 3,
  subjectMax: 150,
  messageMin: 10,
  messageMax: 2500,
  maxRequestBytes: 16 * 1024,
} as const;

export const contactSubmissionSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(
      CONTACT_LIMITS.fullNameMin,
      `Full name must be at least ${CONTACT_LIMITS.fullNameMin} characters.`
    )
    .max(
      CONTACT_LIMITS.fullNameMax,
      `Full name cannot exceed ${CONTACT_LIMITS.fullNameMax} characters.`
    ),
  email: z
    .string()
    .trim()
    .max(
      CONTACT_LIMITS.emailMax,
      `Email address cannot exceed ${CONTACT_LIMITS.emailMax} characters.`
    )
    .email("Please enter a valid email address."),
  subject: z
    .string()
    .trim()
    .min(
      CONTACT_LIMITS.subjectMin,
      `Subject must be at least ${CONTACT_LIMITS.subjectMin} characters.`
    )
    .max(
      CONTACT_LIMITS.subjectMax,
      `Subject cannot exceed ${CONTACT_LIMITS.subjectMax} characters.`
    ),
  message: z
    .string()
    .trim()
    .min(
      CONTACT_LIMITS.messageMin,
      `Message must be at least ${CONTACT_LIMITS.messageMin} characters.`
    )
    .max(
      CONTACT_LIMITS.messageMax,
      `Message cannot exceed ${CONTACT_LIMITS.messageMax} characters.`
    ),
  // Honeypot field: must remain empty for legitimate users
  website: z.string().max(200).optional().default(""),
});

export type ContactSubmissionInput = z.infer<typeof contactSubmissionSchema>;
