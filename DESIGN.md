---
name: SabitQadam
colors:
  surface: '#131315'
  surface-dim: '#131315'
  surface-bright: '#39393b'
  surface-container-lowest: '#0e0e10'
  surface-container-low: '#1c1b1d'
  surface-container: '#201f22'
  surface-container-high: '#2a2a2c'
  surface-container-highest: '#353437'
  on-surface: '#e5e1e4'
  on-surface-variant: '#bbcabf'
  inverse-surface: '#e5e1e4'
  inverse-on-surface: '#313032'
  outline: '#86948a'
  outline-variant: '#3c4a42'
  surface-tint: '#4edea3'
  primary: '#4edea3'
  on-primary: '#003824'
  primary-container: '#10b981'
  on-primary-container: '#00422b'
  inverse-primary: '#006c49'
  secondary: '#c6c6cf'
  on-secondary: '#2f3037'
  secondary-container: '#45464e'
  on-secondary-container: '#b4b4bd'
  tertiary: '#ffb3af'
  on-tertiary: '#650911'
  tertiary-container: '#fc7c78'
  on-tertiary-container: '#711419'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#6ffbbe'
  primary-fixed-dim: '#4edea3'
  on-primary-fixed: '#002113'
  on-primary-fixed-variant: '#005236'
  secondary-fixed: '#e2e1eb'
  secondary-fixed-dim: '#c6c6cf'
  on-secondary-fixed: '#1a1b22'
  on-secondary-fixed-variant: '#45464e'
  tertiary-fixed: '#ffdad7'
  tertiary-fixed-dim: '#ffb3af'
  on-tertiary-fixed: '#410005'
  on-tertiary-fixed-variant: '#842225'
  background: '#131315'
  on-background: '#e5e1e4'
  surface-variant: '#353437'
typography:
  display-lg:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.05em
  display-lg-mobile:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.04em
  headline-md:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.03em
  body-base:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: 0em
  label-mono:
    fontFamily: Space Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base-unit: 4px
  gutter: 16px
  margin-mobile: 20px
  margin-desktop: 40px
  bento-gap: 12px
---

## Brand & Style
The brand personality is defined by industrial precision and the weight of high-stakes engineering. It targets a demographic that values elite performance, hardware-grade reliability, and "firm foundations" in technical environments. The design system evokes a sense of deep-tech immersion—where software feels as tactile and sturdy as carbon-fiber hardware.

The design style is **Glassmorphic-Industrial**. It leverages the transparency and depth of glassmorphism but grounds it with the structural rigidity of a Bento Grid layout. This creates a "Control Center" aesthetic: sophisticated, high-contrast, and hyper-functional. The visual experience is heavy and cinematic, utilizing deep dark-mode layers to focus the user’s eye on vibrant, data-driven emerald accents.

## Colors
The palette is centered on **Obsidian Night**, a deep, near-black foundation that allows the **Cyber-Emerald** accents to vibrate with intensity.

- **Primary (Cyber-Emerald):** Used exclusively for high-priority actions, active scanning states, and data success indicators.
- **Surface (Deep Obsidian):** The background utilizes a subtle gradient from `#09090B` to `#0C0A09` to prevent visual flatness.
- **Technical Mesh:** A persistent background overlay using `#1E293B` at 15% opacity creates a rhythmic grid that reinforces the "precision engineering" narrative.
- **Metallic Silver:** Used for headlines to provide a high-end, machined-metal look.

## Typography
The typography system uses **Geist** for its technical, developer-centric clarity. Headlines are styled with aggressive tight tracking (`-0.05em`) and a vertical linear gradient from `White` to `Neutral-400` to simulate light reflecting off brushed steel.

**Space Mono** is utilized for metadata, coordinates, and system status labels to reinforce the "smart scanning" and biotech identity. All body text is rendered in a muted, crisp white (`#E4E4E7`) to maintain high legibility against the dark glass surfaces without the harshness of pure white.

## Elevation & Depth
Depth is achieved through atmospheric layering rather than traditional shadows. 

- **Backdrop Blur:** All container surfaces use `backdrop-blur-xl` combined with a semi-transparent black fill (`rgba(0, 0, 0, 0.4)`).
- **Radiant Borders:** Every card is framed with a `1px` solid border (`#27272A`). On hover or activation, these borders transition to a subtle Emerald glow using a `box-shadow` with a high spread and low opacity.
- **Z-Axis:** Higher elevation elements (like modals or tooltips) increase their backdrop blur intensity and add a faint, top-down white inner stroke (`0.5px`) to simulate a "glass edge."

## Shapes
In line with the "Firm Foundations" theme, the shape language is disciplined and geometric. 

- **Corner Radius:** Elements use a "Soft" radius (`0.25rem` / `4px`) for most components to maintain a sharp, technical edge. 
- **Large Containers:** Main Bento boxes may use up to `0.75rem` to soften the overall interface slightly, but the primary aesthetic remains "razor-sharp."
- **Interactive Elements:** Buttons and inputs follow the same strict 4px corner radius; no pill shapes are permitted except for status "pills" containing monospaced text.

## Components
- **Buttons:** Primary buttons are solid Cyber-Emerald with black text. Secondary buttons are "Ghost" style with a `#27272A` border that glows emerald on hover.
- **Bento Cards:** The core unit. Must have `backdrop-blur-xl` and the technical mesh visible behind them. They serve as the housing for all data visualizations.
- **Input Fields:** Darker than the surface (`#000000`), with a bottom-only or thin border that pulses emerald when focused.
- **Scanning Indicators:** Animated horizontal lines or reticle overlays in primary emerald, using low-opacity pulses to indicate active data processing.
- **Lists:** Data lists should be separated by thin, low-opacity silver dividers, using mono-fonts for numerical values to ensure perfect vertical alignment.
- **Chips/Status:** Small, rectangular tags with monospaced text. Success states use a subtle emerald glow; warning states use a desaturated amber.