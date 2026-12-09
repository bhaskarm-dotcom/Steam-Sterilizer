import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { getMenuProducts, getProductsByCategory, productCategories, productHref, products, productMenuOrder } from "@/data/products";
import { clientLogos, industries } from "@/data/site-content";
import { headerNav, footerNavPart1, footerNavPart2 } from "@/data/navigation";

const publicPath = (p: string) => path.join(process.cwd(), "public", p);

describe("product data", () => {
  it("contains all 21 products from the live site menu", () => {
    expect(products).toHaveLength(21);
    expect(productMenuOrder).toHaveLength(21);
    expect(getMenuProducts().map((p) => p.slug)).toEqual([...productMenuOrder]);
  });

  it("has unique slugs that match live URLs", () => {
    const slugs = products.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(productHref("eto-sterilizer")).toBe("/eto-sterilizer/");
  });

  it("references image files that exist", () => {
    for (const p of products) if (p.image) expect(fs.existsSync(publicPath(p.image)), p.image).toBe(true);
  });

  it("only leaves image/summary empty for 'Coming Soon' products", () => {
    for (const p of products) {
      if (!p.image || !p.summary) expect(p.comingSoon, p.slug).toBe(true);
    }
  });

  it("filters by category and every product belongs to a defined category", () => {
    expect(getProductsByCategory("all")).toHaveLength(21);
    const total = productCategories
      .filter((c) => c.id !== "all")
      .reduce((n, c) => n + getProductsByCategory(c.id).length, 0);
    expect(total).toBe(21);
  });
});

describe("site content", () => {
  it("client logos and industry images exist", () => {
    expect(clientLogos).toHaveLength(15);
    for (const c of clientLogos) expect(fs.existsSync(publicPath(c.src)), c.src).toBe(true);
    for (const i of industries) {
      expect(fs.existsSync(publicPath(i.icon))).toBe(true);
      expect(fs.existsSync(publicPath(i.image))).toBe(true);
    }
  });

  it("navigation mirrors the live menus", () => {
    expect(headerNav.map((n) => n.label)).toEqual([
      "Home", "Products", "Management", "Quality", "Export", "Infrastructure", "Mission", "Network",
    ]);
    expect([...footerNavPart1, ...footerNavPart2].map((n) => n.label)).toEqual([
      "About Us", "R & D", "Vision", "Our Clients", "Export", "Feedback", "Contact Us", "Management", "Quality", "Mission",
    ]);
  });
});

describe("built routes", async () => {
  const { isBuiltRoute } = await import("@/lib/routes");
  it("only prefetches routes that exist", () => {
    expect(isBuiltRoute("/")).toBe(true);
    expect(isBuiltRoute("/#contact")).toBe(true);
    expect(isBuiltRoute("/management/")).toBe(false);
    expect(isBuiltRoute("mailto:x@y.com")).toBe(true);
  });
});
