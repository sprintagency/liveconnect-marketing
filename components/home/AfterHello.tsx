import Image from "next/image";
import { Download, Lock } from "@/components/icons";

const VISIBILITY = [
  { field: "Work email", who: "Everyone in the room" },
  { field: "Mobile", who: "People I connect with" },
  { field: "Personal email", who: "Only me" },
];

/** What happens once two people have met: message, save, keep your profile. */
export default function AfterHello() {
  return (
    <section className="bg-cream pb-[clamp(72px,9vw,128px)]">
      <div className="shell">
        <h2 className="type-title max-w-[640px]">Everything after hello</h2>

        <div className="mt-12 grid gap-5 lg:grid-cols-2 lg:grid-rows-[auto_1fr]">
          {/* Messaging */}
          <article className="flex flex-col rounded-[28px] bg-cream-2 p-6 sm:p-10 lg:row-span-2">
            <h3 className="type-card">One intro, then a conversation</h3>
            <p className="mt-3 max-w-[440px] text-[16px] leading-[1.55] text-body">
              Send one intro message. The thread opens the moment they reply, so
              nobody&apos;s inbox fills up with cold pitches.
            </p>
            <div className="mt-10 flex flex-1 flex-col justify-end gap-4 text-[15px] leading-[1.5] sm:text-[16px]">
              <div className="ml-auto max-w-[85%] rounded-[22px] rounded-br-[6px] bg-charcoal px-5 py-4 text-cream">
                Hi Kevin, we were both at the founders table. I&apos;d love to
                hear how you&apos;re thinking about logistics this year.
              </div>
              <div className="flex items-center gap-3 py-1 text-[14px] text-muted">
                <span className="h-px flex-1 bg-ink-text/15" />
                <Lock size={14} />
                Thread opens when Kevin replies
                <span className="h-px flex-1 bg-ink-text/15" />
              </div>
              <div className="flex max-w-[92%] items-end gap-3">
                <Image
                  src="/assets/face-9.png"
                  alt=""
                  width={40}
                  height={40}
                  className="h-10 w-10 flex-none rounded-full bg-cream object-cover"
                />
                <div className="rounded-[22px] rounded-bl-[6px] bg-paper px-5 py-4">
                  Great meeting you! I&apos;m by the terrace for another half
                  hour if you want to talk now.
                </div>
              </div>
            </div>
          </article>

          {/* Contacts */}
          <article className="flex flex-col gap-8 rounded-[28px] border border-border bg-paper p-6 sm:p-10">
            <div>
              <h3 className="type-card">Contacts that land in your phone</h3>
              <p className="mt-3 text-[16px] leading-[1.55] text-body">
                Save anyone as a downloadable vCard, or tap to text them on the
                spot.
              </p>
            </div>
            <div className="mt-auto flex items-center gap-4">
              <Image
                src="/assets/face-7.png"
                alt=""
                width={56}
                height={56}
                className="h-14 w-14 rounded-full bg-cream-2 object-cover"
              />
              <div className="min-w-0 flex-1 leading-[1.4]">
                <div className="truncate text-[16px] font-bold">Priya Nair</div>
                <div className="truncate text-[14px] text-muted">Ridgeway Freight</div>
              </div>
              <span className="inline-flex h-10 items-center gap-2 rounded-full bg-cream-2 px-4 text-[14px] font-semibold">
                <Download size={16} /> vCard
              </span>
            </div>
          </article>

          {/* Profile */}
          <article className="flex flex-col gap-8 rounded-[28px] border border-border bg-paper p-6 sm:p-10">
            <div>
              <h3 className="type-card">One profile, every event</h3>
              <p className="mt-3 text-[16px] leading-[1.55] text-body">
                Build it once and it travels with you. You choose who sees your
                contact details.
              </p>
            </div>
            <dl className="mt-auto text-[15px]">
              {VISIBILITY.map((v) => (
                <div key={v.field} className="flex justify-between gap-4 border-t border-border py-3 last:pb-0">
                  <dt className="font-semibold">{v.field}</dt>
                  <dd className="text-right text-muted">{v.who}</dd>
                </div>
              ))}
            </dl>
          </article>
        </div>
      </div>
    </section>
  );
}
