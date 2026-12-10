---
name: "Shivay Decor — Architectural Surfaces"
description: "Warm architectural material system pairing crisp gallery white, rich teakwood brown, and burnished copper accents for a wholesale interior surfaces and hardware showroom."
---

## Overview

Shivay Decor's digital presence translates the tactile experience of an architectural surfaces showroom into a crisp, structured wholesale catalog. Built for interior designers, architects, contractors, and discerning homeowners in Ahmedabad, the system balances gallery-grade restraint with warm material richness. Clean grids, generous breathing room, and flat tonal layering let wood grains, laminates, veneers, and metallic hardware take center stage.

## Colors

The palette pairs crisp architectural white surfaces with rich teakwood brown (`primary`) for primary actions and structural anchors, burnished copper (`secondary`) for wholesale highlights and badges, and deep showroom teal (`tertiary`) echoing the showroom's signature velvet seating.

```yaml
colors:
  primary: "#42240D"
  on-primary: "#FFFFFF"
  primary-container: "#5C3A21"
  on-primary-container: "#D4A484"
  secondary: "#914C18"
  on-secondary: "#FFFFFF"
  secondary-container: "#FDA468"
  on-secondary-container: "#763802"
  tertiary: "#003236"
  on-tertiary: "#FFFFFF"
  tertiary-container: "#1E484D"
  on-tertiary-container: "#8CB6BB"
  brand-crimson: "#9B362E"
  on-brand-crimson: "#FFFFFF"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  error-container: "#FFDAD6"
  on-error-container: "#93000A"
  background: "#FFFFFF"
  on-background: "#1F1B18"
  surface: "#FFF8F5"
  surface-dim: "#E1D8D4"
  surface-bright: "#FFFFFF"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#FBF2ED"
  surface-container: "#F6ECE8"
  surface-container-high: "#F0E6E2"
  surface-container-highest: "#EAE1DC"
  on-surface: "#1F1B18"
  surface-variant: "#F1DFD5"
  on-surface-variant: "#50443D"
  outline: "#82746C"
  outline-variant: "#D4C3B9"
  inverse-surface: "#342F2D"
  inverse-on-surface: "#F8EFEA"
  inverse-primary: "#EFBC9B"
```

## Typography

**Outfit** brings crisp geometric clarity to display headlines and section titles, **DM Sans** ensures effortless legibility across product specifications and wholesale inquiry forms, and **JetBrains Mono** anchors sheet dimensions, thickness ratings, and phone numbers with tabular precision.

```yaml
typography:
  display-lg:
    fontFamily: "Outfit"
    fontSize: 52px
    fontWeight: 600
    lineHeight: 58px
    letterSpacing: -1px
  display-lg-mobile:
    fontFamily: "Outfit"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Outfit"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Outfit"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Outfit"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Outfit"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "DM Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "DM Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "DM Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-sm:
    fontFamily: "DM Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.25px
  label-md:
    fontFamily: "DM Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.4px
  label-sm:
    fontFamily: "DM Sans"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.5px
  mono-md:
    fontFamily: "JetBrains Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop layouts use a **Fixed-Max-Width 12-Column Grid** (`max-w-7xl` / `1280px` container) with `24px` outer gutters and `32px` column gaps on desktop, collapsing cleanly to single-column stacks on mobile. Built on a strict `4px` / `8px` spatial grid.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

**Flat tonal layering** with subtle `1px` hairline borders (`outline-variant`). Depth is communicated by stepping between crisp white (`surface-container-lowest`), warm alabaster (`surface-container-low`), and sand (`surface-container`), avoiding heavy drop shadows so architectural photography and material textures remain crisp.

## Shapes

Crisp architectural corners (`4px`–`8px` radius) reflect cut laminate sheets, veneer panels, and milled timber profiles.

```yaml
rounded:
  sm: 4px
  DEFAULT: 6px
  md: 8px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp and architectural: interactive hover states and filter tabs respond within `150ms`, while drawer or modal transitions decelerate smoothly over `250ms`. Never animate layout geometry; animate `transform`, `opacity`, and `color` only.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone**: Direct, knowledgeable, and trade-ready—speaking clearly to both architects specifying bulk sheets and homeowners visiting the Tragad Road showroom.
- **Capitalisation**: Sentence case for section headings and body copy; concise action-oriented labels for buttons (`Request Wholesale Quote`, `Browse Catalog`, `Call Showroom`).
- **Numbers & Specs**: Sheet sizes (`8ft × 4ft`), thicknesses (`0.8mm`, `1mm`, `18mm`), and phone numbers (`+91 97242 29343`) use `tabular-nums`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`

## Do's and Don'ts

- **Do** use real architectural material terminology (HPL laminates, natural veneers, fluted charcoal louvers, epoxy resin tables, BWP marine plywood, solid timber, architectural mortise handles).
- **Do** keep cards clean with flat tonal backgrounds and `1px` `outline-variant` borders.
- **Don't** use generic stock-photo placeholders, neon gradients, or heavy drop shadows.
- **Don't** use `Lorem ipsum` or invented phone numbers—always use the real Tragad Road, Ahmedabad address and contacts (`Vikas Patoliya`, `Kuldip Patoliya`).
