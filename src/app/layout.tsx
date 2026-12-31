import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import React from "react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { profile } from "@/content/profile";
import { getSiteUrl } from "@/lib/site-config";
import "./globals.css";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Rakesh Kumar K | AI, Data Science & Engineering Portfolio",
    template: "%s | Rakesh Kumar K",
  },
  description:
    "Explore the research, projects and technical expertise of Rakesh Kumar K, an Integrated M.Tech Data Science student at VIT, focused on AI, Machine Learning, Generative AI and Data Engineering.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Rakesh Kumar K — Portfolio",
    title: "Rakesh Kumar K | AI, Data Science & Engineering Portfolio",
    description:
      "Explore the research, projects and technical expertise of Rakesh Kumar K, an Integrated M.Tech Data Science student at VIT, focused on AI, Machine Learning, Generative AI and Data Engineering.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rakesh Kumar K | AI, Data Science & Engineering Portfolio",
    description:
      "Integrated M.Tech Data Science student at VIT, focused on AI, Machine Learning, Generative AI and Data Engineering.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const THEME_INIT_SCRIPT = `
(function () {
  try {
    var key = 'rk-portfolio-theme';
    var stored = localStorage.getItem(key);
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var resolved = (stored === 'dark' || stored === 'light') ? stored : (prefersDark ? 'dark' : 'light');
    var root = document.documentElement;
    if (resolved === 'dark') {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: siteUrl,
    email: profile.email,
    sameAs: [profile.githubUrl, profile.linkedinUrl, profile.behanceUrl],
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: profile.university,
    },
    knowsAbout: [
      "Artificial Intelligence",
      "Machine Learning",
      "Generative AI",
      "Data Science",
      "Data Engineering",
      "Adaptive Digital Twins",
    ],
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
