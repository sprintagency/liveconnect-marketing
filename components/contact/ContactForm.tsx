"use client";

import { useState } from "react";
import { buttonClass } from "@/components/site/Button";
import { ArrowRight, Check } from "@/components/icons";

const EVENT_TYPES = [
  "Conference or summit",
  "Corporate gathering",
  "Trade show or expo",
  "Chamber or member network",
  "Fundraiser or charity event",
  "Something else",
];

const FALLBACK_MAILTO =
  "mailto:graham@madebysprint.com,isabel.cable@accessfortworth.com";

type Status = "idle" | "submitting" | "sent" | "error";

const labelCls = "text-[15px] font-semibold";
const fieldCls =
  "h-[52px] w-full rounded-[14px] border border-[#8f8979] bg-paper px-4 text-[16px] text-ink-text transition-colors hover:border-ink-text";
const optional = <span className="font-normal text-muted"> (optional)</span>;

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="mt-8 rounded-[24px] bg-cream-2 p-7 sm:p-8">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-teal text-ink">
          <Check size={22} strokeWidth={3} />
        </span>
        <div className="type-card mt-5">Thanks, your message is on its way</div>
        <p className="mt-3 text-[16px] leading-[1.55] text-body">
          Our team will get back to you within one business day. If you need us
          sooner, email{" "}
          <a href={FALLBACK_MAILTO} className="font-semibold text-teal-ink underline underline-offset-4">
            graham@madebysprint.com
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className={labelCls}>Full name</span>
          <input name="name" type="text" autoComplete="name" required placeholder="Jane Doe" className={fieldCls} />
        </label>
        <label className="flex flex-col gap-2">
          <span className={labelCls}>Work email</span>
          <input name="email" type="email" autoComplete="email" required placeholder="you@org.com" className={fieldCls} />
        </label>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className={labelCls}>Organization{optional}</span>
          <input name="org" type="text" autoComplete="organization" placeholder="Your company or chamber" className={fieldCls} />
        </label>
        <label className="flex flex-col gap-2">
          <span className={labelCls}>Event type</span>
          <select
            name="etype"
            className={`${fieldCls} appearance-none bg-[url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='16'%20height='16'%20fill='none'%20stroke='%231a1912'%20stroke-width='2'%20stroke-linecap='round'%3E%3Cpath%20d='m3.5%206%204.5%204.5L12.5%206'/%3E%3C/svg%3E")] bg-[position:right_16px_center] bg-no-repeat pr-11`}
            defaultValue={EVENT_TYPES[0]}>
            {EVENT_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="flex flex-col gap-2">
        <span className={labelCls}>How can we help?{optional}</span>
        <textarea
          name="message"
          rows={4}
          placeholder="Tell us about your events and what you're looking for."
          className={`${fieldCls} h-auto min-h-[132px] resize-y py-3.5 leading-[1.5]`}
        />
      </label>

      {status === "error" && (
        <p role="alert" className="text-[15px] font-semibold leading-[1.5] text-[#a3341f]">
          Something went wrong sending your message. Please email us directly at{" "}
          <a href={FALLBACK_MAILTO} className="underline">
            graham@madebysprint.com
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className={`${buttonClass()} mt-2 w-full disabled:cursor-not-allowed disabled:opacity-60`}
      >
        {status === "submitting" ? "Sending…" : "Send to our team"}
        {status !== "submitting" && <ArrowRight />}
      </button>
    </form>
  );
}
