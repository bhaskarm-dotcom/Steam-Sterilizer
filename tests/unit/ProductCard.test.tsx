import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ProductCard } from "@/components/common/ProductCard";
import { products } from "@/data/products";

vi.mock("next/image", () => ({
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  default: (props: Record<string, unknown>) => <img {...(props as object)} />,
}));

describe("ProductCard", () => {
  it("renders name, summary and an accessible details link", () => {
    const p = products.find((x) => x.slug === "eto-sterilizer")!;
    render(<ProductCard product={p} index={4} />);
    expect(screen.getByRole("heading", { name: "ETO Sterilizer" })).toBeInTheDocument();
    expect(screen.getByText(p.summary!)).toBeInTheDocument();
    const link = screen.getByRole("link", { name: /view details: eto sterilizer/i });
    // trailingSlash is applied by the Next build (verified in e2e); unit env renders it without
    expect(link.getAttribute("href")).toMatch(/^\/eto-sterilizer\/?$/);
    expect(screen.getByText("05")).toBeInTheDocument();
    expect(screen.getByRole("img")).toHaveAttribute("alt", "ETO Sterilizer manufactured by JB Brothers");
  });

  it("shows a placeholder (no fake photo) for coming-soon products", () => {
    const p = products.find((x) => x.slug === "tray-dryer")!;
    render(<ProductCard product={p} index={12} />);
    expect(screen.getByText("Photo coming soon")).toBeInTheDocument();
    expect(screen.getByText("Details coming soon.")).toBeInTheDocument();
  });
});
