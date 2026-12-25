---
name: Luca Petrescu Photography
description: A minimal editorial photography portfolio with light and dark modes — elegant serif headlines, generous whitespace, and full-bleed imagery that commands attention. The photographs are the only argument; everything else steps back.
themes:
  dark:
    bg: "#0a0a0a"
    surface: "#141414"
    surface-elevated: "#1a1a1a"
    text: "#ffffff"
    text-soft: "#f5f5f5"
    text-muted: "#888888"
    text-subtle: "#666666"
    border: "#2a2a2a"
    border-subtle: "#333333"
    index-number: "#333333"
  light:
    bg: "#ffffff"
    surface: "#fafafa"
    surface-elevated: "#f5f5f5"
    text: "#0a0a0a"
    text-soft: "#1a1a1a"
    text-muted: "#666666"
    text-subtle: "#888888"
    border: "#e5e5e5"
    border-subtle: "#d4d4d4"
    index-number: "#e5e5e5"
colors:
  success-muted: "#22c55e"
  error-muted: "#ef4444"
typography:
  display:
    fontFamily: "Space Grotesk, -apple-system, sans-serif"
    fontSize: "clamp(3rem, 8vw, 7rem)"
    fontWeight: 300
    lineHeight: 0.95
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Space Grotesk, -apple-system, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3.5rem)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Space Grotesk, -apple-system, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.25
  body:
    fontFamily: "Inter, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 300
    lineHeight: 1.7
  caption:
    fontFamily: "Inter, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
    color: "{colors.muted-gray}"
  label:
    fontFamily: "Inter, -apple-system, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.15em"
  logo:
    fontFamily: "Inter, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    letterSpacing: "0.2em"
  mono:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.5
    color: "{colors.muted-gray}"
rounded:
  none: "0"
  sm: "4px"
  md: "8px"
  lg: "12px"
  full: "9999px"
components:
  button-primary:
    backgroundColor: "var(--text)"
    textColor: "var(--bg)"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    height: "48px"
    padding: "0 32px"
  button-primary-hover:
    backgroundColor: "var(--text-soft)"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "var(--text)"
    typography: "{typography.body}"
    border: "1px solid var(--border-subtle)"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
  button-ghost-hover:
    borderColor: "var(--text)"
  language-toggle:
    backgroundColor: "color-mix(in oklab, var(--bg) 42%, transparent)"
    textColor: "var(--text-muted)"
    border: "1px solid color-mix(in oklab, var(--text) 18%, transparent)"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    height: "30px"
    padding: "3px"
  language-toggle-active:
    backgroundColor: "var(--text)"
    textColor: "var(--bg)"
    rounded: "{rounded.full}"
    height: "22px"
    width: "36px"
  link-arrow:
    textColor: "var(--text)"
    typography: "{typography.body}"
    decoration: "none"
  link-arrow-hover:
    textDecoration: "underline"
    textUnderlineOffset: "4px"
  input-text:
    backgroundColor: "var(--surface-elevated)"
    textColor: "var(--text)"
    typography: "{typography.body}"
    border: "1px solid var(--border)"
    rounded: "{rounded.sm}"
    padding: "14px 16px"
    height: "48px"
  input-text-focus:
    borderColor: "var(--text-muted)"
---

# Design System: Luca Petrescu Photography

## Overview

**Creative North Star: "The Dark Gallery"**

This portfolio exists as a digital gallery space — a near-black void where photographs float luminous and untouched. The design philosophy borrows from museum exhibition spaces: walls recede into darkness, lighting is invisible, and the work commands complete attention. Unlike a light-mode portfolio that competes with the imagery, this system creates a theater where every photograph becomes a projected image in a darkened room.

**Reference:** hobby-photographer-template.lovable.app — an editorial photography portfolio with dark aesthetics, elegant serif typography, and full-bleed imagery.

**Key Characteristics:**

- Near-black canvas (`#0a0a0a`) that makes photographs luminous by contrast
- Technical, geometric sans-serif (Space Grotesk) for all display typography
- Clean, light-weight sans-serif (Inter 300) for body text
- Full-bleed, edge-to-edge imagery with no visible frames or borders
- Generous negative space — sections breathe, content never crowds
- Minimal navigation chrome; the site disappears behind the work
- Single-page feel with smooth scroll and subtle fade-in animations

## Colors & Theming

The site supports both **light** and **dark** modes. Each theme provides the same semantic tokens with inverted values, ensuring photographs remain the focal point in either mode.

### Theme Tokens

| Token | Dark Mode | Light Mode |
|-------|-----------|------------|
| `--bg` | `#0a0a0a` | `#ffffff` |
| `--surface` | `#141414` | `#fafafa` |
| `--surface-elevated` | `#1a1a1a` | `#f5f5f5` |
| `--text` | `#ffffff` | `#0a0a0a` |
| `--text-soft` | `#f5f5f5` | `#1a1a1a` |
| `--text-muted` | `#888888` | `#666666` |
| `--text-subtle` | `#666666` | `#888888` |
| `--border` | `#2a2a2a` | `#e5e5e5` |
| `--border-subtle` | `#333333` | `#d4d4d4` |
| `--index-number` | `#333333` | `#e5e5e5` |

### Feedback Colors (Shared)

- **Success Muted** (`#22c55e`): form success states only.
- **Error Muted** (`#ef4444`): form error states only.

### Theme Switching

The header includes a sun/moon toggle icon (☀/🌙) to switch between modes. Theme preference is:
1. Stored in `localStorage` as `theme: 'light' | 'dark'`
2. Falls back to system preference via `prefers-color-scheme`
3. Defaults to dark mode if no preference

**CSS implementation:**
```css
:root {
  color-scheme: dark light;
}

:root, [data-theme="dark"] {
  --bg: #0a0a0a;
  --surface: #141414;
  --text: #ffffff;
  /* ... other dark tokens */
}

[data-theme="light"] {
  --bg: #ffffff;
  --surface: #fafafa;
  --text: #0a0a0a;
  /* ... other light tokens */
}
```

### Named Rules

**The Consistent Canvas Rule.** In dark mode, the background is void-black; in light mode, it's pure white. No alternating bands or mixed sections within a single theme.

**The Two-Tone Rule.** Text is either primary (`--text`) or muted (`--text-muted`). Hierarchy comes from weight, size, and spacing — never from adding more color variants.

## Typography

**Display Font:** Space Grotesk (geometric sans-serif), with system sans fallback
**Body Font:** Inter (sans-serif, weight 300–400), with system sans fallback

**Character:** The typography pairing is technical and minimal — Space Grotesk is a geometric sans-serif with clean straight lines, sharp terminals, and mechanical precision. Its proportional spacing and open apertures create excellent readability at large sizes while feeling modern and editorial. Paired with Inter for body copy, the system is cohesive yet hierarchical. Display type uses light weight (300–400), never bold — confidence comes from scale, not weight.

**Google Fonts import:**
```css
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500&family=Inter:wght@300;400;500&display=swap');
```

### Hierarchy

- **Display** (300, `clamp(3rem, 8vw, 7rem)`, line-height 0.95, tracking −0.02em): the photographer's name in the hero. Massive, elegant, breathing. Uses Space Grotesk Light for refined, thin strokes.
- **Headline** (400, `clamp(2rem, 4vw, 3.5rem)`, line-height 1.1): page and section titles — "Featured Projects", "About", "Get in Touch", "Portfolio". Uses Space Grotesk Regular.
- **Title** (400, 1.5rem, line-height 1.25): project titles on hover, card headings. Uses Space Grotesk Regular.
- **Body** (300, 1rem, line-height 1.7): running copy. The light weight keeps it from competing with imagery.
- **Caption** (400, 0.875rem, line-height 1.5, muted-gray): image captions, metadata, dates.
- **Label** (400, 0.75rem, tracking 0.15em, uppercase): navigation links, eyebrows, category tags.
- **Logo** (500, 0.875rem, tracking 0.2em, uppercase): the site wordmark — always uppercase, generously tracked.
- **Mono** (400, 0.8125rem, line-height 1.5, muted-gray): anything that counts or measures — gear specs, frame counters ("03 / 12"), price/duration info, photo metadata.

### Named Rules

**The Light Touch Rule.** Display and headline type never exceed font-weight 400. Boldness comes from size and space, not from weight. This keeps the typography feeling elegant rather than aggressive.

**The Eyebrow Rule.** Every page title has an eyebrow label above it (e.g., "Editorial & Commercial Photographer" above the name, "A selection of recent work" below "Featured Projects"). This secondary line is always caption-style muted gray.

**The Mono Rule.** Mono type is reserved for anything that counts or measures — frame counters, gear specs, price/duration values. Serif is reserved for anything that titles. Sans is reserved for anything meant to be read. No role borrows another's job.

## Layout

### Container

Content lives in a centered container with a `max-w-6xl` (1152px) width and responsive padding (`px-6` → `md:px-12` → `xl:px-20`). Edge-to-edge imagery breaks out of this container to span the full viewport width.

### Header

Fixed position, full-width, 64px tall. Logo (uppercase wordmark) left-aligned, navigation links right-aligned. Background is transparent by default, transitioning to `--surface` on scroll.

- **Logo style:** uppercase, Inter 500, letter-spacing 0.2em, `--text` color
- **Nav links:** uppercase label style (0.75rem, tracking 0.15em), `--text-muted` default, `--text` on hover/active
- **Active indicator:** `--text` color only — no underline, no background pill
- **Scroll behavior:** background fades to `--surface` with subtle `--border` bottom
- **Language switch:** compact EN / RO segmented pill, positioned after nav links and before the theme toggle (see Components → Language Switch)
- **Theme toggle:** sun icon (☀) in dark mode, moon icon (🌙) in light mode. Positioned after the language switch.

```
[ LUCA PETRESCU ]                    [ Overview  What I Do  About Me  Gear I Use  Contact  ( EN / RO )  ☀ ]
```

### Hero

Full-viewport height (100vh), vertically centered content. The photographer's name in Display type, a subtitle/tagline below in caption style, and a scroll indicator at the bottom. Background is either a full-bleed photograph with dark overlay or the void-black canvas.

### Hero CTAs (Overview)

Two glass pill actions sit under the tagline in the home hero, centered:

```
[ Go to Gallery  → ]   [ Explore Services  → ]
```

- **Routes:** "Go to Gallery" → `/gallery`; "Explore Services" → `/services`.
- **Shared shell:** 52px tall, fully rounded pill, `padding: 0 24px`, 12px gap, Inter 500 at 0.8125rem. Transparent glass, no solid fill at rest: `background: color-mix(in oklab, var(--bg) 24%, transparent)`, `border: 1px solid color-mix(in oklab, var(--text) 16%, transparent)`, `backdrop-filter: blur(16px) saturate(130%)`.
- **Go to Gallery (lead action):** trailing 34px circular arrow badge with a hairline border (`color-mix(in oklab, var(--text) 35%, transparent)`). On hover the pill fills solid ink (`#0a0a0a`), the label turns white, and the badge inverts to white with a black arrow, rotating from → to ↗.
- **Explore Services (secondary):** trailing 15px arrow. On hover a `--text` fill sweeps left→right, the label inverts to `--bg`, and the arrow slides 3px right.
- **States:** `:focus-visible` uses the global focus token; active nudges down 1px. Both controls meet the 44px touch target.
- **Mobile:** the pair stacks full width (max 320px) with `justify-content: space-between` — label left, arrow or badge right.
- **Motion:** respects `prefers-reduced-motion`; hover contrast never drops (the fill inverts both foreground and background together).

### Centered Text Block (Homepage)

Between hero and featured projects, a centered text section introduces the photographer's work. Headline-size title ("About My Work"), body copy below (max-width 680px, centered), and an arrow link at the bottom ("Learn More About Me →"). No background change — sits on the void.

### Featured Projects (Homepage)

A 2-column grid of full-bleed project thumbnails. Images span edge-to-edge with a minimal gap (2-4px) between them. No borders, no visible grid lines — the gap itself creates separation. On hover, a dark gradient overlay fades in from the bottom with the project title and category.

```
┌──────────────────────┬──────────────────────┐
│                      │                      │
│   [Image - Badlands] │   [Image - Urban]    │
│                      │        ┌─────────────┤
│                      │        │ Urban Port. │
│                      │        │ Portraits   │
└──────────────────────┴────────┴─────────────┘
```

### Portfolio Grid

A 3-column masonry-style grid (2 columns on tablet, 1 on mobile). Images maintain their natural aspect ratio. Minimal gap (8–12px) between items. On hover: subtle scale-up (1.02) and the same gradient + title overlay.

### Events Page (`/gallery/events`)

Events are an archive inside the gallery: each event is a named folder, and the page gives every event its own dedicated section, titled by **name and date**.

**Data model:**
- Source: one folder per event under `public/assets/events/<event-slug>/` (e.g. `ITP Flow/`).
- `name`: the event name exactly as the folder provides it. Never strip month words that the folder carries (e.g. "Digital Series November").
- `year` and `month` (optional): from the earliest photo EXIF capture date. Show them together when known; never guess either.
- `photos`: every image in the folder, with intrinsic width/height.
- Order is curated, not alphabetical. Current order: ITP Flow → Vlad & Ilinca → Digital Series April → Digital Series November.

**Page structure:**
1. **Hero** — eyebrow "Gallery · Events", H1 "Events.", one lead sentence ("Every event, filed under its name and the year it happened…"). No counter/stat block (no "04 events · 21 photographs · 2025–2026").
2. **Event index** — hairline-separated rows above the sections, each: `01` mono numeral, event name, dotted leader, date, arrow. Rows anchor-link to their section. Column labels: "Index" / "Name / Date".
3. **Event sections** — one per event, separated by generous vertical space:
   - Top hairline rule aligned to the content container.
   - Left: oversized index numeral (`01`, `02`, …) in `--index-number`, Space Grotesk 300, `clamp(2.5rem, 6vw, 4rem)`.
   - Title: `{Event Name} @ {MMM YYYY}`. The `@` is `--text-subtle`. The date renders as a mono pill: uppercase, letter-spacing 0.14em, ~0.8125rem, 1px `--border-subtle` border, full radius, `--text-muted`.
   - Right: photograph count in mono/muted ("3 photographs").
4. **Photo wall** — full-bleed masonry under each section title: 2 columns on mobile, 3 on `md+`; 10–12px gaps; natural aspect ratios (no cropping); images sit directly on the void. Hover: subtle 1.02 scale. Click opens the lightbox.
5. **Lightbox** — dark overlay, event label + counter (`01 / 03`), prev/next controls, close, arrow-key/Escape support. Accessible focus handling.
6. **Closing CTA** then the standard footer.

**Date rules:**
- The folder-derived event name is always kept verbatim, month words included. Index rows show that name in the "Name / Date" column.
- Both the month and the year come from the earliest EXIF capture date (`ITP Flow @ MAY 2025`, `Vlad & Ilinca @ OCT 2026`). Never invent either.
- Section titles read `{Folder Name} @ {MMM YYYY}`; the `@` and date are metadata, not part of the name.
- The month stays alongside the year even when the event name already contains a month; the name is not shortened.

**Named rules:**
- **The Verbatim Name Rule.** Event names are folder names. Dates are metadata. Never move a month out of the name to make a date.
- **The No-Invented-Month Rule.** A month appears only when metadata (EXIF) provides it.

### About Page

**Hero area:** Full-width section with centered Headline-size title ("About") and eyebrow subtitle ("Photographer & Visual Storyteller"). Generous vertical padding (120px+).

**Bio section:** Split layout below:
- **Left (40%):** Large portrait image, natural aspect ratio, no border
- **Right (60%):** Name as Title (Space Grotesk, 2rem), subtitle in Caption style ("Editorial & Commercial Photographer"), then body copy paragraphs

**Credentials mentioned in bio:** Client names (Vogue, NYT, National Geographic), awards, years of experience. Written conversationally, not as a list.

### Contact Page

Split layout: contact form on the left, contact information on the right. The form includes first name, last name, email, phone, project type dropdown, and message textarea. Contact info shows email, phone, and location with simple icons.

### Gear Page ("The Kit")

The gear page showcases equipment with the signature index-number motif, adapted for dark mode.

**Hero area:**
- Eyebrow: "Gear I Use" in label style, muted-gray
- Headline: "The kit." in Headline size (Space Grotesk)
- Intro copy explaining the philosophy (light, weather-sealed setup)

**Camera Annotation Card:**
- Large hero image of the primary camera body
- Annotation callouts pointing to key features
- Dark surface background (`surface-dark`) with subtle border

**Gear Sections:**
Each gear category (Bodies, Lenses, Accessories) displays as:
- Category header with oversized index number (01, 02, 03)
- Index numbers: Display-weight Space Grotesk, `--index-number` color (appears as watermark)
- List of items with name, specs in mono/caption style
- Subtle top border separating each section

**Disclaimer block:**
- Border container with note about no affiliate links
- `surface-elevated` background, subtle border

```
┌─────────────────────────────────────────────────┐
│                                                 │
│  01                        [Camera Body Image]  │
│  ── Bodies                                      │
│                                                 │
│  Nikon D750                                     │
│  Full-frame · 24.3 MP · Weather-sealed          │
│                                                 │
└─────────────────────────────────────────────────┘
```

### Services Page ("What I Can Shoot For You")

The services page uses the same index-number motif for service offerings.

**Hero area:**
- Eyebrow: "Services" in label style, muted-gray
- Headline: "What I can shoot for you." in Headline size
- Intro copy: "Three ways to work together — pick the one that fits"

**Service Cards:**
Each service displays with:
- Oversized index number (01, 02, 03) in `border-subtle` color
- Service name in Title style (Space Grotesk)
- Description in body style
- Price/duration info in mono style
- Optional bullet points for what's included
- Subtle top border separating each service

**CTA Section:**
- Top border divider
- Body copy: "Ready to book, or still deciding?"
- Primary button: "Get in touch →" (white background, void-black text)

```
┌─────────────────────────────────────────────────┐
│                                                 │
│  01                                             │
│  ── Private Sessions                            │
│                                                 │
│  One-on-one portrait or lifestyle shoots        │
│  tailored to your vision.                       │
│                                                 │
│  From €350 · 2-3 hours                          │
│                                                 │
└─────────────────────────────────────────────────┘
```

### Service Pricing (chosen: Option B — Price Block)

Pricing is presented as a contained, scannable block integrated into each service row (oversized index number, title/description, detail list), using the existing monochrome palette and typography roles.

**Data model:** extend `Service` with `priceLabel` (e.g. "€250", "from €600", "Custom quote") and optional `priceMeta` (e.g. "1–2 hours · photos within a week", "Half-day · full-day options available", "Scoped to your brief"). Render `priceMeta` only when present; allow "Custom quote"/"Custom" as the amount value. Include an optional `priceTag`/label for the block heading (examples: "Session rate", "Starting from", "Pricing").

**Copy constraint:** no online gallery is offered. Describe delivery as photos shipped within a week; a preview gallery is also delivered within a week. Avoid "edited gallery" phrasing.

**Placement:** in the right/content column, above the details list (after the description).

**Container:**
- `background: var(--surface)` (or `--surface-elevated` in dense contexts)
- `border: 1px solid var(--border)`
- `border-radius: {rounded.md}` (8px)
- padding: ~14–18px
- inline layout with `min-width: ~180px`

**Content structure:**
1. **Block label** — small uppercase label in `{typography.label}` style (0.6875–0.75rem, tracking 0.15em, `--text-subtle`), e.g. "Session rate", "Starting from", "Pricing"
2. **Amount** — `priceLabel` in Space Grotesk 1.75–2rem, weight 400, line-height ~1.1, `--text`
3. **Meta** (optional) — `priceMeta` in caption/body-note style (0.8125–0.875rem, `--text-muted`)

**Interaction & theme notes:** pricing must be visible at rest (no hover-only reveal). In both themes, maintain text/background contrast per system rules and use existing tokens (`--border`, `--border-subtle`, `--surface`, `--surface-elevated`, `--text`, `--text-muted`, `--text-subtle`).

### Footer

Minimal, 64px tall, centered on the void-black background.

- **Left:** Copyright text in caption style, muted-gray ("© 2026 Luca Petrescu. All rights reserved.")
- **Right:** Social icons (Instagram, Behance, LinkedIn) as 20x20 muted-gray icons, 16px gap between them, pure white on hover
- **Divider:** subtle top border (`border-subtle`) spanning the content width
- **Vertical spacing:** 32px padding top and bottom

## Elevation & Depth

### Philosophy

The page is a void. Nothing floats above it except intentional overlays (lightbox, mobile menu). Depth comes from luminance contrast (bright imagery on dark canvas), not from shadows.

### Shadows

Shadows are used sparingly:

- **None at rest.** Cards, buttons, and surfaces have no shadow by default.
- **Subtle lift** (`box-shadow: 0 4px 20px rgba(0,0,0,0.4)`): mobile drawer, dropdowns.
- **Deep float** (`box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5)`): lightbox overlay.

### Named Rules

**The Grounded-by-Default Rule.** If it's on the page, it sits flat on the void. If it's floating above the page (overlay, drawer, lightbox), it gets a shadow. There is no ambient shadow on cards or buttons.

## Animation & Motion

### Scroll Animations

Content fades in and slides up slightly as it enters the viewport. Stagger animation for grid items (each item delayed by 50–100ms from the previous).

- Opacity: 0 → 1
- Transform: translateY(20px) → translateY(0)
- Duration: 600ms
- Easing: cubic-bezier(0.4, 0, 0.2, 1)

### Hover States

- **Images:** scale(1.02) over 500ms with ease-out
- **Links/Buttons:** opacity shift or underline appearance over 200ms
- **Project overlays:** opacity 0 → 1 for the gradient and text

### Page Transitions

Smooth scroll between sections. Optional: fade transition between pages if using client-side navigation.

## Components

### Navigation

- **Desktop:** fixed header with transparent background (→ surface-dark on scroll). Links in label style, muted gray by default, pure white on hover/active. Current page indicated by white color, no underline. The right end carries the EN / RO language switch, then the sun/moon theme toggle.
- **Mobile:** hamburger icon opens a full-height drawer from the right. The drawer opens with a utility row (language label + EN / RO switch + theme toggle), then links stacked vertically in large type, and a primary Contact CTA pinned below.

### Language Switch (EN / RO)

A compact, two-state segmented pill that sits between the navigation links and the theme toggle. It borrows the glass language of the hero pills, but at label scale so the header stays quiet. It flips the same page between the English and Romanian versions without leaving the picture, preserving the current path and locale cookie through next-intl (`/` ↔ `/ro`).

```
┌──────────────────────┐
│  ███████  │    RO    │   ← active thumb (EN)
└──────────────────────┘
       EN
```

**Anatomy:**

- **Shell:** 30px tall, 3px padding, full radius (`9999px`). Glass surface: `color-mix(in oklab, var(--bg) 42%, transparent)`, 1px border `color-mix(in oklab, var(--text) 18%, transparent)`, `backdrop-filter: blur(16px) saturate(130%)`. No resting shadow.
- **Options:** `EN` and `RO`, each 36×22px, Inter 500, 0.75rem, uppercase, tracking 0.14em. Inactive: `--text-muted`; hover: `--text`.
- **Active thumb:** glossy full-radius bubble filled with `--text`; the active label flips to `--bg`, giving automatic contrast in both themes. A soft top highlight and inner bottom shade give it volume without any colour. The bubble slides horizontally between options rather than cross-fading.
- **Bubble trails:** three smaller ghost bubbles sit centered underneath the thumb (62%, 40%, 24% of its height). At rest they are fully hidden inside the main bubble. When the switch flips, each starts slightly later and travels slower, so a chain of fading copies peels out behind the moving bubble and is absorbed as the thumb settles.
- **Desktop placement:** after nav links, before the theme toggle. The shell width is fixed (80px) so switching never causes layout shift.
- **Mobile placement:** in the drawer's utility row, with a localized `Language` / `Limbă` label on the left and the switch + theme toggle on the right. Use the 44px-tall touch variant (46×34px options).
- **Motion:** thumb glides 340ms `cubic-bezier(0.22, 1, 0.36, 1)`; trailing bubbles take 440ms, 540ms and 640ms with 10ms, 24ms and 44ms delays on `cubic-bezier(0.16, 1, 0.3, 1)`. No scale or bounce on the shell or thumb. The incoming active label eases from `--text` to `--bg` over 160ms, starting 160ms into the glide as the thumb arrives beneath it; the outgoing label relaxes to `--text-muted` in 160ms. Pressing does not move the shell. Under `prefers-reduced-motion`, trails disappear and the slide and color changes are instant.
- **Accessibility:** `role="group"` with localized `aria-label` (`Language` / `Limbă`); each option is a `button` with `aria-pressed`; visible `--focus` ring at 1.5px / 2px offset; touch target meets 44px in the mobile drawer. Switching updates `document.documentElement.lang` and announces the resulting page language.
- **Copy:** the option labels stay `EN` / `RO` in both locales; the accessible group name is localized. Each option carries its matching `lang` attribute (`en` / `ro`).

**States:**

| State | Thumb | Labels |
|-------|-------|--------|
| Default (EN active) | left, `--text` fill | EN `--bg`, RO `--text-muted` |
| Switched (RO active) | translated right | RO `--bg`, EN `--text-muted` |
| Hover on inactive | unchanged | lifts to `--text` |
| Focus-visible | unchanged | 1.5px `--focus` ring, 2px offset |
| Press | unchanged | no scale or bounce |

```
dark theme:   active thumb #ffffff / label #0a0a0a   inactive label #888888
light theme:  active thumb #0a0a0a / label #ffffff   inactive label #666666
```

**Named Rules:**

**The Quiet Header Rule.** The switch earns its place through contrast and a small sliding thumb, not colour or chrome. No accent colour, no glow, no extra border.

**The Same-Page Rule.** Switching language never sends the visitor to the homepage. It preserves the current path and swaps the locale (`/ro` prefix for Romanian, no prefix for English) while keeping the page in view.

**The Glass Hairline Rule.** The shell uses the same glass recipe as the hero pills: 42% `--bg` fill, 18% `--text` border, 16px blur. The thumb is always solid `--text`; never mid-gray.

**The Label-Scale Rule.** The header switch stays at label size (12px). It must not grow into a primary button or compete with the wordmark. On touch it grows only its hit area, not its type scale.

### Buttons

- **Primary** (`button-primary`): white background, void-black text, minimal radius (4px), generous padding. Used for main CTAs. On hover: slight opacity reduction to soft-white.
- **Ghost** (`button-ghost`): transparent background, white text, subtle border. On hover: border brightens to white.

### Links

- **Arrow Link** (`link-arrow`): text link followed by a → arrow. No underline at rest. On hover: underline appears with 4px offset. Used for "View All Projects →", "Learn More About Me →".
- **Inline Link:** underlined by default, pure white, hover reduces opacity slightly.

### Form Inputs

- **Text Input:** dark elevated background (`surface-elevated`), subtle border (`border-dark`), white text. On focus: border shifts to muted gray. Placeholder in subtle-gray.
- **Textarea:** same styling, min-height 120px.
- **Select/Dropdown:** custom styled to match inputs, with chevron icon.
- **Labels:** caption style, muted-gray, positioned above input with 8px gap.
- **Form layout:** "Send a Message" headline above, body copy explaining response time ("Fill out the form below and I'll get back to you within 24-48 hours. Currently booking for Q2 2025.").

### Project Cards (Hover Overlay)

On the portfolio grid and featured projects, each image has an invisible overlay that appears on hover:

```css
.project-overlay {
  background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 60%);
  opacity: 0;
  transition: opacity 400ms ease;
}
.project-card:hover .project-overlay {
  opacity: 1;
}
```

**Overlay content positioning:**
- Title in Title style (Space Grotesk, 1.5rem), pure white
- Category + year in Caption style (Inter, 0.875rem), muted-gray
- Positioned bottom-left with 24px padding
- Category format: "Portraits · 2024"

### Contact Info Block

"Contact Information" headline with intro copy. Each contact method displays as icon + label + value:

- **Icon container:** 40x40px rounded square with `surface-elevated` background, icon centered in muted-gray
- **Label:** caption style, muted-gray (e.g., "Email", "Phone", "Location")
- **Value:** body style, pure white (e.g., "hello@lucapetrescu.com", "+1 (555) 123-4567", "Barcelona, Spain")
- **Spacing:** 24px vertical gap between items

```
┌────┐
│ ✉  │  Email
└────┘  hello@lucapetrescu.com

┌────┐
│ ☎  │  Phone
└────┘  +1 (555) 123-4567

┌────┐
│ 📍 │  Location
└────┘  Barcelona, Spain
```

### Signature Component: The Index Number

Gear and Service list items lead with an oversized numeral (01, 02, 03) — the contact-sheet's frame numbering made literal.

**Styling:**
- Font: Space Grotesk, Display size (`clamp(3rem, 8vw, 5rem)`)
- Weight: 300 (light weight, never bold)
- Color: `--index-number` token — reads as a watermark, not primary content
- Position: left-aligned, with the section title inline or below
- Letter-spacing: -0.02em for tight numeral pairs

**Usage:**
- Use for any **sequential list** of offerings: services, gear categories, project series
- Never use for unordered lists or navigation
- The number anchors the eye; content flows to the right or below

```
01
── Private Sessions

02
── Event Coverage

03
── Commercial Work
```

**Theme adaptation:** The `--index-number` token automatically adjusts:
- Dark mode: `#333333` (light watermark on dark)
- Light mode: `#e5e5e5` (dark watermark on light)

Both maintain the same visual weight — visible but recessive.

## Do's and Don'ts

### Do:

- **Do** let photographs bleed edge-to-edge whenever possible. The grid is invisible; the work fills the space.
- **Do** keep typography light-weight (400 max for display). Elegance, not aggression.
- **Do** use generous whitespace between sections. Each section should breathe.
- **Do** apply hover overlays with gradient + title on all portfolio imagery.
- **Do** maintain the void-black background throughout. No light sections.
- **Do** use the arrow link pattern ("View All Projects →") for secondary navigation.
- **Do** use the oversized faint index-number motif for any sequential list of offerings (services, gear, future project lists).
- **Do** keep the language switch as the quiet EN / RO glass pill between the nav links and the theme toggle — active thumb solid `--text`, no extra accents.
- **Do** give every interactive control a felt, tactile response — hover darken, press translate, visible focus ring.

### Don't:

- **Don't** add visible borders or frames around photographs. The image edge is the frame.
- **Don't** use mono type for anything except counting/measuring (specs, prices, counters).
- **Don't** use bold (600+) weights for display type. Keep it light.
- **Don't** introduce colored accents. This is a pure monochrome system — white, gray, black.
- **Don't** add shadows to resting elements. Shadow means floating.
- **Don't** use card backgrounds or elevated surfaces for project thumbnails. Images sit directly on the void.
- **Don't** turn the language switch into a dropdown, flag row, or full country names. Both options (EN / RO) stay visible in the header.
- **Don't** crowd sections. If it feels tight, add more space.

## Reference Screenshots

The following screenshots from hobby-photographer-template.lovable.app inform this design system:

1. **Hero:** Full-viewport with photographer portrait, large serif name centered, tagline below, scroll indicator
2. **About My Work:** Centered text section on void background
3. **Featured Projects:** 2-column edge-to-edge image grid with hover overlays
4. **Project Grid:** Continued 2-column layout, "View All Projects →" link
5. **Portfolio Page:** 3-column masonry grid, page title with eyebrow
6. **Portfolio Grid Detail:** Various aspect ratios, minimal gaps
7. **About Page:** Split layout, portrait left, bio right, elegant serif title
8. **Contact Page:** Split layout, form left, contact info right

These screenshots are stored in the project's Design Files for reference.

## Client Communication Templates

Two message templates extend the system beyond the site: one that goes out to a client confirming their message arrived, and one used internally to record a message as it comes in. Both are built entirely from the tokens above — no new colours, no new typefaces — and ship as standalone HTML files so they can be edited, pasted into an email client, or printed without the site.

### Confirmation Email — `client-receipt-email.html`

A single-message email sent within minutes of a client's enquiry. Its whole job is to prove the message arrived intact and to say when an answer is coming. It makes one promise only: contact within 2–3 days.

**Anatomy:**

| Zone | Content | Styling |
|------|---------|---------|
| Wordmark | `LUCA PETRESCU PHOTOGRAPHY` | 10px, 500, letterspacing 0.24em, uppercase, `#8a8a8a` |
| Heading | "Got your message." | Space Grotesk 400, 30px, `-0.02em`, `#0a0a0a` |
| Summary | Event type, one line | Label 10px / 0.16em uppercase `#8a8a8a`; value Inter 15px / 1.75 |
| Quoted message | Their message, verbatim | 2px left rule `#e0e0e0`, 16px inset, Inter 14px / 1.75, `#555555` |
| Next | "I will get in contact with you within 2–3 days." | Inter 15px / 1.75, `#111111` |
| Signature | Luca, studio line, phone, email | 1px top rule, Space Grotesk 16px name, 12px details in `#777777` |

**Copy structure:**

```
Got your message.

SUMMARY
[event type — portrait, couple, family, wedding, corporate, other]

YOUR MESSAGE, AS IT ARRIVED
[the client's message, quoted verbatim]

NEXT
I will get in contact with you within 2–3 days.
```

**Implementation notes:**

- 600px table layout with inline styles, so it survives Gmail, Outlook, and Apple Mail
- 44px inner padding; body text 15px with 1.75 line height
- Bracketed placeholders are marked with a 1px dashed bottom border — a visible signal of what still needs filling in, never left in the sent message
- Two variants ship in the same file: **light** (default for email) and **dark** (`#141414` ground, `#f0f0f0` text, `#333333` quote rule, `#6a6a6a` placeholder rules)
- Space Grotesk will not load inside most email clients; it falls back to Helvetica. The layout is built to hold at that fallback, so the typeface is the only thing that changes

### Incoming Message Card — `client-intake-card.html`

The internal counterpart: one screen for recording a message the moment it lands, before replying. Five fields, nothing else.

**Fields:**

| Field | Placeholder | Purpose |
|-------|-------------|---------|
| From | `[name, last name]` | Who wrote |
| Email | `[where it came from]` | Which address or channel it arrived on |
| Phone | `[phone number]` | Where to call back |
| Event type | `[portrait / couple / family / wedding / corporate / other]` | What the enquiry is for |
| The message that they wrote | Five ruled lines | Their words, kept intact |

**Styling:**

- Near-black card (`#101010`) on the void (`#0a0a0a`), 1px `#262626` border
- Section heading "Message received" at display scale (`clamp(34px, 6vw, 52px)`), weight 300, `-0.03em`
- Field labels: 10px, 500, 0.16em, uppercase, `#8a8a8a`
- Ruled lines: 1px `#2e2e2e`, 36px minimum height — written by hand, not typed
- Footer: studio location and contact details in 11px mono
- Print styles invert to black on white at A4 with 16mm margins; the card breaks cleanly onto one page

### Template Rules

**Do:**

- **Do** keep both templates monochrome. Every value comes from the tokens above.
- **Do** restate the client's own words in the confirmation email. Quoting them back is the proof of receipt.
- **Do** mark every placeholder with a dashed underline so nothing ships half-filled.
- **Do** keep the card to its five fields. It is a record of the message, not a project brief.

**Don't:**

- **Don't** add prices, availability, or dates to the confirmation email. The only commitment it makes is contact within 2–3 days.
- **Don't** paraphrase the client's message in the quote block — trim it if long, but keep their wording.
- **Don't** add urgency ratings, reply-by dates, or next-action fields to the intake card.
- **Don't** replace the ruled lines with form inputs styled like a CRM. The card is written by hand next to the desk.
- **Don't** introduce card shadows, rounded corners beyond 4px, or coloured accents into either template.
