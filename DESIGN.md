# Design System: nandaarjuna.me

## Design Read
> Reading this as: Personal technical portfolio for recruiters and engineering collaborators, in a tactile Light & Dark Neumorphism (Soft UI Evolution) style, dial `ENERGY 2 / RHYTHM 2 / MOTION 2`.

- **Dial:** `ENERGY 2 / RHYTHM 2 / MOTION 2`
- **Identity Motif:** Sculpted monochrome clay surfaces (extruded controls, inset recessed wells) paired with one restrained Ember Orange accent (`#A83600` Light / `#FF7A29` Dark) reserved for active indicators, focus rings, and the primary CTA.

## Color Tokens & Verified WCAG AA/AAA Contrast

| Token | Light Mode | Light Ratio on Base (`#E6EBF2`) | Dark Mode | Dark Ratio on Elevated (`#202838`) | Role |
|---|---|---|---|---|---|
| `--neu-base` | `#E6EBF2` | Base | `#1B2230` | Base | Page ground plane |
| `--neu-surface` | `#E6EBF2` | Base | `#1B2230` | Base | Default neumorphic surface |
| `--neu-surface-elevated` | `#ECF0F6` | Raised | `#202838` | Raised | Modal & subtle highlight tint |
| `--neu-surface-inset` | `#DDE3EC` | Recessed | `#151B27` | Recessed | Inset wells, active tabs, image frames |
| `--neu-ink` | `#0F1B2D` | 14.43:1 (13.41:1 on inset) | `#F1F5F9` | 13.48:1 | Primary headings and body |
| `--neu-secondary` | `#334155` | 8.64:1 | `#CBD5E1` | 9.95:1 | Body copy and descriptions |
| `--neu-muted` | `#475569` | 6.33:1 (5.88:1 on inset) | `#94A3B8` | 5.76:1 | Metadata, dates, subtle labels |
| `--neu-accent` | `#A83600` | 5.49:1 (5.10:1 on inset) | `#FF7A29` | 5.67:1 | Active tab, focus ring, primary CTA |
| `--neu-on-accent` | `#FFFFFF` | 6.58:1 on `#A83600` | `#0F172A` | 6.72:1 on `#FF7A29` | Text on accent buttons |
| `--neu-shadow-light` | `#FAFCFF` | Top-left light | `#283347` | Top-left rim light | Dual-shadow highlight |
| `--neu-shadow-dark` | `#BFC9D7` | Bottom-right shadow | `#0E131C` | Bottom-right cast shadow | Dual-shadow depth |
| `--neu-border` | `rgba(15, 27, 45, 0.14)` | Structural edge | `rgba(241, 245, 249, 0.09)` | Structural edge | Soft UI Evolution edge clarity |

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
- **Press feedback:** `150ms cubic-bezier(0.2, 0.8, 0.2, 1)` (extruded to recessed shadow shift without layout bounce).
- **Hover / state change:** `220ms ease-out`.
- **Reduced motion:** All transitions and animations collapse under `@media (prefers-reduced-motion: reduce)`.

