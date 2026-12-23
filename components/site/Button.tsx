import type { ReactNode } from "react";
import Link from "next/link";

const VARIANTS = {
  primary: "bg-teal text-ink hover:bg-[#2ad79c]",
  /** Outline button for dark surfaces. */
  onDark: "border border-white/25 text-cream hover:border-white/50 hover:bg-white/5",
  /** Outline button for light surfaces. */
  onLight: "border border-ink-text/25 text-ink-text hover:border-ink-text/60",
} as const;

const SIZES = {
  md: "h-[52px] px-7 text-[16px]",
  sm: "h-[42px] px-5 text-[15px]",
} as const;

export function buttonClass(
  variant: keyof typeof VARIANTS = "primary",
  size: keyof typeof SIZES = "md",
) {
  return `inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-bold leading-none transition-colors duration-200 ${VARIANTS[variant]} ${SIZES[size]}`;
}

/** The site's only call-to-action style. Internal routes use next/link. */
export default function Button({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
}: {
  href: string;
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
  className?: string;
  children: ReactNode;
}) {
  const cls = `${buttonClass(variant, size)} ${className}`;
  return href.startsWith("/") ? (
    <Link href={href} className={cls}>
      {children}
    </Link>
  ) : (
    <a href={href} className={cls}>
      {children}
    </a>
  );
}
