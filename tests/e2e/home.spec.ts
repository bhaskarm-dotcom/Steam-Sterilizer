import { expect, test } from "@playwright/test";
import { scrollThrough } from "./helpers";

test.describe("Homepage", () => {
  test("loads with correct title, one h1 and no console errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(e.message));

    await page.goto("/");
    await expect(page).toHaveTitle(/JB Brothers/);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Food Processing");
    await scrollThrough(page);
    expect(errors).toEqual([]);
  });

  test("every section is present", async ({ page }) => {
    await page.goto("/");
    for (const id of ["about", "products", "industries", "capabilities", "mds-desk", "clients", "gallery", "contact"]) {
      await expect(page.locator(`#${id}`)).toHaveCount(1);
    }
  });

  test("all images load", async ({ page }) => {
    await page.goto("/");
    await scrollThrough(page);
    const broken = await page.$$eval("img", (imgs) =>
      imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.currentSrc || i.src),
    );
    expect(broken).toEqual([]);
  });

  test("animated content ends fully visible after scrolling", async ({ page }) => {
    await page.goto("/");
    await scrollThrough(page);
    await page.waitForTimeout(1500);
    const hidden = await page.$$eval("[data-reveal], [data-hero-hidden]", (els) =>
      els
        .filter((el) => {
          const s = getComputedStyle(el);
          return s.visibility === "hidden" || Number(s.opacity) < 0.99;
        })
        .map((el) => el.outerHTML.slice(0, 120)),
    );
    expect(hidden).toEqual([]);
  });

  test("reduced motion shows all content without animating", async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await page.goto("/");
    await expect(page.locator("html")).toHaveClass(/reduce-motion/);
    const firstCard = page.locator(".product-card").first();
    await firstCard.scrollIntoViewIfNeeded();
    await expect(firstCard).toHaveCSS("opacity", "1");
    await ctx.close();
  });

  test("has organization structured data and meta description", async ({ page }) => {
    await page.goto("/");
    const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? "{}");
    const org = ld["@graph"].find((n: { "@type": string }) => n["@type"] === "Organization");
    expect(org.foundingDate).toBe("1945");
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /JB Brothers/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://www.steamsterilizer.in/");
  });
});

test.describe("Products", () => {
  test("shows 8 then all 21 products, and filters by category", async ({ page }) => {
    await page.goto("/#products");
    const cards = page.locator("#products .product-card");
    await expect(cards).toHaveCount(8);
    await page.getByRole("button", { name: /view all 21 products/i }).click();
    await expect(cards).toHaveCount(21);
    await page.getByRole("button", { name: /^Drying/ }).click();
    await expect(cards).toHaveCount(4);
    await expect(page.getByRole("button", { name: /^Drying/ })).toHaveAttribute("aria-pressed", "true");
  });

  test("product card links to the live product URL", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: "View Details: Batch Steam Sterilizer" })).toHaveAttribute(
      "href",
      "/batch-steam-sterilizer-2/",
    );
  });
});

test.describe("Gallery", () => {
  test("lightbox opens, navigates with keyboard and closes with Escape", async ({ page }) => {
    await page.goto("/#gallery");
    const firstTile = page.locator(".gallery-tile button").first();
    await firstTile.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1500);
    await firstTile.click();
    const dialog = page.getByRole("dialog", { name: "Image viewer" });
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText("1 / 10");
    await page.keyboard.press("ArrowRight");
    await expect(dialog).toContainText("2 / 10");
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("ArrowLeft");
    await expect(dialog).toContainText("10 / 10");
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(firstTile).toBeFocused();
  });
});

test.describe("Enquiry form", () => {
  test("shows accessible errors and focuses first invalid field", async ({ page }) => {
    await page.goto("/#contact");
    const form = page.locator("#contact form");
    await form.scrollIntoViewIfNeeded();
    await page.getByRole("button", { name: "Send Enquiry" }).click();
    const name = page.getByLabel("Your name");
    await expect(name).toBeFocused();
    await expect(name).toHaveAttribute("aria-invalid", "true");
    await expect(page.getByText("Please enter your name.")).toBeVisible();
    await expect(page.getByText("Please enter your email address.")).toBeVisible();

    await name.fill("Asha Patel");
    await page.getByLabel("Email address").fill("not-an-email");
    await page.getByRole("textbox", { name: "Your requirement", exact: true }).fill("Need a quote for a vacuum dryer.");
    await page.getByRole("button", { name: "Send Enquiry" }).click();
    await expect(page.getByLabel("Email address")).toBeFocused();
    await expect(page.getByText(/valid email address/)).toBeVisible();
  });
});
