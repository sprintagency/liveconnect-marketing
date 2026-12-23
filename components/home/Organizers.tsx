"use client";

import { useState } from "react";
import PhoneFrame from "@/components/device/PhoneFrame";
import { JoinScreen, RoomScreen, SpeakingScreen } from "@/components/device/screens";
import Button from "@/components/site/Button";
import { ArrowRight, Check } from "@/components/icons";
import { links } from "@/lib/links";
import { people } from "@/lib/people";

/* Sample organizations. Each pairing clears 4.5:1 for text on the brand color. */
const BRANDS = [
  { name: "Harbor Chamber", color: "#1f4fd8", on: "#ffffff" },
  { name: "Founders Table", color: "#f2762e", on: "#14130d" },
  { name: "Alder Gala", color: "#8a2f5f", on: "#ffffff" },
];

const CHECKS = [
  "Your branding, from splash screen to profile card",
  "Sponsor placements, like “Presented by”",
  "A dedicated contact on our team",
];

const TOOLS = [
  { title: "Pushed in real time", body: "A takeover hits every signed-in phone in the room the instant you flip it on." },
  { title: "Locked, full screen", body: "Attendees can't dismiss it, so the whole room looks up at the same moment." },
  { title: "Up to five speakers", body: "Spotlight a panel or a single keynote, live, while they're on stage." },
  { title: "Join requests feed", body: "Every tap on your call to action is captured for organized follow up." },
  { title: "Stats and CSV exports", body: "Live check in stats, plus attendee, connection graph, and join request exports." },
  { title: "Works on venue wifi", body: "Even when the wifi is patchy, the room list and badges keep updating." },
];

const TAKEOVERS = {
  speaking: { label: "Speaking now", screen: <SpeakingScreen /> },
  join: { label: "One tap join", screen: <JoinScreen /> },
};

export default function Organizers() {
  const [brand, setBrand] = useState(BRANDS[0]);
  const [takeover, setTakeover] = useState<keyof typeof TAKEOVERS>("speaking");

  return (
    <section id="organizers" className="section-y bg-cream">
      {/* White label */}
      <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="type-title">Run it under your own brand</h2>
          <p className="type-lead mt-6 max-w-[520px] text-body">
            LiveConnect is fully white label. Your logo, your colors, your
            event, powered by the same live directory.
          </p>
          <ul className="mt-8 flex flex-col gap-3.5">
            {CHECKS.map((c) => (
              <li key={c} className="flex gap-3 text-[16.5px] leading-[1.45]">
                <Check size={20} strokeWidth={2.4} className="mt-[2px] flex-none text-teal-ink" />
                {c}
              </li>
            ))}
          </ul>
          <Button href={links.contact} className="mt-10">
            Talk to our team
            <ArrowRight />
          </Button>
        </div>

        <div
          className="flex min-w-0 flex-col items-center gap-8 overflow-hidden rounded-[28px] pb-8 pt-10 min-[360px]:px-4 transition-colors duration-500"
          style={{ background: `color-mix(in oklab, ${brand.color} 16%, var(--color-cream-2))` }}
        >
          <PhoneFrame
            brand={brand.color}
            onBrand={brand.on}
            className="shadow-[0_24px_50px_rgba(26,25,18,0.22)]"
          >
            <RoomScreen title={brand.name} list={people.slice(2)} />
          </PhoneFrame>
          <div role="group" aria-label="Preview a brand" className="flex flex-wrap justify-center gap-2">
            {BRANDS.map((b) => {
              const on = b.name === brand.name;
              return (
                <button
                  key={b.name}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setBrand(b)}
                  className={`inline-flex h-11 items-center gap-2.5 rounded-full bg-paper pl-3 pr-4 text-[14px] font-semibold ring-2 transition-shadow ${on ? "ring-ink-text" : "ring-transparent hover:ring-ink-text/25"}`}
                >
                  <span className="h-5 w-5 rounded-full" style={{ background: b.color }} />
                  {b.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Takeovers: one switch, every phone */}
      <div className="shell mt-[clamp(72px,9vw,128px)] grid items-end gap-x-20 gap-y-6 lg:grid-cols-2">
        <h2 className="type-title">Own the room&apos;s attention</h2>
        <p className="type-lead max-w-[520px] text-body">
          When it counts, take over every phone in the room at once. Spotlight
          the speaker, or invite everyone to join.
        </p>
      </div>
      <div className="on-dark mt-12 overflow-hidden bg-charcoal pt-10 text-cream">
        <div role="group" aria-label="Choose a takeover" className="mx-auto flex w-max rounded-full bg-charcoal-2 p-1.5">
          {(Object.keys(TAKEOVERS) as (keyof typeof TAKEOVERS)[]).map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={takeover === k}
              onClick={() => setTakeover(k)}
              className={`h-11 rounded-full px-5 text-[15px] font-bold transition-colors sm:px-7 ${takeover === k ? "bg-teal text-ink" : "text-light-dark hover:text-white"}`}
            >
              {TAKEOVERS[k].label}
            </button>
          ))}
        </div>
        <div className="mt-10 flex h-[484px] justify-center gap-5 md:h-[510px] md:gap-8">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} aria-hidden={i !== 3}>
              <PhoneFrame dark>
                <div key={takeover} className="flex min-h-0 flex-1 flex-col">
                  {TAKEOVERS[takeover].screen}
                </div>
              </PhoneFrame>
            </div>
          ))}
        </div>
      </div>

      <dl className="shell mt-14 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
        {TOOLS.map((t) => (
          <div key={t.title}>
            <dt className="font-display text-[19px] font-bold tracking-[-0.01em]">{t.title}</dt>
            <dd className="mt-2 max-w-[340px] text-[15.5px] leading-[1.55] text-body">{t.body}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
