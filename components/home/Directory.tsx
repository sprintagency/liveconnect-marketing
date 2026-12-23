"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Search, UsersPlus } from "@/components/icons";
import { people, ROOM_COUNT } from "@/lib/people";

const INDUSTRIES = ["Everyone", ...new Set(people.map((p) => p.industry))];

/** A working slice of the product: search, filter and save, on sample people. */
export default function Directory() {
  const [query, setQuery] = useState("");
  const [industry, setIndustry] = useState("Everyone");
  const [saved, setSaved] = useState<string[]>([]);

  const q = query.trim().toLowerCase();
  const results = people.filter(
    (p) =>
      (industry === "Everyone" || p.industry === industry) &&
      `${p.name} ${p.role} ${p.company} ${p.industry}`.toLowerCase().includes(q),
  );

  const toggle = (name: string) =>
    setSaved((s) => (s.includes(name) ? s.filter((n) => n !== name) : [...s, name]));

  return (
    <section id="directory" className="bg-cream pb-[clamp(72px,9vw,128px)]">
      <div className="shell">
        <div className="grid items-end gap-x-20 gap-y-5 lg:grid-cols-2">
          <h2 className="type-title">See who&apos;s in the room</h2>
          <p className="type-lead max-w-[520px] text-body">
            The directory updates the moment someone checks in. Go ahead, work
            this one: search it, filter it, save someone.
          </p>
        </div>

        <div className="mt-12 rounded-[28px] border border-border bg-paper p-4 sm:p-7">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <label className="relative block lg:w-[330px] lg:flex-none">
              <span className="sr-only">Search by name, company, or role</span>
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name, company, or role"
                className="h-12 w-full rounded-full border border-border bg-cream pl-11 pr-4 text-[16px] placeholder:text-muted"
              />
            </label>
            <div
              role="group"
              aria-label="Filter by industry"
              className="-mx-4 flex gap-2 overflow-x-auto px-4 py-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
            >
              {INDUSTRIES.map((name) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={industry === name}
                  onClick={() => setIndustry(name)}
                  className={`h-10 flex-none rounded-full px-4 text-[14px] font-semibold transition-colors ${
                    industry === name
                      ? "bg-charcoal text-cream"
                      : "bg-cream text-body hover:bg-cream-2 hover:text-ink-text"
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          <ul className="mt-5 grid content-start gap-x-10 border-t border-border sm:min-h-[270px] sm:grid-cols-2 lg:grid-cols-3">
            {results.map((p) => {
              const on = saved.includes(p.name);
              return (
                <li key={p.name} className="flex items-center gap-4 border-b border-border py-[17px]">
                  <Image
                    src={p.face}
                    alt=""
                    width={56}
                    height={56}
                    className="h-14 w-14 flex-none rounded-full bg-cream-2 object-cover"
                  />
                  <div className="min-w-0 flex-1 leading-[1.4]">
                    <div className="truncate text-[16px] font-bold">{p.name}</div>
                    <div className="truncate text-[14px] text-body">{p.role}</div>
                    <div className="truncate text-[14px] text-muted">{p.company}</div>
                  </div>
                  <button
                    type="button"
                    aria-pressed={on}
                    aria-label={on ? `Remove ${p.name} from saved` : `Save ${p.name}`}
                    onClick={() => toggle(p.name)}
                    className={`flex h-11 w-11 flex-none items-center justify-center rounded-full transition-colors ${
                      on ? "bg-charcoal text-cream" : "bg-teal text-ink hover:bg-[#2ad79c]"
                    }`}
                  >
                    {on ? <Check size={18} strokeWidth={2.6} /> : <UsersPlus size={18} strokeWidth={2.2} />}
                  </button>
                </li>
              );
            })}
            {results.length === 0 && (
              <li className="col-span-full py-14 text-center text-[16px] text-body">
                Nobody here matches that.{" "}
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setIndustry("Everyone");
                  }}
                  className="font-bold text-teal-ink underline underline-offset-4"
                >
                  Show everyone
                </button>
              </li>
            )}
          </ul>

          <p aria-live="polite" className="mt-5 text-[14px] text-muted">
            {saved.length > 0
              ? `${saved.length} saved to your contacts. In the app, each one downloads as a vCard.`
              : `Showing ${results.length} of ${ROOM_COUNT} in a sample room.`}
          </p>
        </div>
      </div>
    </section>
  );
}
