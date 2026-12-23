"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { links } from "@/lib/links";
import Button from "./Button";
import SignalScoreMark from "./SignalScoreMark";

const NAV_LINKS = [
  { href: "/#how", label: "How it works" },
  { href: "/#directory", label: "The room" },
  { href: "/signalscore", label: <SignalScoreMark /> },
  { href: "/#organizers", label: "For organizers" },
  { href: "/#usecases", label: "Use cases" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="on-dark sticky top-0 z-50 border-b border-white/10 bg-charcoal text-cream">
      <div className="shell flex h-[72px] items-center justify-between gap-6">
        <Link href="/" aria-label="LiveConnect home" className="flex-none">
          <Image
            src="/assets/liveconnect_clr_w.svg"
            alt=""
            width={150}
            height={28}
            loading="eager"
            style={{ height: 28, width: "auto" }}
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-[15px] text-light-dark transition-colors hover:text-white"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-6 lg:flex">
          <a href={links.signIn} className="text-[15px] font-semibold transition-colors hover:text-teal">
            Sign in
          </a>
          <Button href={links.getStarted} size="sm">
            Get started
          </Button>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="-mr-2.5 flex h-11 w-11 items-center justify-center lg:hidden"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M3 8h18M3 16h18" />}
          </svg>
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full h-[calc(100dvh-72px)] overflow-y-auto bg-charcoal lg:hidden"
        >
          <div className="shell flex min-h-full flex-col pb-8 pt-4">
            <nav aria-label="Main" className="flex flex-col">
              {NAV_LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-white/10 py-5 font-display text-[24px] leading-none tracking-[-0.02em]"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="mt-auto flex flex-col gap-3 pt-10">
              <Button href={links.getStarted}>Get started free</Button>
              <Button href={links.signIn} variant="onDark">
                Sign in
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
