# Portfolio Content Update Guide

All public content is centralized in `src/content/` so updates require editing typed data files rather than UI components.

## 1. Adding or Updating a Project
Edit `src/content/projects.ts` and add a `ProjectItem` entry with a unique `slug`.
Adding an approved project automatically updates:
- Homepage Selected Projects grid and category filters
- `/projects/[slug]` route and static generation
- Previous/Next and Related Projects navigation
- `/sitemap.xml`

## 2. Confirming CGPA, Graduation Year, or Manuscript Status
- **CGPA / Academic Period / Expected Graduation:** In `src/content/profile.ts`, change `confirmed: false` to `confirmed: true` for the verified fields.
- **Research Journal & Manuscript Status:** In `src/content/research.ts`, update `journal.value` / `manuscriptStatus.value` and set `confirmed: true`.

## 3. Adding or Replacing the Résumé
1. Place your final PDF at `public/documents/Rakesh_Kumar_K_Resume.pdf`.
2. Open `src/content/resume.ts` and set `available: true`.
3. `View Résumé` and `Download Résumé` actions will automatically appear in the Navigation bar, Hero section, Contact section, and Footer.

## 4. Replacing the Profile Photograph
1. Place the new high-resolution source image in `private-source-assets/RAKESH_KUMAR_K_PROFILE_PHOTO.png` (never commit `private-source-assets/`).
2. Run `npm run optimize:portrait` to regenerate responsive AVIF, WebP, and JPEG assets in `public/images/`.

## 5. Adding Verified Certifications
Open `src/content/education.ts` and append verified entries to the `certifications` array with `verified: true`. The Certifications subsection appears automatically once at least one verified entry exists.

## 6. Enabling the Contact Form Backend
1. Create a Resend account and verify a sender email/domain.
2. Add `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL` in `.env.local` (and Vercel Project Environment Variables).
3. Test `POST /api/contact` in a real browser preview before deploying.
