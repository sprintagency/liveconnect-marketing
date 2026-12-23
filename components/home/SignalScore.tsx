import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import SignalScoreMark from "@/components/site/SignalScoreMark";

const POINTS = [
  { title: "Quality over volume", body: "Real intros beat empty saves." },
  { title: "Always explained", body: "Five sub scores show why." },
  { title: "Comparable event to event", body: "Track it over time." },
  { title: "Private by design", body: "A personal score is only ever shown to its owner." },
];

// Sub scores must stay consistent with SCORE under the live model on
// /signalscore. Enter them there to check before changing either.
const SCORE = 82;
const BARS = [
  { label: "Inclusion", value: 84 },
  { label: "Reciprocity", value: 78 },
  { label: "Relevance", value: 86 },
  { label: "Connectivity", value: 81 },
  { label: "Conversion", value: 79 },
];

const RING = 2 * Math.PI * 54;

export default function SignalScore() {
  return (
    <section id="signalscore" className="on-dark section-y bg-charcoal text-cream">
      <div className="shell grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="type-title">Did the room actually connect?</h2>
          <p className="type-lead mt-6 max-w-[540px] text-on-dark">
            SignalScore™ turns a night of networking into one explainable number
            from 0 to 100, for the whole event and privately for each attendee.
            It rewards mutual, relevant introductions over raw activity.
          </p>
          <dl className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {POINTS.map((p) => (
              <div key={p.title}>
                <dt className="text-[16px] font-bold">{p.title}</dt>
                <dd className="mt-1 text-[15px] leading-[1.5] text-on-dark">{p.body}</dd>
              </div>
            ))}
          </dl>
          <Link
            href="/signalscore"
            className="group mt-10 inline-flex items-center gap-2.5 py-1 text-[16px] font-bold text-teal"
          >
            See how SignalScore™ works
            <ArrowRight className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="rounded-[28px] border border-line-dark bg-charcoal-2 p-6 sm:p-10">
          <div className="flex items-center justify-between gap-4">
            <span className="font-display text-[20px]">
              <SignalScoreMark />
            </span>
            <span className="text-[14px] text-on-dark">
              <span className="font-bold text-teal">Up 6</span> on last event
            </span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
            <div className="relative h-[156px] w-[156px] flex-none">
              <svg viewBox="0 0 120 120" className="-rotate-90" aria-hidden="true">
                <circle cx="60" cy="60" r="54" fill="none" stroke="var(--color-line-dark)" strokeWidth="6" />
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke="var(--color-teal)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={RING}
                  strokeDashoffset={RING * (1 - SCORE / 100)}
                />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center pt-1 font-display text-[62px] leading-none tracking-[-0.04em]">
                {SCORE}
              </span>
            </div>
            <div className="min-w-[180px] flex-1">
              <div className="type-card">Strong room</div>
              <p className="mt-2 text-[15px] leading-[1.5] text-on-dark">
                Most people left with at least one mutual, relevant connection.
              </p>
            </div>
          </div>

          <dl className="mt-9 flex flex-col gap-4">
            {BARS.map((b) => (
              <div key={b.label} className="grid grid-cols-[104px_1fr_28px] items-center gap-4 text-[15px]">
                <dt className="text-light-dark">{b.label}</dt>
                <dd className="contents">
                  <span className="h-1.5 rounded-full bg-line-dark">
                    <span className="block h-full rounded-full bg-teal" style={{ width: `${b.value}%` }} />
                  </span>
                  <span className="text-right font-bold tabular-nums">{b.value}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
