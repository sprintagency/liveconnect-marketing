# LiveConnect — Brand & Build Style Guide

A complete, self-contained spec for building a **new** website in the exact visual
style of **liveconnectusa.com**. Hand this whole `brand-kit/` folder to a fresh
Claude Code session; everything needed (tokens, typography rules, component
recipes, logos, fonts) is here. Copy values verbatim — the look depends on the
details (especially the typography rules in §3).

- **Logos**: `brand-kit/logos/` (see §11 for which is which)
- **Fonts**: `brand-kit/fonts/` (for OG image generation / offline use)
- **The whole stylesheet to copy**: §5

---

## 1. Brand in one line

Stark **cream + near-black enterprise** palette (Uber-like restraint) with a single
**teal** accent used sparingly: primary buttons, active states, live dots. Avoid large teal fills. Display type is **Nexa** (light, tight, confident);
body/UI is **Inter**. Dark sections use a flat warm near-black, not pure
black. Rounded corners everywhere (14–30px). Soft, low, warm shadows.

Voice: plain, direct, benefit-first. Short sentences. No hype words, no jargon.

---

## 2. Tech stack (what the reference site uses)

- **Next.js 16** (App Router, Turbopack), **React 19**, **TypeScript**
- **Tailwind CSS v4** (CSS-first config via `@theme` in the stylesheet — there is
  **no `tailwind.config.js`**; tokens are CSS variables)
- Fonts: **Inter** via `next/font/google`; **Nexa** via a licensed Adobe
  Fonts (Typekit) `<link>` in the `<head>`
- Icons: hand-rolled inline SVG components (stroke style, see §9)
- Deploy: Vercel

You can rebuild the same look in any framework — the design system is plain CSS +
utility classes. If not using Tailwind, translate the utilities to equivalent CSS
using the tokens in §4.

---

## 3. Typography — READ THIS, it's the make-or-break

Two rules give the site its "designed" feel. Skipping them is why generated
sites look off.

### 3a. Two families
| Role | Family | Notes |
|---|---|---|
| Display (h1–h4, numbers, wordmarks, CTA labels) | **Nexa** | Used at `font-weight: 400` ("normal") for that light, airy display look. Falls back to Inter. |
| Body, paragraphs, UI, chips, form fields | **Inter** | Weights 400/500/600/700/800. |

- Tailwind classes: `font-display` (Nexa) and the default body font (Inter).
- **Headings use `font-normal` (400), not bold** — Nexa at 400 is the signature look.
  Only wordmarks mix weights (e.g. "Signal**Score**": normal + bold).

### 3b. Tight line-height on display type
Headings must be **`line-height: 1.08`** by default (set once on `h1–h4` in base
CSS — see §5). Browser-default 1.5 on a 44px heading looks amateur. Hero/large
display can go tighter (`1.02–1.05`). Body copy is **`1.55`**.

Use the four type utilities from `globals.css`; do not hand-size headings:
`type-hero` (page H1), `type-title` (every section H2), `type-card` (card and
sub headings), `type-lead` (intro paragraphs). Section headings stand alone,
left aligned, with no all-caps eyebrow above them.

---

## 4. Color tokens

Copy the `@theme` block from §5. Reference:

| Token | Hex | Usage |
|---|---|---|
| `ink` | `#14130d` | Text on teal buttons |
| `ink-text` | `#1a1912` | Primary text on light surfaces |
| `charcoal` | `#16150f` | The one dark background: nav, hero, dark sections, footer |
| `charcoal-2` | `#211f17` | Cards on dark |
| `line-dark` | `#38342a` | Rules and borders on dark |
| `cream` | `#f4f0e8` | Page background |
| `cream-2` | `#e9e4da` | Tinted panels |
| `paper` | `#fcfaf6` | Raised cards, app screens, form fields |
| `border` | `#ddd6c8` | Rules and borders on light |
| `body` / `muted` | `#5c574c` / `#6b6659` | Body / secondary text on light |
| `on-dark` / `light-dark` | `#b1aa9c` / `#cec7b8` | Body text / nav links on dark |
| **`teal`** | **`#08c888`** | Fills, and text on DARK only |
| **`teal-ink`** | **`#046b4a`** | Accent text and icons on LIGHT |

Never set `teal` text on cream: it is 1.9:1. Use `teal-ink` (5.8:1).

Backgrounds are flat. No gradients, glows or colored shadows. The only shadow is
a soft neutral one under a phone mock. Pages move dark, light, dark in long
stretches rather than alternating every section.

---

## 5. The stylesheet

Copy `app/globals.css`. It is the single source of truth for tokens, type and
layout utilities, focus styles and motion.

---

## 6. Font wiring (Next.js example)

**`app/layout.tsx`** — Inter via `next/font`, Nexa via Typekit link:

```tsx
import { Inter } from "next/font/google";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://use.typekit.net" />
        <link rel="preconnect" href="https://p.typekit.net" />
        {/* Replace with YOUR Adobe Fonts (Typekit) Nexa kit URL */}
        <link rel="stylesheet" href="https://use.typekit.net/own8wil.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

> **Nexa licensing:** Nexa is a commercial font. The reference site loads it from a
> licensed Adobe Fonts kit (`use.typekit.net/own8wil.css`). For a new project, use
> **your own** Typekit kit that includes Nexa. The `brand-kit/fonts/*.woff` files
> here are for **build-time OG image rendering only** (see §12) — do not self-host
> them on the web without a license. If you have no Nexa license, the stack falls
> back to Inter cleanly (headings just render in Inter 400).

---

## 7. Layout conventions

- Gutters and max width: the `shell` utility (1200px of content) on every section.
- Vertical rhythm: the `section-y` utility. When two neighbours share a
  background, the second drops its top padding.
- Desktop two-column layouts start at `lg`; below that, stack.
- Radii: panels and cards `28px`, photos `24px`, fields `14px`, buttons and chips full.

---

## 8. Components

- **Button** (`components/site/Button.tsx`): the only CTA style. Variants
  `primary`, `onDark`, `onLight`; sizes `md`, `sm`.
- **PhoneFrame + screens** (`components/device/`): every product mock. Set
  `brand` / `onBrand` to recolor the whole app inside.
- **SignalScoreMark** (`components/site/SignalScoreMark.tsx`): the wordmark in type.
- Add `on-dark` to dark sections so focus rings switch to teal.

---

## 9. Icons

Inline SVG React components, `viewBox="0 0 24 24"`, `fill="none"`,
`stroke="currentColor"`, `stroke-width: 2` (2.4 for arrows/checks),
round line caps/joins. So icons inherit `text-*` color (usually `text-teal`).
Set used on the reference site: Arrow, Search, Users, UsersPlus, Bolt (filled),
Broadcast, Message, IdCard, Mic, PlusCircle, Lock, Star, Download, Wifi,
CheckCircle. Use [lucide](https://lucide.dev) equivalents or copy the same paths —
the visual weight (2px round stroke) is what matters.

---

## 10. Motion

Motion only shows something happening: a person checking in (`row-in`), a screen
changing (`screen-in`), a step advancing (`step-progress`). Nothing loops or
floats for decoration. All of it is disabled under `prefers-reduced-motion`.

---

## 11. Assets (`brand-kit/logos/`)

| File | What it is | Use on |
|---|---|---|
| `liveconnect_clr_w.svg` | Full logo (pin + wordmark), **light** version | dark backgrounds (nav, footer, hero) |
| `liveconnect_clr_drk.svg` | Full logo, **dark** version | light/cream backgrounds |
| `live_connect_white.svg` | White monochrome logo | dark, single-color contexts |
| `live_connect_lockup.svg` | Alternate lockup | flexible |
| `signal_score_logo.svg` | "SignalScore™" wordmark | product feature section |
| `signal_score_W.svg` | SignalScore wordmark, light | dark sections |
| `favicon.svg` / `icon.svg` | Favicon / app icon (teal pin) | browser tab / `app/icon.svg` |

Logos keep aspect ratio: set a fixed `height` and `width:auto` (e.g. nav logo
`height:30px`). Photography on the reference site (event crowds, headshots) is
project-specific stock — **swap in your own imagery**; keep the treatment (cover
crop, `24px` corners, captions below the photo and never on top of it).

---

## 12. Open Graph / social image

Generated at build with `next/og` (`ImageResponse`), 1200×630, Node runtime,
reading local font + image files. The design: dark brand gradient (left) with a
**Nexa** headline + subhead, event photo (right) under a left-fade gradient, and a
glassy "N people here now" pill top-right. Fonts are read from disk
(`brand-kit/fonts/Nexa-Light.woff` as Nexa 400, `Inter-400.woff` /
`Inter-700.woff`) and passed to `ImageResponse({ fonts: [...] })`.

Key implementation notes:
- File conventions: `app/opengraph-image.tsx` (+ `app/twitter-image.tsx` that
  re-exports `{ default, alt, size, contentType }`).
- Inside `ImageResponse` you **must** use `<img>` (not `next/image`), every element
  with >1 child needs `display:flex`, and images are embedded as base64 data URIs
  read from disk with `node:fs/promises`.
- `export const size = { width: 1200, height: 630 }`, `contentType = "image/png"`.
- Add `twitter: { card: "summary_large_image", … }` to root `metadata`.

(The reference project's `app/opengraph-image.tsx` is a working copy of this pattern.)

---

## 13. Quick-start checklist for the new site

1. Scaffold Next.js 16 + Tailwind v4 + TS.
2. Copy `app/globals.css` (§5). Wire fonts per §6 (use your own Nexa Typekit kit).
3. Drop `brand-kit/logos/*` into `public/assets/` and set `app/icon.svg` + `public/favicon.svg`.
4. Build sections using §8 recipes; obey the typography rules in §3.
5. Add the OG image per §12 (fonts from `brand-kit/fonts/`).
6. Keep teal for accents only; keep backgrounds flat (§4); respect reduced motion.
