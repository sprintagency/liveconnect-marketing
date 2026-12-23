import type { CSSProperties, ReactNode } from "react";

/**
 * Device shell shared by every product mock. Screens read `--brand` and
 * `--on-brand`, so recoloring the frame recolors the whole app inside it.
 */
export default function PhoneFrame({
  children,
  brand = "#08c888",
  onBrand = "#14130d",
  dark = false,
  className = "",
}: {
  children: ReactNode;
  brand?: string;
  onBrand?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`relative h-[584px] w-[284px] flex-none select-none rounded-[46px] bg-[#0c0b08] p-[8px] ring-1 ring-white/15 ${className}`}
      style={{ "--brand": brand, "--on-brand": onBrand } as CSSProperties}
    >
      <div
        className={`relative flex h-full flex-col overflow-hidden rounded-[38px] ${dark ? "bg-charcoal text-cream" : "bg-paper text-ink-text"}`}
      >
        <div
          aria-hidden="true"
          className="flex h-[42px] flex-none items-center justify-between px-6 text-[12px] font-semibold"
        >
          <span>6:42</span>
          <span className="absolute left-1/2 top-[9px] h-[23px] w-[78px] -translate-x-1/2 rounded-full bg-[#0c0b08]" />
          <span className="flex items-end gap-[2px]">
            {[4, 6, 8, 10].map((h) => (
              <span key={h} className="w-[3px] rounded-[1px] bg-current" style={{ height: h }} />
            ))}
          </span>
        </div>
        <div className="flex min-h-0 flex-1 flex-col">{children}</div>
      </div>
    </div>
  );
}
