import Image from "next/image";
import Link from "next/link";
import { links } from "@/lib/links";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { href: "/#how", label: "How it works" },
      { href: "/#directory", label: "The room" },
      { href: "/signalscore", label: "SignalScore™" },
      { href: "/#usecases", label: "Use cases" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/#organizers", label: "For organizers" },
      { href: "/#cities", label: "Cities" },
      { href: links.contact, label: "Contact" },
      { href: "/privacy", label: "Privacy" },
    ],
  },
  {
    title: "Account",
    links: [
      { href: links.getStarted, label: "Get started" },
      { href: links.signIn, label: "Sign in" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="on-dark border-t border-white/10 bg-charcoal text-on-dark">
      <div className="shell pb-10 pt-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div className="max-w-[300px]">
            <Image
              src="/assets/liveconnect_clr_w.svg"
              alt="LiveConnect"
              width={150}
              height={28}
              style={{ height: 28, width: "auto" }}
            />
            <p className="mt-5 text-[15px] leading-[1.55]">
              The live networking app that turns every event into an open room.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
            {COLUMNS.map((c) => (
              <div key={c.title}>
                <h2 className="text-[15px] font-semibold text-cream">{c.title}</h2>
                <ul className="mt-3">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className="inline-block py-1.5 text-[15px] transition-colors hover:text-cream">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 text-[14px]">
          <span>© 2026 LiveConnect. All rights reserved.</span>
          <span className="flex items-center gap-2.5">
            Built by
            <Image
              src="/assets/sprint-logo.svg"
              alt="Sprint"
              width={70}
              height={17}
              style={{ height: 17, width: "auto" }}
            />
          </span>
        </div>
      </div>
    </footer>
  );
}
