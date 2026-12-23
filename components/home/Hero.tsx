import Image from "next/image";
import { links } from "@/lib/links";
import Button from "@/components/site/Button";
import { ArrowRight } from "@/components/icons";
import HeroPhone from "./HeroPhone";

export default function Hero() {
  return (
    <section className="on-dark relative overflow-hidden bg-charcoal text-cream">
      <div className="shell relative z-10 lg:flex lg:min-h-[clamp(656px,calc(100svh-72px),800px)] lg:items-center">
        <div className="pb-12 pt-14 md:pt-20 lg:w-[54%] lg:py-20">
          <h1 className="type-hero">
            Meet the room.
            <br />
            <span className="text-teal">Not just a name&nbsp;tag.</span>
          </h1>
          <p className="type-lead mt-7 max-w-[480px] text-on-dark lg:max-w-[400px] xl:max-w-[480px]">
            LiveConnect turns every event into an open door. See exactly
            who&apos;s in the room, find the people who matter, and connect or
            save their details in a single tap.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href={links.getStarted}>
              Get started free
              <ArrowRight />
            </Button>
            <Button href={links.contact} variant="onDark">
              I run events
            </Button>
          </div>
          <p className="mt-6 text-[14.5px] text-on-dark">
            Runs in the browser. Nothing for guests to install.
          </p>
        </div>
      </div>

      {/* Photo bleeds off the page edge; the phone sits on its inside edge. */}
      <div className="relative flex h-[560px] justify-center sm:h-[620px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[42%] lg:justify-start">
        <Image
          src="/assets/event-mixer.png"
          alt="Guests laughing together at a rooftop evening mixer"
          fill
          preload
          sizes="(max-width: 1024px) 100vw, 42vw"
          className="object-cover object-[54%_50%] lg:object-[58%_50%]"
        />
        <div className="absolute inset-0 bg-charcoal/20" />
        <div className="relative mt-10 lg:my-auto lg:-ml-[118px]">
          <HeroPhone className="shadow-[0_30px_70px_rgba(0,0,0,0.45)]" />
        </div>
      </div>
    </section>
  );
}
