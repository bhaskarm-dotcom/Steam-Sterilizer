import { CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import type { DetailSection } from "@/data/product-details";

/** Renders a product's feature lists, specification tables and text blocks. */
export function DetailSections({ sections }: { sections: DetailSection[] }) {
  return (
    <div className="space-y-14">
      {sections.map((s) => (
        <section key={s.title} aria-labelledby={slug(s.title)}>
          <Reveal as="h2" id={slug(s.title)} className="font-display text-2xl font-extrabold text-indigo-900 sm:text-3xl">
            {s.title}
          </Reveal>

          {s.kind === "list" && (
            <Reveal as="ul" stagger={0.04} className="mt-6 grid gap-3 sm:grid-cols-2">
              {s.items.map((item) => (
                <li key={item} className="flex gap-3 rounded-2xl border border-steel-200 bg-white p-4 text-[0.95rem] leading-relaxed text-steel-600">
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-cyan-700" />
                  {item}
                </li>
              ))}
            </Reveal>
          )}

          {s.kind === "specs" && (
            <Reveal className="mt-6 overflow-hidden rounded-3xl border border-steel-200 bg-white">
              {s.intro && <p className="border-b border-steel-200 bg-steel-50 px-6 py-4 text-steel-600">{s.intro}</p>}
              <table className="w-full text-left text-[0.95rem]">
                <caption className="sr-only">{s.title}</caption>
                <tbody>
                  {s.rows.map((r, i) => (
                    <tr key={`${r.label}-${i}`} className="border-b border-steel-100 last:border-0 odd:bg-white even:bg-steel-50/60">
                      <th scope="row" className="w-2/5 px-6 py-4 align-top font-bold text-indigo-900">
                        {r.label}
                      </th>
                      <td className="px-6 py-4 align-top text-steel-600">{r.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
          )}

          {s.kind === "text" && (
            <Reveal className="mt-6 space-y-4 rounded-3xl border border-cyan-500/30 bg-cyan-100/40 p-6 leading-relaxed text-indigo-900">
              {s.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
          )}
        </section>
      ))}
    </div>
  );
}

function slug(title: string) {
  return "sec-" + title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
