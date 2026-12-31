import { profile } from "@/content/profile";

export function isContactDeliveryConfigured(): boolean {
  return Boolean(
    process.env.RESEND_API_KEY?.trim() &&
      process.env.CONTACT_FROM_EMAIL?.trim()
  );
}

export function getContactEmailConfig() {
  return {
    apiKey: process.env.RESEND_API_KEY?.trim() || "",
    fromEmail: process.env.CONTACT_FROM_EMAIL?.trim() || "",
    toEmail: process.env.CONTACT_TO_EMAIL?.trim() || profile.email,
  };
}
