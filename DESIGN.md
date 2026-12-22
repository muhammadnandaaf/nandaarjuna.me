# Design System: nandaarjuna.me

## Design Read
> Reading this as: Personal technical portfolio for recruiters and engineering collaborators, in a tactile Light & Dark Neumorphism (Soft UI Evolution) style, dial `ENERGY 2 / RHYTHM 2 / MOTION 2`.

- **Dial:** `ENERGY 2 / RHYTHM 2 / MOTION 2`
- **Identity Motif:** Pure borderless sculpted clay surfaces (extruded outward and recessed inward via dual shadows) paired with Ember Orange (`#A83600`) in Light Mode and Light Mode porcelain (`#E6EBF2`) as the crisp monochrome accent in Dark Mode.

## Color Tokens & Verified WCAG AA/AAA Contrast

| Token | Light Mode | Light Ratio on Base (`#E6EBF2`) | Dark Mode | Dark Ratio on Elevated (`#161616`) | Role |
|---|---|---|---|---|---|
| `--neu-base` | `#E6EBF2` | Base | `#0F0F0F` | Base | Page ground plane |
| `--neu-surface` | `#E6EBF2` | Base | `#0F0F0F` | Base | Default neumorphic surface |
| `--neu-surface-elevated` | `#ECF0F6` | Raised | `#161616` | Raised | Modal & subtle outward hover lift |
| `--neu-surface-inset` | `#DDE3EC` | Recessed | `#0A0A0A` | Recessed | Inset wells, active tabs, pressed state |
| `--neu-ink` | `#0F1B2D` | 14.43:1 (13.41:1 on inset) | `#F4F4F5` | 16.55:1 | Primary headings and body |
| `--neu-secondary` | `#334155` | 8.64:1 | `#D4D4D8` | 12.24:1 | Body copy and descriptions |
| `--neu-muted` | `#475569` | 6.33:1 (5.88:1 on inset) | `#A1A1AA` | 7.16:1 | Metadata, dates, subtle labels |
| `--neu-accent` | `#A83600` | 5.49:1 (5.10:1 on inset) | `#E6EBF2` | 15.11:1 (16.00:1 on base) | Active tab, focus ring, primary CTA |
| `--neu-on-accent` | `#FFFFFF` | 6.58:1 on `#A83600` | `#0F0F0F` | 16.00:1 on `#E6EBF2` | Text on accent buttons |
| `--neu-shadow-light` | `#FAFCFF` | Top-left light | `#222222` | Top-left rim light | Dual-shadow highlight |
| `--neu-shadow-dark` | `#BFC9D7` | Bottom-right shadow | `#040404` | Bottom-right cast shadow | Dual-shadow depth |

## Typography (`ui-ux-pro-max` Pairing #11: Geometric Modern)
- **Display / Headings:** `Outfit` (600-800) chosen for clean geometric proportions that complement sculpted neumorphic contours without mimicking default AI fonts.
- **Body / UI:** `Work Sans` (400-600) chosen for legibility across technical ML/fullstack copy and compact tags.
- **Scale:** Fluid `clamp()` headings (`h1` 2.25rem to 4rem, `h2` 1.75rem to 2.5rem), base body `16px` (`line-height: 1.65`), minimum UI caption `12px` (`0.75rem`).

## Elevation & Radius Discipline (R-11, R-12)
- **Flat plane:** Section backgrounds, body paragraphs, and dividers carry no shadow so interactive controls stand out.
- **Extruded (`neu-raised`, `neu-raised-sm`):** Reserved for clickable cards, buttons, navbar shell, and modal surface.
- **Recessed (`neu-inset`, `neu-inset-sm`):** Reserved for pressed states, active tab wells, segmented control trays, and media frames.
- **Radius scale:** `10px` (compact tech chips), `14px` (buttons, tabs, social tiles), `20px` (project/certificate cards, portrait frame), `26px` (project modal).

## Motion Tokens (R-19, R-39)
- **Tactile hover & press:** Cards pop outward (`200ms cubic-bezier(0.2, 0.8, 0.2, 1)`) and sink inward on press without any border; buttons press smoothly inward on hover/click (`180ms`).
- **Modal pop-up:** `240ms cubic-bezier(0.22, 1.15, 0.36, 1)` scale `0.94 -> 1` + `translateY(16px -> 0)` paired with `180ms` backdrop fade.
- **Reduced motion:** All transitions and animations collapse under `@media (prefers-reduced-motion: reduce)`.

