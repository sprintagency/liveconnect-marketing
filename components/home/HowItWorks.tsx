"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import PhoneFrame from "@/components/device/PhoneFrame";
import { CheckInScreen, ConnectScreen, FindScreen } from "@/components/device/screens";

const STEPS: { title: string; body: string; screen: ReactNode }[] = [
  {
    title: "Check in to the room",
    body: "Scan the code at the door and you appear on that event's live directory instantly. It's a web app, so there's nothing to install.",
    screen: <CheckInScreen />,
  },
  {
    title: "Find who matters",
    body: "Search the room by name, company, or industry, and see exactly who's here right now, updated the moment they walk in.",
    screen: <FindScreen />,
  },
  {
    title: "Connect in one tap",
    body: "Message, save a contact, or swap details instantly. The follow up is done before you've left the room.",
    screen: <ConnectScreen />,
  },
];

export default function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);

  // Auto-advance only while on screen, and never under reduced motion.
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => setPlaying(e.isIntersecting), {
      threshold: 0.4,
    });
    io.observe(el);
    // Taking control stops the tour for good.
    const stop = () => {
      io.disconnect();
      setPlaying(false);
    };
    el.addEventListener("pointerdown", stop);
    el.addEventListener("keydown", stop);
    return () => {
      io.disconnect();
      el.removeEventListener("pointerdown", stop);
      el.removeEventListener("keydown", stop);
    };
  }, []);

  return (
    <section id="how" className="section-y bg-cream">
      <div className="shell">
        <h2 className="type-title max-w-[620px]">From walking in to following up</h2>

        {/* Desktop: steps drive one phone */}
        <div ref={ref} className="mt-14 hidden grid-cols-2 items-stretch gap-20 lg:grid">
          <ol className="flex flex-col justify-center">
            {STEPS.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.title}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setActive(i)}
                    className="group block w-full py-8 text-left"
                  >
                    <span className="relative block h-px bg-border">
                      {on && (
                        <span
                          key={String(playing)}
                          onAnimationEnd={() => setActive((i + 1) % STEPS.length)}
                          className={`absolute -top-px left-0 h-[3px] w-full rounded-full bg-teal-ink ${playing ? "step-progress" : ""}`}
                        />
                      )}
                    </span>
                    <span
                      className={`mt-7 block font-display text-[30px] leading-[1.1] tracking-[-0.025em] transition-colors ${on ? "text-ink-text" : "text-muted group-hover:text-ink-text"}`}
                    >
                      {s.title}
                    </span>
                    <span className="mt-3 block max-w-[440px] text-[16.5px] leading-[1.55] text-body">
                      {s.body}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
          <div className="flex items-center justify-center rounded-[28px] bg-cream-2 py-14">
            <PhoneFrame className="shadow-[0_24px_50px_rgba(26,25,18,0.22)]">
              <div key={active} className="screen-in flex min-h-0 flex-1 flex-col">
                {STEPS[active].screen}
              </div>
            </PhoneFrame>
          </div>
        </div>
      </div>

      {/* Mobile: swipe through, each step with its own screen */}
      <ol tabIndex={0} aria-label="How it works, step by step" className="mt-10 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 [scrollbar-width:none] md:scroll-px-8 md:px-8 lg:hidden">
        {STEPS.map((s) => (
          <li key={s.title} className="flex w-[300px] flex-none snap-start flex-col sm:w-[340px]">
            <div className="flex h-[420px] justify-center overflow-hidden rounded-[24px] bg-cream-2 pt-8">
              <PhoneFrame>{s.screen}</PhoneFrame>
            </div>
            <h3 className="type-card mt-6">{s.title}</h3>
            <p className="mt-2.5 text-[16px] leading-[1.55] text-body">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
