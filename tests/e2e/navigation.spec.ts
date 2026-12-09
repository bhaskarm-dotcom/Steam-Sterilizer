import { expect, test } from "@playwright/test";

test.describe("Desktop navigation", () => {
  test.skip(({ isMobile }) => isMobile, "desktop only");

  test("main menu matches the live site", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Main" });
    for (const label of ["Home", "Management", "Quality", "Export", "Infrastructure", "Mission", "Network"]) {
      await expect(nav.getByRole("link", { name: label, exact: true })).toBeVisible();
    }
    await expect(nav.getByRole("link", { name: "Home", exact: true })).toHaveAttribute("aria-current", "page");
  });

  test("products dropdown opens by keyboard and closes with Escape", async ({ page }) => {
    await page.goto("/");
    const btn = page.getByRole("button", { name: "Products", exact: true });
    await btn.focus();
    await page.keyboard.press("Enter");
    await expect(btn).toHaveAttribute("aria-expanded", "true");
    const panel = page.locator(`#${await btn.getAttribute("aria-controls")}`.replace(/:/g, "\\:"));
    await expect(panel.getByRole("link")).toHaveCount(21);
    await expect(panel.getByRole("link", { name: "Walk in Cold room" })).toHaveAttribute("href", "/walk-in-cold-room/");
    await page.keyboard.press("Escape");
    await expect(btn).toHaveAttribute("aria-expanded", "false");
    await expect(btn).toBeFocused();
  });

  test("header becomes solid after scrolling", async ({ page }) => {
    await page.goto("/");
    const header = page.locator("header").first();
    await expect(header).toHaveClass(/bg-transparent/);
    await page.mouse.wheel(0, 300);
    await expect(header).toHaveClass(/bg-white/);
  });

  test("inner page links land on the friendly placeholder", async ({ page }) => {
    const res = await page.goto("/management/");
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("This page is being rebuilt");
  });
});

test.describe("Mobile navigation", () => {
  test.skip(({ isMobile }) => !isMobile, "mobile only");

  test("menu slides in, shows products, traps Escape and closes", async ({ page }) => {
    await page.goto("/");
    const open = page.getByRole("button", { name: "Open menu" });
    await open.click();
    const dialog = page.getByRole("dialog", { name: "Site navigation" });
    await expect(dialog).toBeVisible();
    await expect(page.getByRole("button", { name: "Close menu" }).last()).toBeFocused();
    await dialog.getByRole("button", { name: "Products" }).click();
    await expect(dialog.getByRole("link", { name: "ETO Sterilizer" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("menu link navigates and closes the menu", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    const dialog = page.getByRole("dialog", { name: "Site navigation" });
    await dialog.getByRole("link", { name: "Contact Us" }).click();
    await expect(dialog).toBeHidden();
    await expect(page).toHaveURL(/#contact$/);
  });
});
