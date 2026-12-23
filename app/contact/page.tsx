import type { Metadata } from "next";
import Nav from "@/components/site/Nav";
import Footer from "@/components/site/Footer";
import { Check } from "@/components/icons";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Talk to our team",
  description:
    "Bring LiveConnect to your events. Tell us about your organization and we'll set you up with a white-label room of your own.",
};

const BENEFITS = [
  "Your branding, from splash screen to profile card",
  "Live check in, exports, and attendance stats",
  "A dedicated contact on our team",
];

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main id="main" className="grid lg:min-h-[calc(100svh-72px)] lg:grid-cols-2">
        <div className="bg-charcoal text-cream">
          <div className="px-5 py-14 md:px-8 md:py-20 lg:ml-auto lg:max-w-[632px] lg:pr-20">
            <h1 className="type-title">Let&apos;s bring LiveConnect to your events</h1>
            <p className="type-lead mt-6 max-w-[460px] text-on-dark">
              Tell us about your organization and the events you run. Our team
              will get you set up with a white label room of your own, usually
              within a few days.
            </p>
            <ul className="mt-9 flex flex-col gap-3.5">
              {BENEFITS.map((b) => (
                <li key={b} className="flex gap-3 text-[16.5px] leading-[1.45]">
                  <Check size={20} strokeWidth={2.4} className="mt-[2px] flex-none text-teal" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-cream">
          <div className="px-5 py-14 md:px-8 md:py-20 lg:max-w-[632px] lg:pl-20">
            <h2 className="type-card">Talk to our team</h2>
            <p className="mt-2.5 text-[16px] text-body">
              We&apos;ll reply within one business day.
            </p>
            <ContactForm />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
