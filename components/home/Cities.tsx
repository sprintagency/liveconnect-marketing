import { cities } from "@/lib/people";
import { links } from "@/lib/links";
import Button from "@/components/site/Button";

/** Closing block: where we are, then the two ways in. Runs into the footer. */
export default function Cities() {
  return (
    <section id="cities" className="on-dark bg-charcoal text-cream">
      <div className="shell section-y">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="type-title">
              Fort Worth today.
              <br />
              The country next.
            </h2>
            <p className="type-lead mt-6 max-w-[460px] text-on-dark">
              We&apos;re live in Fort Worth and rolling into cities across the
              U.S. Be the first room we open in yours.
            </p>
          </div>
          <ul className="grid grid-cols-2 content-start gap-x-8 font-display text-[19px] tracking-[-0.01em] text-on-dark sm:text-[22px]">
            <li className="flex items-center gap-3 border-b border-line-dark py-4 text-cream">
              Fort Worth
              <span className="rounded-full bg-teal px-2.5 py-[5px] font-body text-[12px] font-bold leading-none tracking-normal text-ink">
                Live
              </span>
            </li>
            {cities.map((c) => (
              <li key={c} className="border-b border-line-dark py-4">
                {c}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-[clamp(72px,9vw,120px)] flex flex-col gap-8 rounded-[28px] bg-cream p-7 text-ink-text sm:p-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="type-title">Ready to meet the room?</h2>
            <p className="type-lead mt-4 max-w-[480px] text-body">
              Create your profile in under a minute, then pull it up at your
              next event.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href={links.getStarted}>
              Get started free
            </Button>
            <Button href={links.contact} variant="onLight">
              I run events
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
