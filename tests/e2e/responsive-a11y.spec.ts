import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { scrollThrough } from "./helpers";

const widths = [320, 375, 430, 576, 768, 991, 1024, 1200, 1366, 1440, 1920];

test.describe("Responsive", () => {
  test.skip(({ isMobile }) => isMobile, "runs once in desktop project");

  for (const width of widths) {
    test(`no horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      await scrollThrough(page);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
});

test.describe("Header fit", () => {
  test.skip(({ isMobile }) => isMobile, "runs once in desktop project");

  // Around the 1280px switch to the full desktop menu, every item and the CTA must fit.
  for (const width of [1024, 1279, 1280, 1290, 1366, 1440, 1535, 1536, 1920]) {
    test(`header fits without clipping at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      const { overflow, ctaRight } = await page.evaluate(() => {
        const row = document.querySelector("header .container-x.flex.items-center.justify-between")!;
        const cta = [...document.querySelectorAll("header a")].find((a) => a.textContent?.trim() === "Contact Us")!;
        return { overflow: row.scrollWidth - row.clientWidth, ctaRight: cta.getBoundingClientRect().right };
      });
      expect(overflow).toBeLessThanOrEqual(0);
      expect(ctaRight).toBeLessThanOrEqual(width);
    });
  }
});

test.describe("Accessibility (axe)", () => {
  test("homepage has no WCAG 2.2 A/AA violations", async ({ browser }, testInfo) => {
    // Reduced motion → content rendered in its final state, so contrast is measured accurately.
    const ctx = await browser.newContext({
      reducedMotion: "reduce",
      viewport: testInfo.project.name === "mobile" ? { width: 412, height: 915 } : { width: 1440, height: 900 },
    });
    const page = await ctx.newPage();
    await page.goto("/");
    await scrollThrough(page);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
      .exclude("video")
      .analyze();
    const summary = results.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      nodes: v.nodes.slice(0, 3).map((n) => n.target.join(" ")),
    }));
    expect(summary).toEqual([]);
    await ctx.close();
  });
});
