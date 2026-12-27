# Design System Master File — Vercel Dark & Liquid Glass

**Project:** Weerakorn Leartsirisorn Portfolio
**Style:** Vercel Dark Minimalism + Liquid Glass Optics

---

## Color & Surface Tokens

| Token | Value | Role |
|-------|-------|------|
| `--bg` | `#000000` | Pure black canvas (`html`) |
| `--bg-subtle` | `#0a0a0a` | Opaque fallback (`prefers-reduced-transparency`) |
| `--fg` | `#ededed` | Primary white text & primary CTA fill |
| `--fg-muted` | `#a1a1a1` | Secondary body text |
| `--fg-subtle` | `#8f8f8f` | Eyebrows, dates, indexes, footer copy |
| `--border` | `rgba(255, 255, 255, 0.10)` | Hairline borders & section dividers |
| `--border-strong` | `rgba(255, 255, 255, 0.16)` | Hover borders & glass edges |
| `--surface` | `rgba(255, 255, 255, 0.03)` | Frosted card fill |
| `--surface-hover` | `rgba(255, 255, 255, 0.06)` | Nav link & subtle hover fill |
| `--accent` | `#52a8ff` | Highlight tags & focus accent |
| `--success` | `#3ecf8e` | Status indicator dot & copy confirmation |
| `--focus` | `#52a8ff` | Keyboard `:focus-visible` ring (2px, 3px offset) |
| `--glow-blue` | `#0070f3` | Hero & ambient radial glow |
| `--glow-violet` | `#7928ca` | Hero & ambient radial glow |
| `--glow-pink` | `#ff0080` | Hero & ambient radial glow |
| `--glow-cyan` | `#50e3c2` | Hero radial glow |

## Radius & Spacing Scale

- **Radii:** `--radius-sm: 8px`, `--radius-md: 12px`, `--radius-lg: 20px`, `--radius-xl: 28px`, `--radius-full: 9999px`
- **Spacing:** `--space-1: 4px`, `--space-2: 8px`, `--space-3: 16px`, `--space-4: 24px`, `--space-5: 32px`, `--space-6: 48px`, `--space-7: 72px`, `--space-8: 96px`

## Typography

- **Sans (`--font-sans`):** `'Geist', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif`
- **Mono (`--font-mono`):** `'Geist Mono', ui-monospace, SFMono-Regular, Menlo, monospace`
- Minimum text size is `12px` across all elements.
- Headings use tight tracking (`-0.045em` hero, `-0.035em` sections, `-0.02em` cards).

## Liquid Glass & Frosted Material Rules

1. **Liquid Refraction (`.glass.glass--liquid`):** Applied **only** to the floating nav bar (`.site-nav__inner`) and hero card (`.hero-card`).
   - Base `.glass` provides frosted `backdrop-filter: blur(16px) saturate(180%)`, directional specular sheen (`::before`), and inner bevel highlights.
   - Real SVG displacement refraction (`backdrop-filter: url(#liquid-glass) blur(2px) saturate(180%) brightness(1.06)`) is gated behind `html.supports-refraction` (set via feature/UA check in `<head>` for Chromium browsers when `prefers-reduced-transparency: reduce` is not active).
   - Never apply `display: none` to the SVG filter container (`.svg-defs`); Chromium skips filters inside hidden SVGs.
   - Tune refraction intensity via `scale` on `<feDisplacementMap>` (default `45`, recommended `30–60`).
2. **Frosted Cards (`.card`):** Applied to value strip items, project cards, experience/education cards, skill cards, and the contact panel.
   - Uses `backdrop-filter: blur(12px)`, `1px solid var(--border)`, and a pointer-tracked radial spotlight via `::after` (`--mx`, `--my`).
   - `.glass::before` and `.card::after` use distinct pseudo-elements so `.card.glass` (contact panel) composes cleanly.
3. **Backdrop Visibility:** Never place opaque backgrounds on `body`, `.section`, `.section--tinted`, or `.site-footer` so the fixed `.ambient` backlight remains visible behind frosted surfaces.
4. **No Nested Glass:** Do not nest a `backdrop-filter` element inside another `backdrop-filter` element (e.g., `.hero-badge` uses a translucent dark pill without backdrop blur).
5. **Fallbacks:**
   - `@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)))` falls back to `rgba(20, 20, 20, 0.92)`.
   - `@media (prefers-reduced-transparency: reduce)` removes `backdrop-filter` and sets `#0a0a0a` opaque surfaces.

## Components

- **Buttons (`.btn`):** Pill-shaped (`--radius-full`), `min-height: 44px`, `14px/500`. `.btn--primary` is high-contrast white (`--fg`) with `#0a0a0a` text; `.btn--secondary` is dark translucent with hairline border. `.btn--sm` expands hit area to `>=44px` via `::after { inset: -4px }`.
- **Icons:** 16px (20px in value strip) inline Lucide SVGs with `stroke-width="1.5"` and `aria-hidden="true"`.

## Motion Rules

- **Easing & Timing:** `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)`, `--dur-fast: 150ms`, `--dur-med: 250ms`.
- **GPU-only properties:** Ambient hero orbs animate `transform` only (`orb-drift`); scroll reveals animate `opacity` and `transform` via `IntersectionObserver`.
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` disables all transitions/animations and immediately reveals `.reveal` elements.
