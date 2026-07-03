---
name: Obsidian Precision
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#cbc3d7'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#958ea0'
  outline-variant: '#494454'
  surface-tint: '#d0bcff'
  primary: '#d0bcff'
  on-primary: '#3c0091'
  primary-container: '#a078ff'
  on-primary-container: '#340080'
  inverse-primary: '#6d3bd7'
  secondary: '#ffb95f'
  on-secondary: '#472a00'
  secondary-container: '#ee9800'
  on-secondary-container: '#5b3800'
  tertiary: '#ffb77d'
  on-tertiary: '#4d2600'
  tertiary-container: '#d97707'
  on-tertiary-container: '#432100'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e9ddff'
  primary-fixed-dim: '#d0bcff'
  on-primary-fixed: '#23005c'
  on-primary-fixed-variant: '#5516be'
  secondary-fixed: '#ffddb8'
  secondary-fixed-dim: '#ffb95f'
  on-secondary-fixed: '#2a1700'
  on-secondary-fixed-variant: '#653e00'
  tertiary-fixed: '#ffdcc3'
  tertiary-fixed-dim: '#ffb77d'
  on-tertiary-fixed: '#2f1500'
  on-tertiary-fixed-variant: '#6e3900'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  headline-xl:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-md:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 32px
  body-lg:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  code-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
  label-caps:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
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
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  2xl: 64px
  gutter: 24px
  margin: 24px
  max_width: 1280px
---

## Brand & Style

The design system is engineered for technical depth and cognitive clarity. It targets developers, engineers, and power users who require a high-density information environment that remains calm and readable over extended periods.

The style is **Modern Corporate with a Technical Edge**, drawing inspiration from high-polish engineering tools and Next.js-inspired aesthetics. It avoids the aggressive saturation of "web3" visuals in favor of a "Dark UI" philosophy focused on tonal layering, precise typography, and intentional use of light. The emotional response is one of stability, expertise, and quiet confidence. Use subtle glows and soft transitions to suggest a premium, high-performance interface.

## Colors

The palette is anchored in a near-black charcoal (`#0D0D0D`) to minimize eye strain and maximize the perceived contrast of data. 

- **Primary (Monad Purple):** Used for primary actions and active states. It should feel integrated, not jarring.
- **Accents (Amber & Soft Gold):** Reserved for warnings, notifications, or highlighting specific data points in a sea of gray.
- **Neutral System:** Utilizes a stepped gray scale. The surface color (`#1A1A1A`) provides clear containment for cards and navigation, while the purple-gray border (`#2D2D2D`) creates a sophisticated definition between elements without the harshness of pure white or light gray.

## Typography

This design system utilizes **Geist** for its core identity—a font family designed specifically for technical environments where legibility and "developer-friendly" aesthetics are paramount. It offers a neutral, systematic feel that aligns with the "Next.js" aesthetic.

For code blocks, data tables, and technical metadata, **JetBrains Mono** is employed to ensure character distinction (like 0 vs O) and a rhythmic, monospaced flow. 

**Application Rules:**
- Headlines should use tighter letter-spacing for a "tucked" look.
- Body text uses `#E0E0E0` for readability, while secondary metadata uses `#A0A0A0`.
- All code blocks must be rendered in JetBrains Mono with slightly increased line-height for better scanning.

## Layout & Spacing

The design system follows a **Fixed-Fluid Hybrid Grid**. On desktop, content is centered within a 1280px container using a 12-column grid. On smaller breakpoints, the layout shifts to a fluid model with 16px margins.

**Spacing Philosophy:**
- Use a strict 4px/8px baseline. 
- **Density:** Elements should feel "compact but breathable." Use `16px (md)` for standard padding and `24px (lg)` for sectional breathing room.
- **Code Blocks:** Should maintain a 16px internal padding for comfort.
- **Breakpoints:**
  - Mobile: < 640px (4 columns)
  - Tablet: 640px - 1024px (8 columns)
  - Desktop: > 1024px (12 columns)

## Elevation & Depth

In a dark mode environment, depth is communicated through **Luminance and Border Definition** rather than traditional shadows.

1.  **Level 0 (Background):** `#0D0D0D` - The base layer.
2.  **Level 1 (Cards/Surfaces):** `#1A1A1A` - Slightly lighter to indicate elevation. 
3.  **Level 2 (Modals/Popovers):** `#242424` - The lightest neutral surface, used for elements that sit closest to the user.

**Shadows & Glows:**
Use "Ambient Shadows"—extremely soft, low-opacity (15-20%) black shadows—to separate Level 2 elements. For active primary elements (like a focused button), apply a subtle purple outer glow (`#8B5CF6` at 10% opacity) with a large blur radius (20px+) to simulate a soft LED emission.

## Shapes

The shape language is **Technical and Structured**. 

A "Soft" roundedness (`0.25rem` or `4px`) is the default for buttons, input fields, and small UI components. This provides a professional, "tool-like" appearance that avoids the playfulness of larger radii. 

- **Cards:** Use `rounded-lg` (8px).
- **Inner Elements (within cards):** Use `rounded` (4px).
- **Separators:** 1px solid `#2D2D2D`.

## Components

### Buttons
- **Primary:** Background `#8B5CF6`, text `#FFFFFF`, 4px radius. On hover, increase luminance slightly.
- **Secondary:** Background transparent, border 1px solid `#2D2D2D`, text `#E0E0E0`.
- **Ghost:** No background or border, text `#A0A0A0`. Transitions to `#E0E0E0` on hover.

### Input Fields
- **Default:** Background `#0D0D0D`, border 1px solid `#2D2D2D`, text `#E0E0E0`, typography `body-sm`.
- **Focus:** Border color transitions to `#8B5CF6` with a faint 2px purple outer glow.

### Cards & Lists
- Cards use the `#1A1A1A` surface color.
- List items within cards should be separated by a 1px line using `#2D2D2D`.
- Use a 12px horizontal padding for list items to maintain a "data-heavy" look.

### Code Blocks
- Background: `#050505` (darker than the main background).
- Border: 1px solid `#2D2D2D`.
- Syntax Highlighting: Use the Muted Amber and Soft Gold for keywords and strings.

### Chips/Status Indicators
- Small, uppercase labels. 
- Use a "dot" indicator (e.g., a small 6px circle) next to the text for status (Success: Green, Error: Amber, Neutral: Purple-Gray).