import { about, company, exportContent, faqs, mdsDesk, quality, rnd } from "@/data/site-content";
import { productHref, products } from "@/data/products";
import { builtRoutes } from "@/lib/routes";

/**
 * /llms.txt — a plain-text brief for AI answer engines (GEO), generated from the
 * same verified data as the site so it can never drift from published content.
 * Links only to routes that exist (lib/routes.ts).
 */
export const dynamic = "force-static";

export function GET() {
  const u = (p: string) => `${company.url}${p}`;
  const lines = [
    `# ${company.name}`,
    "",
    `> ${company.name} is a food processing machinery manufacturer in Ahmedabad, Gujarat, India, established in ${company.established} by ${company.founder}. It builds steam sterilizers, ETO sterilizers, MBR fumigation machines, blenders, mixers, dryers and food handling equipment, and exports to European, African, Russian and other Asian countries.`,
    "",
    "## Company facts",
    `- Established: ${company.established}, Ahmedabad (founder: ${company.founder})`,
    `- Partners: ${company.partners.map((p) => `${p.name}, ${p.qualification}`).join("; ")}`,
    `- Total land area: ${company.landAreaSqFt.toLocaleString("en-IN")} sq.ft.; constructed area: ${company.constructedAreaSqFt.toLocaleString("en-IN")} sq.ft.`,
    ...about.achievements.map((a) => `- Award: ${a}`),
    `- Quality: ${quality.labs}`,
    `- R&D: ${rnd}`,
    `- Export: ${exportContent.focus}`,
    "",
    "## Contact",
    `- Address: ${company.address.lines.join(" ")} ${company.address.region}`,
    `- Phone: ${company.phone.display}; Mobile: ${company.mobiles.map((m) => m.display).join(" / ")}; Fax: ${company.fax}`,
    `- Email: ${company.email}`,
    "",
    "## Products",
    ...products.map((p) => `- [${p.name}](${u(productHref(p.slug))})${p.summary ? `: ${p.summary}` : " (details coming soon)"}`),
    "",
    "## Message from the Managing Director",
    ...mdsDesk.map((p) => `> ${p}`),
    "",
    "## FAQ",
    ...faqs.flatMap((f) => [`### ${f.q}`, f.a, ""]),
    "## Pages",
    ...[...builtRoutes].filter((p) => !products.some((x) => productHref(x.slug) === p)).map((p) => `- [${p === "/" ? "Home" : p}](${u(p)})`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
