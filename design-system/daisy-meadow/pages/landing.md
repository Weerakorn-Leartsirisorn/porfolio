# Daisy Meadow — Landing Page Design Override

> Overrides `MASTER.md` with the verified botanical nature color palette (`--domain color`: Plant Care Tracker / Florist) paired with the verified **Pixel Art** style (`--domain style`) and **Press Start 2P / VT323 / Space Mono** typography (`--domain typography`).

## Palette Override (Sunlit Botanical Pixel Art)
- **Primary Meadow Green**: `#15803D` (`--color-primary`), On Primary: `#FFFFFF` (5.13:1 contrast)
- **Deep Forest Ink**: `#14532D` (`--color-ink`), Darkest Border/Shadow: `#0F2F1D`
- **Leaf Emerald**: `#22C55E` (`--color-secondary`)
- **Daisy Sun Gold**: `#FACC15` (decorative highlight), Accessible Amber CTA Accent: `#D97706` / `#B45309` with `#FFFFFF` or `#0F172A`
- **Parchment Card Surface**: `#FFFDF5` (`--color-surface`) with `#0F2F1D` text (14.8:1 contrast) and `#3F5E4B` muted text (6.5:1 contrast)
- **Soft Meadow Background**: `#F0FDF4` (`--color-bg`)
- **Pixel Border Token**: `--px: 4px`, stepped pixel corners via hard `box-shadow`, `image-rendering: pixelated`

## Hero & Background Contract
- Full-bleed pixel-art `<canvas>` rendering a multi-layered sunlit daisy meadow swaying in traveling wind waves.
- Foreground hero card sits over a soft readable framing without obscuring the lush swaying daisy field below.
- Interactive retro HUD lets visitors adjust **Wind Strength** (Calm / Breeze / Gusty), **Sky Mood** (Morning / Golden / Dusk), and **Pause/Play** motion.
- Click anywhere on the meadow to plant new pixel daisies; cursor movement sends a gentle breeze ripple through nearby blossoms.
- Respects `prefers-reduced-motion: reduce`, pauses automatically when offscreen/hidden, and maintains >= 4.5:1 text contrast across all sky themes.
