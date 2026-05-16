---
name: Human-Centric Intelligence
colors:
  surface: '#faf9f5'
  surface-dim: '#dbdad6'
  surface-bright: '#faf9f5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f4f0'
  surface-container: '#efeeea'
  surface-container-high: '#e9e8e4'
  surface-container-highest: '#e3e2df'
  on-surface: '#1b1c1a'
  on-surface-variant: '#444748'
  inverse-surface: '#2f312e'
  inverse-on-surface: '#f2f1ed'
  outline: '#747878'
  outline-variant: '#c4c7c7'
  surface-tint: '#5f5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1c1b1b'
  on-primary-container: '#858383'
  inverse-primary: '#c8c6c5'
  secondary: '#5b6300'
  on-secondary: '#ffffff'
  secondary-container: '#dfec60'
  on-secondary-container: '#616a00'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#091e29'
  on-tertiary-container: '#738694'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c8c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474746'
  secondary-fixed: '#dfec60'
  secondary-fixed-dim: '#c2cf47'
  on-secondary-fixed: '#1a1d00'
  on-secondary-fixed-variant: '#444b00'
  tertiary-fixed: '#d1e5f5'
  tertiary-fixed-dim: '#b5c9d8'
  on-tertiary-fixed: '#091e29'
  on-tertiary-fixed-variant: '#364955'
  background: '#faf9f5'
  on-background: '#1b1c1a'
  surface-variant: '#e3e2df'
typography:
  display-lg:
    fontFamily: Syne
    fontSize: 80px
    fontWeight: '800'
    lineHeight: '1.0'
    letterSpacing: -0.04em
  display-lg-mobile:
    fontFamily: Syne
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Syne
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  body-lg:
    fontFamily: DM Sans
    fontSize: 20px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.1em
  metadata:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '400'
    lineHeight: '1.4'
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1200px
  gutter: 32px
  margin-mobile: 20px
  section-gap: 120px
---

## Brand & Style
The design system is built for a personal portfolio that balances technical rigor with human creativity. It occupies the space between a high-end editorial magazine and a clean, modern product interface. The aesthetic is "Warm Minimalist Editorial"—prioritizing legibility and quiet sophistication while injecting moments of playfulness through expressive typography and organic "handwritten" accents.

The target audience consists of design-led founders, engineering leaders, and fellow product thinkers who value clarity, thoughtfulness, and a personal touch in technology. The UI should evoke a sense of calm intelligence, feeling lightweight and effortless rather than over-engineered.

## Colors
The palette is anchored by a warm, paper-like off-white background that reduces eye strain and feels more approachable than pure digital white. Typography uses a near-black for high contrast without the harshness of hex black.

The accent colors are intentionally muted and "organic." The yellow-green is used for primary calls to action or highlighting key achievements, while the muted blue serves as a subtle organizational tool for categorization and metadata tags. Borders remain soft and thin, acting as structural guides rather than rigid containers.

## Typography
The typography strategy is built on a hierarchy of three distinct voices:
1.  **The Expressive Voice (Syne):** Used for large headlines and display text. Its unconventional shapes provide the "playful editorial" character.
2.  **The Functional Voice (DM Sans):** Used for all long-form reading and navigation. It is understated, modern, and ensures high readability.
3.  **The Technical Voice (JetBrains Mono):** Used for metadata, dates, tags, and small annotations. This reflects the "AI/Product" nature of the portfolio, providing a structured, data-driven contrast to the expressive headlines.

For the "handwritten" effect described in the visual elements, use a specialized icon set or SVG paths for underlines and circles rather than a font, ensuring they feel like intentional marginalia.

## Layout & Spacing
The design system utilizes a refined 12-column grid with generous gutters to allow content to "breathe." On desktop, layouts are often asymmetrical, with content pushed to one side or spanning specific column ranges (e.g., a 6-column text block offset by 2 columns) to mimic magazine layouts.

Spacing is aggressive—using large vertical gaps between sections to signify transitions in thought. Elements should feel light and uncrowded. 
- **Mobile:** Transition to a single-column layout with 20px side margins.
- **Tablet:** 8-column grid with 24px gutters.
- **Desktop:** 12-column grid with 32px gutters and a 1200px max-width for content stability.

## Elevation & Depth
This design system avoids traditional shadows to maintain its minimalist, flat editorial aesthetic. Instead of shadows, depth is communicated through:
- **Tonal Layering:** Using the secondary and tertiary accent colors to create a sense of hierarchy in the background of cards or sections.
- **Low-Contrast Outlines:** Elements like cards and input fields use subtle `1px` borders in the light gray border color.
- **Scale:** Subtle micro-interactions where cards or buttons slightly scale up on hover (e.g., `1.02x`) to indicate interactivity without visual clutter.

## Shapes
The shape language is dominated by the "Pill" (fully rounded) and high-radius corners. This softens the technical nature of the AI PM subject matter, making the interface feel more human and tactile. 

Buttons, tags, and navigation items should always use pill shapes. Content cards use a large `rounded-xl` radius (24px) to maintain consistency with the soft, friendly aesthetic.

## Components
- **Buttons:** Primary buttons are pill-shaped with the yellow-green background and dark text. Secondary buttons are outlined with the label font in uppercase.
- **Chips & Tags:** Small pill-shaped containers using the muted blue background. Typography should be the `metadata` style from the typography section.
- **Cards:** Large radius borders (rounded-xl) with no fill, or a very subtle secondary color fill. Cards should have no shadow; use a thin border and generous internal padding.
- **Input Fields:** Minimalist lines or rounded containers with the `body-md` font. The focus state should change the border color to primary black.
- **Lists:** Clean, unstyled lists with wide vertical padding between items. Use the mono font for list numbering (e.g., 01, 02, 03) to lean into the technical editorial vibe.
- **Handwritten Annotations:** Use a custom "ink" style SVG for circling key words or drawing arrows to specific metrics within case studies, colored in the primary text color or a slightly more saturated version of the blue accent.