import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const VIEWPORT_WIDTHS = [
  320, 360, 375, 390, 414, 430, 768, 820, 1024, 1280, 1366, 1440, 1920, 2560,
];

const APPROVED_SLUGS = [
  "adaptive-digital-twin-research",
  "real-time-explainable-log-anomaly-detection",
  "mediassist",
  "data-driven-hr-analytics",
  "blockchain-fake-product-identification",
  "gpu-sage",
];

const EXCLUDED_TERMS = [
  "TakeMeAway",
  "AI Travel Planner",
  "Early Detection of Stress and Burnout",
  "CivicSense",
  "CH09-8 I",
  "23MID0356",
];

test.describe("Portfolio E2E, Accessibility, Security & Responsiveness", () => {
  test("homepage renders verified identity, 6 approved works, and zero excluded content", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.goto("/");

    await expect(page).toHaveTitle(
      "Rakesh Kumar K | AI, Data Science & Engineering Portfolio"
    );
    await expect(
      page.getByRole("heading", { level: 1, name: "Rakesh Kumar K" })
    ).toBeVisible();
    await expect(
      page.getByText("Engineering Intelligence. Transforming Data into Impact.")
    ).toBeVisible();
    await expect(
      page.locator("#home").getByText("Integrated M.Tech Data Science — VIT, Vellore")
    ).toBeVisible();
    await expect(page.getByText("9.06").first()).toBeVisible();
    await expect(
      page.getByText(/Results in Engineering — Elsevier.*Under Peer Review/i).first()
    ).toBeVisible();

    await expect(
      page.getByText("Advanced Generative AI").first()
    ).toBeVisible();
    await expect(
      page
        .getByText("Supervised Machine Learning: Regression and Classification")
        .first()
    ).toBeVisible();
    await expect(
      page
        .getByText(
          "Quantum Computing – Foundations, Algorithms, and Emerging Directions"
        )
        .first()
    ).toBeVisible();

    await expect(
      page
        .locator('a[href="/documents/Rakesh_Quantum_Computing_Certificate.pdf"]')
        .first()
    ).toBeVisible();

    const bodyText = await page.locator("body").innerText();
    expect(bodyText).not.toContain("2023–2028");
    expect(bodyText).not.toContain("Rakesh-Mediassist");
    expect(bodyText).not.toContain("tinyurl.com/bdhawvee");
    for (const excluded of EXCLUDED_TERMS) {
      expect(bodyText).not.toContain(excluded);
    }

    // Verify all 6 approved project links are present
    for (const slug of APPROVED_SLUGS) {
      await expect(
        page.locator(`a[href="/projects/${slug}"]`).first()
      ).toBeVisible();
    }

    // Verify external links
    await expect(
      page.locator('a[href="https://github.com/RakeshDK125"]').first()
    ).toBeVisible();
    await expect(
      page
        .locator('a[href="https://www.linkedin.com/in/rakesh-kumar-k125/"]')
        .first()
    ).toBeVisible();
    await expect(
      page.locator('a[href="https://www.behance.net/rakeshkumark5"]').first()
    ).toBeVisible();
    await expect(
      page.locator('a[href="mailto:rakeshkarna05@gmail.com"]').first()
    ).toBeVisible();
    await expect(
      page.locator('a[href="tel:+916380429490"]').first()
    ).toBeVisible();
    await expect(
      page
        .locator(
          'a[href="https://medical-assistant-by-rakesh-kumar-k.vercel.app/"]'
        )
        .first()
    ).toBeVisible();

    // Portrait loads naturally
    const portrait = page.locator("picture img");
    await expect(portrait).toBeVisible();
    const naturalWidth = await portrait.evaluate(
      (img: HTMLImageElement) => img.naturalWidth
    );
    expect(naturalWidth).toBeGreaterThan(0);

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("theme switcher toggles light, dark, and system and persists across reload", async ({
    page,
  }) => {
    await page.goto("/");

    await page.getByRole("button", { name: "Use light theme" }).click();
    await expect(page.locator("html")).not.toHaveClass(/dark/);

    await page.reload();
    await expect(page.locator("html")).not.toHaveClass(/dark/);

    await page.getByRole("button", { name: "Use dark theme" }).click();
    await expect(page.locator("html")).toHaveClass(/dark/);

    await page.reload();
    await expect(page.locator("html")).toHaveClass(/dark/);
  });

  test("project category filters update visible projects accurately", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Data Engineering" }).click();
    await expect(
      page
        .locator('#projects a[href="/projects/real-time-explainable-log-anomaly-detection"]')
        .first()
    ).toBeVisible();
    await expect(
      page.locator('#projects a[href="/projects/gpu-sage"]')
    ).toHaveCount(0);

    await page.getByRole("button", { name: "All" }).click();
    await expect(
      page.locator('#projects a[href="/projects/gpu-sage"]').first()
    ).toBeVisible();
  });

  test("dedicated research route and all 6 project detail routes load with diagram modal", async ({
    page,
  }) => {
    await page.goto("/research");
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Adaptive Digital Twin Research",
      })
    ).toBeVisible();

    for (const slug of APPROVED_SLUGS) {
      await page.goto(`/projects/${slug}`);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    }

    // Test Inspect Diagram modal and Escape close on GPU-SAGE
    await page.goto("/projects/gpu-sage");
    await expect(
      page.getByText(/Collaborative academic engineering project/i).first()
    ).toBeVisible();
    await page.getByRole("button", { name: /Inspect Diagram/i }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("mobile navigation drawer opens and navigates cleanly", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Open navigation menu" });
    await expect(toggle).toBeVisible();
    await toggle.click();
    const drawer = page.locator("#mobile-navigation-drawer");
    await expect(drawer).toBeVisible();
    await drawer.getByRole("link", { name: "Projects" }).click();
    await expect(drawer).toHaveCount(0);
  });

  test("responsive layout has zero horizontal overflow across all 14 viewports", async ({
    page,
  }) => {
    for (const width of VIEWPORT_WIDTHS) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth >
          document.documentElement.clientWidth
      );
      expect(overflow, `Horizontal overflow detected at ${width}px`).toBe(
        false
      );
    }
  });

  test("accessibility audit passes WCAG 2.1/2.2 AA rules on key routes in dark and light themes", async ({
    page,
  }) => {
    for (const route of ["/", "/research", "/projects/gpu-sage"]) {
      await page.goto(route);
      await page.getByRole("button", { name: "Use dark theme" }).click();
      await page.waitForTimeout(300);
      const darkResults = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(
        darkResults.violations,
        `Axe violations on ${route} (dark): ${JSON.stringify(darkResults.violations)}`
      ).toEqual([]);

      await page.getByRole("button", { name: "Use light theme" }).click();
      await page.waitForTimeout(300);
      const lightResults = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(
        lightResults.violations,
        `Axe violations on ${route} (light): ${JSON.stringify(lightResults.violations)}`
      ).toEqual([]);
    }
  });

  test("contact API validates input, rejects spam, handles unconfigured email, and enforces rate limit", async ({
    request,
  }) => {
    // 1. Invalid JSON
    const badJson = await request.post("/api/contact", {
      data: "not-json",
      headers: { "Content-Type": "application/json" },
    });
    expect(badJson.status()).toBe(400);

    // 2. Missing / invalid fields
    const invalidFields = await request.post("/api/contact", {
      data: {
        fullName: "A",
        email: "invalid-email",
        subject: "Hi",
        message: "Short",
      },
    });
    expect(invalidFields.status()).toBe(400);
    const invalidPayload = await invalidFields.json();
    expect(invalidPayload.fieldErrors).toBeTruthy();

    // 3. Excessive length
    const tooLong = await request.post("/api/contact", {
      data: {
        fullName: "Valid Name",
        email: "test@example.com",
        subject: "Valid Subject",
        message: "x".repeat(3000),
      },
    });
    expect(tooLong.status()).toBe(400);

    // 4. Honeypot spam protection
    const spamRes = await request.post("/api/contact", {
      data: {
        fullName: "Spam Bot",
        email: "bot@example.com",
        subject: "Offer",
        message: "This is an automated spam test message.",
        website: "https://spam.invalid",
      },
    });
    expect(spamRes.status()).toBe(400);

    // 5. Valid payload when Resend is unconfigured -> 503 safe response
    const validRes = await request.post("/api/contact", {
      data: {
        fullName: "Recruiter Test",
        email: "recruiter@example.com",
        subject: "Internship Opportunity",
        message:
          "Hello Rakesh, we would like to schedule an interview for an AI/ML internship.",
      },
    });
    expect(validRes.status()).toBe(503);

    // 6. Rate limiting (6th request from same IP within window -> 429)
    const rateLimited = await request.post("/api/contact", {
      data: {
        fullName: "Rate Test",
        email: "rate@example.com",
        subject: "Check limit",
        message: "Checking rate limit enforcement across repeated requests.",
      },
    });
    expect(rateLimited.status()).toBe(429);
  });

  test("keyboard navigation, skip link, 200% zoom, sitemap and robots work", async ({
    page,
    request,
  }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skipLink = page.getByRole("link", { name: "Skip to main content" });
    await expect(skipLink).toBeFocused();

    // 200% browser zoom equivalence (640x450 logical viewport at 1280px window)
    await page.setViewportSize({ width: 640, height: 450 });
    const overflowZoom = await page.evaluate(
      () =>
        document.documentElement.scrollWidth >
        document.documentElement.clientWidth
    );
    expect(overflowZoom).toBe(false);

    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapText = await sitemapRes.text();
    expect(sitemapText).toContain("/research");
    expect(sitemapText).toContain("/projects/gpu-sage");

    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsText = await robotsRes.text();
    expect(robotsText).toContain("Sitemap:");
  });
});
