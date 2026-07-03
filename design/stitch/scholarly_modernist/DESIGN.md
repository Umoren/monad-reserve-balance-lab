---
name: Scholarly Modernist
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0eded'
  surface-container-high: '#eae7e7'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1c1b1b'
  on-surface-variant: '#484554'
  inverse-surface: '#313030'
  inverse-on-surface: '#f3f0ef'
  outline: '#797586'
  outline-variant: '#c9c4d7'
  surface-tint: '#6042d6'
  primary: '#451ebb'
  on-primary: '#ffffff'
  primary-container: '#5d3fd3'
  on-primary-container: '#d8ceff'
  inverse-primary: '#cabeff'
  secondary: '#735c00'
  on-secondary: '#ffffff'
  secondary-container: '#fed65b'
  on-secondary-container: '#745c00'
  tertiary: '#594100'
  on-tertiary: '#ffffff'
  tertiary-container: '#765700'
  on-tertiary-container: '#ffce64'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e6deff'
  primary-fixed-dim: '#cabeff'
  on-primary-fixed: '#1c0062'
  on-primary-fixed-variant: '#4723be'
  secondary-fixed: '#ffe088'
  secondary-fixed-dim: '#e9c349'
  on-secondary-fixed: '#241a00'
  on-secondary-fixed-variant: '#574500'
  tertiary-fixed: '#ffdfa0'
  tertiary-fixed-dim: '#fbbc00'
  on-tertiary-fixed: '#261a00'
  on-tertiary-fixed-variant: '#5c4300'
  background: '#fcf9f8'
  on-background: '#1c1b1b'
  surface-variant: '#e5e2e1'
typography:
  headline-xl:
    fontFamily: Literata
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Literata
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Literata
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
  headline-md:
    fontFamily: Literata
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 0.25rem
  sm: 0.5rem
  md: 1rem
  lg: 1.5rem
  xl: 2.5rem
  gutter: 24px
  margin-safe: 32px
  max-width-content: 720px
  max-width-app: 1440px
---

## Brand & Style

The design system is built on the intersection of academic rigor and modern digital efficiency. It evokes the tactile sensation of a premium research notebook—warm, focused, and deliberate—while maintaining the technical precision of high-end developer tools. 

The aesthetic is **Modern Minimalist with a Humanist undertone**. It rejects the sterile coldness of pure white interfaces in favor of a warm, paper-like foundation. Visual interest is generated through meticulous typography and structural alignment rather than decorative elements. Every interaction should feel calm and intentional, minimizing cognitive load for deep work and scholarly analysis.

## Colors

The palette is anchored by a warm ivory canvas that reduces eye strain during long reading sessions. 

- **Primary (Monad Purple):** Used for primary actions, focus states, and active navigation indicators. It provides a scholarly, authoritative accent.
- **Secondary (Muted Gold) & Tertiary (Restrained Amber):** Reserved for highlighting, high-priority status indicators, or subtle "star" actions. These must be used sparingly to maintain the system's professional tone.
- **Neutrals:** The "Deep Charcoal" text ensures high legibility without the harshness of pure black. Surfaces are elevated using pure white cards to create a subtle "layered paper" effect against the ivory background.
- **Borders:** "Muted Sand" is the primary structural color, used for all dividers and element outlines to maintain a soft but clear definition.

## Typography

This design system utilizes a tripartite typographic strategy to balance editorial elegance with technical clarity.

- **Headlines (Literata):** A scholarly serif that provides an authoritative, book-like feel. Use for page titles and section headers to establish hierarchy.
- **Body (Hanken Grotesk):** A clean, contemporary sans-serif chosen for its exceptional readability in long-form content and data-dense interfaces.
- **Labels & Metadata (JetBrains Mono):** Monospaced type is used for secondary information, tags, and UI labels (like timestamps or "Edited" indicators) to reference the precise, "research notebook" aesthetic.

## Layout & Spacing

The layout follows a **Fixed-Fluid Hybrid** model. While the overall application can stretch to 1440px, core reading and writing areas are constrained to a `max-width-content` of 720px to maintain optimal line lengths for readability.

- **Rhythm:** A strictly 4px-based grid system.
- **Grid:** Use a 12-column grid for dashboard views with 24px gutters.
- **Desktop:** Generous margins (32px+) to evoke the "margin notes" feel of a physical manuscript.
- **Mobile:** Margins shrink to 16px; typography scales down slightly to ensure headers don't break awkwardly.

## Elevation & Depth

Depth is communicated through **Tonal Layering** and **Low-Contrast Outlines** rather than aggressive shadows.

- **The Base:** The Ivory canvas (`#FDFBF7`) is the lowest level.
- **The Surface:** White cards (`#FFFFFF`) sit on top, defined by a 1px border of Muted Sand (`#E5E1DA`).
- **The Shadow:** Use a singular, highly-diffused "Ambient Shadow" for floating elements like dropdowns or modals: `0 8px 32px rgba(26, 26, 26, 0.04)`.
- **Interaction:** On hover, a card should not rise; instead, its border color should darken slightly to indicate interactivity.

## Shapes

The shape language is **Soft (0.25rem)**. This subtle rounding maintains a professional, structured appearance while feeling approachable. 

- **Standard Elements:** Buttons, input fields, and tags use `0.25rem`.
- **Containers:** Large cards or modals use `rounded-lg` (0.5rem).
- **Interactive States:** Avoid pill-shaped buttons; stick to the Soft (0.25rem) radius to preserve the modern architectural feel.

## Components

- **Buttons:** Primary buttons use Monad Purple with white text. Secondary buttons use a white background with a Muted Sand border and Charcoal text. Use the `label-md` (JetBrains Mono) font for button text to emphasize the "utility" feel.
- **Input Fields:** Use a 1px border in Muted Sand. On focus, the border transitions to Monad Purple with a 2px outer glow of the same color at 10% opacity.
- **Chips/Tags:** Use the `label-sm` font. Backgrounds should be very light tints of the Ivory base or a pale wash of the accent colors.
- **Cards:** Pure white background, 1px Muted Sand border, 0.5rem corner radius. No internal dividers unless absolutely necessary; use whitespace to separate content.
- **Lists:** Use a simple horizontal divider (1px Muted Sand) between items. Leading icons should be simplified line art with a 1.5px stroke weight.
- **Annotations:** Special "Note" components should use a Muted Gold left-border accent to mimic a highlighter mark in a margin.