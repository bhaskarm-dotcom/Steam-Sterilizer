import { expect, test } from "@playwright/test";

test.describe("SEO / AEO / GEO", () => {
  test.skip(({ isMobile }) => isMobile, "runs once in desktop project");

  test("robots.txt allows all crawlers, incl. AI answer engines, and lists the sitemap", async ({ request }) => {
    const body = await (await request.get("/robots.txt")).text();
    expect(body).not.toMatch(/Disallow:\s*\/\s*$/m);
    for (const bot of ["GPTBot", "ClaudeBot", "PerplexityBot", "Google-Extended"]) expect(body).toContain(bot);
    expect(body).toContain("Sitemap: https://www.steamsterilizer.in/sitemap.xml");
  });

  test("sitemap lists only live routes with production URLs", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    expect(locs).toEqual(["https://www.steamsterilizer.in/"]);
  });

  test("llms.txt is served from verified data and links only to live routes", async ({ request }) => {
    const res = await request.get("/llms.txt");
    expect(res.status()).toBe(200);
    const text = await res.text();
    expect(text).toMatch(/^# JB Brothers/);
    expect(text).toContain("established in 1945");
    const links = [...text.matchAll(/\]\((https:\/\/www\.steamsterilizer\.in[^)]*)\)/g)].map((m) => m[1]);
    for (const l of links) expect(l.replace("https://www.steamsterilizer.in", "").split("#")[0]).toBe("/");
  });

  test("JSON-LD graph has Organization, WebSite, WebPage, OfferCatalog and FAQPage matching visible FAQ", async ({ page }) => {
    await page.goto("/");
    const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? "{}");
    const types = ld["@graph"].map((n: { "@type": string }) => n["@type"]);
    expect(types).toEqual(["Organization", "WebSite", "WebPage", "OfferCatalog", "FAQPage"]);
    const faq = ld["@graph"].find((n: { "@type": string }) => n["@type"] === "FAQPage");
    for (const q of faq.mainEntity) {
      await expect(page.getByRole("button", { name: q.name })).toBeAttached();
      await expect(page.getByText(q.acceptedAnswer.text)).toBeAttached();
    }
    const catalog = ld["@graph"].find((n: { "@type": string }) => n["@type"] === "OfferCatalog");
    expect(catalog.itemListElement).toHaveLength(21);
  });

  test("FAQ answers are in the server HTML (readable without JavaScript)", async ({ request }) => {
    const html = await (await request.get("/")).text();
    expect(html).toContain("micro load reduction up to 5 logs");
    expect(html).toContain("European, African, Russian and other Asian countries");
  });

  test("legacy WordPress URLs redirect permanently", async ({ request }) => {
    for (const path of ["/home-2/", "/feed/", "/comments/feed/"]) {
      const res = await request.get(path, { maxRedirects: 0 });
      expect([301, 308]).toContain(res.status());
      expect(res.headers()["location"]).toBe("/");
    }
  });

  test("favicon, touch icon, manifest and OG image resolve", async ({ request, page }) => {
    for (const path of ["/favicon.ico", "/manifest.webmanifest", "/og/jb-brothers-og.jpg"]) {
      expect((await request.get(path)).status(), path).toBe(200);
    }
    await page.goto("/");
    const apple = await page.locator('link[rel="apple-touch-icon"]').getAttribute("href");
    expect((await request.get(apple!)).status()).toBe(200);
  });

  test("all content images are WebP", async ({ page }) => {
    await page.goto("/");
    const srcs = await page.$$eval("img", (imgs) => imgs.map((i) => decodeURIComponent(i.getAttribute("src") ?? "")));
    const nonWebp = srcs.filter((s) => /\/images\//.test(s) && !/\.webp/.test(s));
    expect(nonWebp).toEqual([]);
  });
});
