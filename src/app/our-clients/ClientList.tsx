"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { clientList } from "@/data/clients";

/** Full client register with a live filter (name or city). */
export function ClientList() {
  const [q, setQ] = useState("");
  const rows = useMemo(() => {
    const term = q.trim().toLowerCase();
    return term ? clientList.filter((c) => `${c.name} ${c.city}`.toLowerCase().includes(term)) : clientList;
  }, [q]);

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative block w-full sm:max-w-sm">
          <span className="sr-only">Filter clients by name or city</span>
          <Search aria-hidden="true" className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-steel-400" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Filter by name or city"
            className="w-full rounded-full border border-steel-200 bg-white py-3.5 pr-5 pl-13 text-base outline-none transition-[border-color,box-shadow] focus:border-brand-cyan focus:shadow-[0_0_0_4px_rgb(0_154_211/0.15)]"
          />
        </label>
        <p role="status" className="text-sm text-steel-600">
          Showing {rows.length} of {clientList.length} clients
        </p>
      </div>
      <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map((c) => (
          <li key={c.no} className="flex items-start gap-4 rounded-btn border border-steel-200 bg-white p-5">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-indigo-50 font-display text-xs font-bold text-indigo-700">
              {c.no}
            </span>
            <span>
              <span className="block font-bold text-indigo-900">{c.name}</span>
              <span className="block text-sm text-steel-600">{c.city}</span>
            </span>
          </li>
        ))}
      </ol>
      {rows.length === 0 && <p className="mt-8 text-steel-600">No clients match “{q}”.</p>}
    </div>
  );
}
