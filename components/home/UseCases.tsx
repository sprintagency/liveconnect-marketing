import Image from "next/image";
import { eventTypes } from "@/lib/people";

const CASES = [
  {
    img: "event-keynote",
    pos: "object-[22%_100%]",
    alt: "A full auditorium applauding during a keynote",
    title: "Conferences & summits",
    body: "Turn a 2,000-seat keynote into a directory you can actually work.",
  },
  {
    img: "event-expo",
    pos: "object-[62%_100%]",
    alt: "Attendees with lanyards walking a busy expo floor",
    title: "Trade shows & expos",
    body: "Find buyers and partners on the floor before you walk past their booth.",
  },
  {
    img: "event-hero",
    pos: "object-[78%_100%]",
    alt: "Members chatting over coffee at a business mixer",
    title: "Chambers & corporate mixers",
    body: "Recurring events and client nights where people finally know who else showed up.",
  },
];

export default function UseCases() {
  return (
    <section id="usecases" className="bg-cream pb-[clamp(72px,9vw,128px)]">
      <div className="shell">
        <h2 className="type-title max-w-[620px]">Built for every kind of room</h2>
        <div className="mt-12 grid gap-x-5 gap-y-10 md:grid-cols-3">
          {CASES.map((c) => (
            <article key={c.title}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-cream-2 md:aspect-[4/5]">
                <Image
                  src={`/assets/${c.img}.png`}
                  alt={c.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className={`object-cover ${c.pos}`}
                />
              </div>
              <h3 className="type-card mt-6">{c.title}</h3>
              <p className="mt-2.5 max-w-[360px] text-[16px] leading-[1.55] text-body">{c.body}</p>
            </article>
          ))}
        </div>
        <p className="mt-12 max-w-[860px] text-[16px] leading-[1.7] text-body">
          <span className="font-bold text-ink-text">Also at home at: </span>
          {eventTypes.map((t) => t.toLowerCase()).join(", ")}.
        </p>
      </div>
    </section>
  );
}
