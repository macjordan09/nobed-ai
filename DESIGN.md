---
version: alpha
name: NoBed.ai
description: Public pages of a hospital referral prototype for Ghana. Black, red and green, real photographs, sample data always labelled.
colors:
  primary: "#0f7a45"
  on-primary: "#ffffff"
  primary-deep: "#0d1110"
  primary-link: "#0f7a45"
  accent: "#d32f2f"
  on-accent: "#ffffff"
  tint: "#d3ebdd"
  logo-green: "#3fd089"
  logo-red: "#ff5a5a"
  surface: "#ffffff"
  surface-mist: "#f0f4f1"
  surface-card: "#ffffff"
  on-surface: "#0d1110"
  on-surface-muted: "#414a46"
  line: "#d9e0dc"
  status:
    available: "#15803d"
    conditional: "#1d4ed8"
    limited: "#c2410c"
    full: "#b91c1c"
    offline: "#475569"
typography:
  headline-display:
    fontFamily: Plus Jakarta Sans
    fontSize: 4.9rem
    fontWeight: 800
    lineHeight: 1
    letterSpacing: -0.035em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 3rem
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: -0.025em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.5rem
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: -0.025em
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.1875rem
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.55
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 0.875rem
    fontWeight: 700
    lineHeight: 1.4
rounded:
  sm: 16px
  lg: 28px
  full: 999px
spacing:
  gutter-phone: 20px
  gutter: 32px
  section-phone: 64px
  section: 104px
  touch: 48px
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease
  surface-enter:
    duration: 350ms
    delay: 0ms
    timingFunction: ease
components:
  page:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
  page-mist:
    backgroundColor: "{colors.surface-mist}"
    textColor: "{colors.on-surface-muted}"
    typography: "{typography.body-lg}"
  hero:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.on-primary}"
    typography: "{typography.headline-display}"
  section-black:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.on-primary}"
    typography: "{typography.headline-lg}"
  section-green:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  section-red:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
  logo-wordmark-dark:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.logo-green}"
  logo-heartbeat-dark:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.logo-red}"
  footer:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.on-primary}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    height: 52px
  link:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary-link}"
  card:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: 28px
  divider:
    backgroundColor: "{colors.line}"
    height: 1px
  block-tint:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.on-surface}"
    typography: "{typography.headline-md}"
    rounded: "{rounded.lg}"
  status-available:
    backgroundColor: "{colors.status.available}"
    textColor: "{colors.on-primary}"
  status-conditional:
    backgroundColor: "{colors.status.conditional}"
    textColor: "{colors.on-primary}"
  status-limited:
    backgroundColor: "{colors.status.limited}"
    textColor: "{colors.on-primary}"
  status-full:
    backgroundColor: "{colors.status.full}"
    textColor: "{colors.on-primary}"
  status-offline:
    backgroundColor: "{colors.status.offline}"
    textColor: "{colors.on-primary}"
---

# NoBed.ai

## Overview

A serious subject shown with energy. People reading this may fund a pilot, run a ward or have lost
someone. The pages are bold and warm, and never playful. The product and real Ghanaian hospitals
carry each page. Text says a thing once.

The tokens above are the values in `@src/app/nbv.css`. Change both together.

## Colors

The brand is black, red and green. This is settled. Colour comes from large flat fields of the three and from
real photographs, never from extra accent colours.

- **Black** is the ground for heroes, the header, the footer and one section a page, and for the top of the demo. Small text on green uses the dark green, so it stays above 7:1.
- **Green** is for buttons, links, large blocks and the closing section. Its pale tint is the third block colour.
- **Red** is for three things only: the heartbeat in the logo, Call 112, and the story of the patient seven
  hospitals turned away, with the ICU gap beside it. Red also means Full in a hospital status, so it never
  colours an ordinary button or headline.

The logo keeps its own colours: green pin, white bed, red heartbeat, ".ai" in green. On black, use
`@public/brand/nobed-mark-dark.svg`.

The five status colours belong to hospital status only. Amber and orange appear nowhere else.

All fills are flat.

## Typography

One family throughout. A headline has one colour and one weight from its first word to its last.
Heavy weight belongs to headlines, statements and data; running text stays regular.

## Layout

Text sits in a 1240px column. Neighbouring sections use different structures: a photograph beside
text, a divided list, colour blocks, a row of facts. One card grid is followed by something that is
not a card grid. On phones, the primary button stays in thumb reach and Call 112 stays in the header.

## Elevation & Depth

Flat. Depth comes from the change of ground colour. The header is a solid black bar across the full width, so no
text shows around it.

## Shapes

Large soft corners on blocks and photographs, full rounding on buttons and status pills. Each status
also has its own silhouette, so it survives greyscale printing and colour blindness.

## Motion & Micro-interaction

Buttons and links answer the pointer. Demo steps fade in once. Nothing moves on scroll, nothing loops,
and everything rests under `prefers-reduced-motion`.

## Voice & Content Strategy

- **Tone of voice:** plain, exact and calm. No hype.
- **Capitalization:** sentence case everywhere.
- **Terminology:** "facility" in pilot terms, "hospital" to the public, "status" for capacity.
- **Button and action labels:** a verb and its object.
- **Unknown facts:** never a guess and never a placeholder on the site. Say what will be published and when, or
  leave it out.
- **Numbers, dates, and units:** every statistic carries its source and year beside it.

These labels always stay: the sample-data bar, "Illustrative profile — not a partner", "Targets — not
results yet", built / in the demo / planned, and the 112 line.

## Components

- Status pills: `@src/components/site/StatusPill.tsx`
- Shared pieces: `@src/components/site/bits.tsx`
- Photo slots and credits: `@src/lib/images.ts`

## Do's and Don'ts

- Do let a title, picture or position explain itself. Delete any label that repeats it.
- Do write a card as one full statement, with no caption under it.
- Do keep colour or a real photograph on every screen of scrolling, phones included.
- Do match a photograph to its place. A case in the north shows a hospital in the north.
- Don't show the same photograph twice on a page.
- Don't put a photograph of one hospital behind the story of a death.
- Don't recolour the logo.
- Don't draw a red cross. It is a protected emblem.
- Do keep "why this one" and "why restricted" on every hospital result. They are the product.
- Don't invent testimonials, logos, partners, user counts or results.
- Don't set one word of a headline in a second colour or typeface.
- Don't use gradients, small labels above headlines, or coloured stripes on card edges.
- Don't number a list as decoration. A rank in the demo results is data, so it stays.
- Don't hide answers in accordions. Show them.
