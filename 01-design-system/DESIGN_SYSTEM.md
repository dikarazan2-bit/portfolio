---
name: Luminous Editorial
colors:
  surface: '#0e1322'
  surface-dim: '#0e1322'
  surface-bright: '#343949'
  surface-container-lowest: '#090e1c'
  surface-container-low: '#161b2b'
  surface-container: '#1a1f2f'
  surface-container-high: '#25293a'
  surface-container-highest: '#2f3445'
  on-surface: '#dee1f7'
  on-surface-variant: '#c7c4d7'
  inverse-surface: '#dee1f7'
  inverse-on-surface: '#2b3040'
  outline: '#908fa0'
  outline-variant: '#464554'
  surface-tint: '#c0c1ff'
  primary: '#c0c1ff'
  on-primary: '#1000a9'
  primary-container: '#8083ff'
  on-primary-container: '#0d0096'
  inverse-primary: '#494bd6'
  secondary: '#4cd7f6'
  on-secondary: '#003640'
  secondary-container: '#03b5d3'
  on-secondary-container: '#00424e'
  tertiary: '#d0bcff'
  on-tertiary: '#3c0091'
  tertiary-container: '#a078ff'
  on-tertiary-container: '#340080'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e1e0ff'
  primary-fixed-dim: '#c0c1ff'
  on-primary-fixed: '#07006c'
  on-primary-fixed-variant: '#2f2ebe'
  secondary-fixed: '#acedff'
  secondary-fixed-dim: '#4cd7f6'
  on-secondary-fixed: '#001f26'
  on-secondary-fixed-variant: '#004e5c'
  tertiary-fixed: '#e9ddff'
  tertiary-fixed-dim: '#d0bcff'
  on-tertiary-fixed: '#23005c'
  on-tertiary-fixed-variant: '#5516be'
  background: '#0e1322'
  on-background: '#dee1f7'
  surface-variant: '#2f3445'
typography:
  display:
    fontFamily: Bricolage Grotesque
    fontSize: 80px
    fontWeight: '800'
    lineHeight: 88px
    letterSpacing: -0.03em
  display-mobile:
    fontFamily: Bricolage Grotesque
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 54px
    letterSpacing: -0.025em
  headline-lg:
    fontFamily: Bricolage Grotesque
    fontSize: 56px
    fontWeight: '700'
    lineHeight: 64px
    letterSpacing: -0.03em
  headline-lg-mobile:
    fontFamily: Bricolage Grotesque
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 42px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Bricolage Grotesque
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.025em
  headline-md-mobile:
    fontFamily: Bricolage Grotesque
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 34px
    letterSpacing: -0.02em
  headline-sm:
    fontFamily: Bricolage Grotesque
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.02em
  title:
    fontFamily: DM Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: DM Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: 0em
  body-md:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
    letterSpacing: 0em
  body-sm:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
    letterSpacing: 0em
  label-code:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
    letterSpacing: 0.02em
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.08em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 4rem
  margin-tablet: 2rem
  margin-mobile: 1.25rem
  space-xs: 0.5rem
  space-sm: 0.75rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
  space-2xl: 3rem
  space-3xl: 4.5rem
---

## Brand & Style

This design system delivers an elevated, dark-mode-first digital atelier for senior designers, creative engineers, and technical leaders. The aesthetic merges the sharp editorial rigor of print typography with cutting-edge optical glass physics. It establishes an immersive, anti-generic personal presence that feels authored rather than assembled.

Key creative philosophies:
- **Atmospheric Depth:** Visual layers emerge from deep midnight gradients through luminous refraction and variable diffusion instead of flat card containers.
- **Editorial Contrast:** Expressive, tightly tracked display typography sets an uncompromising tone, offset by precise geometric sans body copy and technical monospaced indices.
- **Controlled Luminescence:** Color is deployed as light—subtle tinted radial glows, edge highlights, and refractive glass panels that respond organically to interaction.
- **Content Authenticity:** Avoid generic placeholder imagery. Visual assets lean into live interactive code modules, generative ambient canvases, tactile vector artifacts, and typographic scale.

## Colors

The palette operates under an optical luminescence model where dark spatial planes are illuminated by concentrated spectrum accents.

### Canvas & Backgrounds
- **Primary Canvas Base:** `#0a0f1e`
- **Primary Canvas Depth:** `#0d1b2a` (composed as an organic 135-degree radial gradient with anchor points shifted dynamically toward the viewports corners)
- **Overlay Tints:** `rgba(10, 15, 30, 0.75)` for backdrops behind active sheets and drawer layers.

### Accents & Illumination
- **Electric Indigo (`#6366f1`):** Primary action vector, interactive focus rings, prominent status indicators, and dominant ambient light sources.
- **Cyan-Teal (`#06b6d4`):** Secondary accent reserved for live systems, deployment metadata, terminal status metrics, and link decorations.
- **Soft Violet (`#8b5cf6`):** Tertiary accent for tags, secondary visual anchors, and harmonic chromatic gradients when paired with Electric Indigo.

### Glass Surfaces & Translucency
- **Subtle Surface:** `rgba(255, 255, 255, 0.03)` with `backdrop-filter: blur(12px)` for secondary containers and inactive states.
- **Default Surface:** `rgba(255, 255, 255, 0.05)` with `backdrop-filter: blur(20px)`.
- **Raised / Card Surface:** `rgba(255, 255, 255, 0.06)` with `backdrop-filter: blur(16px)`.
- **Interactive Surface Hover:** `rgba(255, 255, 255, 0.10)`.
- **Active / Depressed Surface:** `rgba(255, 255, 255, 0.14)`.
- **Translucent Structural Border:** `rgba(255, 255, 255, 0.12)` for standard boundaries, scaling to `rgba(255, 255, 255, 0.24)` on focus or interactive hover.

### Typography & Iconography
- **Primary Text:** `#f1f5f9` (Slate 100) — high-contrast clarity for all headings and active states.
- **Secondary / Body Text:** `#cbd5e1` (Slate 300) — effortless readability against low-opacity frosted surfaces.
- **Muted / Caption Text:** `#94a3b8` (Slate 400) — secondary metadata, timestamps, and utility indices.
- **Ghost Text:** `#475569` (Slate 600) — disabled attributes and watermarks.

## Typography

The typographic strategy balances raw graphic intent with hyper-legibility.

- **Bricolage Grotesque** anchors the editorial identity. Its expressive ink traps and condensed geometric structure provide an immediate visual punch. Display weights must always maintain tight negative letter-spacing (`-0.03em` down to `-0.02em`) to deliver intentional compactness.
- **DM Sans** delivers neutral, highly legible copy that recedes gracefully against complex blurred glass planes without causing visual strain.
- **JetBrains Mono** introduces precision engineering aesthetics. Use it for metadata chips, chronological timelines, KPI metrics, terminal blocks, and index tags.
- Large quantitative proof points (e.g., "99.9%", "10x", "01") must pair display sizing with monospace subtitles to reinforce technical execution.

## Layout & Spacing

This design system uses an asymmetric 12-column grid balanced on an 8px rhythmic sub-grid.

### Layout Principles
- **Desktop (1200px+):** 12 columns with 24px (`1.5rem`) gutters and generous 64px (`4rem`) outer margins. Content spreads with deliberate editorial negative space; asymmetrical spans (e.g., 5-column descriptor beside a 7-column interactive preview) disrupt monolithic SaaS grids.
- **Tablet (768px - 1199px):** 8 columns with 20px gutters and 32px (`2rem`) margins. Multi-column editorial blocks collapse gracefully into 4-column balanced modules.
- **Mobile (< 768px):** 4 columns with 16px (`1rem`) gutters and 20px (`1.25rem`) margins. Content arranges strictly into vertical flow stacks.

### Internal Spacing Rhythm
- **Component Padding:** Standard cards utilize `space-2xl` (32px / 2rem) internal padding to maintain breathing room between text and frosted borders.
- **Hero & Section Breaks:** Sections must use `space-3xl` or double `space-3xl` top/bottom offsets to evoke editorial spread dynamics rather than dense utility dashboards.

## Elevation & Depth

Visual hierarchy does not rely on opaque stacking; instead, it relies on light refraction, chromatic diffusion, and back-surface layering.

### The Glass System
- **Layer 0 (Base Canvas):** Midnight gradient plane housing ambient radial blurs (color nodes of `#6366f1` and `#06b6d4` set at 15–20% opacity with 120px Gaussian blur).
- **Layer 1 (Recessed/Passive):** Background chips, code panels, and tab wells. `background: rgba(255, 255, 255, 0.03); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.06);`.
- **Layer 2 (Primary Glass Cards):** Content panels, project case studies, and navigation bars. `background: rgba(255, 255, 255, 0.06); backdrop-filter: blur(16px); border: 1px solid rgba(255, 255, 255, 0.12); box-shadow: 0 8px 32px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.10);`.
- **Layer 3 (Floating Modals & Flyouts):** `background: rgba(255, 255, 255, 0.09); backdrop-filter: blur(24px); border: 1px solid rgba(255, 255, 255, 0.20); box-shadow: 0 24px 64px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.20);`.

### Ambient Accent Glows
Interactive and highlighted components project tinted light onto the plane behind them:
- **Indigo Aura:** `box-shadow: 0 10px 30px rgba(99, 102, 241, 0.20);`
- **Cyan Aura:** `box-shadow: 0 10px 30px rgba(6, 182, 212, 0.20);`
- **Hover Transitions:** All glass card elevation shifts must animate smoothly using a cubic-bezier timing curve (`cubic-bezier(0.16, 1, 0.3, 1)`) across 300ms, lifting 2px along the Y-axis while brightening the frosted surface to `rgba(255, 255, 255, 0.10)`.

## Shapes

The design system maintains strict geometric harmony: rounded contours counter the sharp mechanical nature of typography and borders.

- **Standard Elements (Buttons, Inputs, Metric Chips, Pills):** 8px border-radius (`rounded-md`). Creates concise, clickable entities that read as compact physical keys.
- **Card Containers & Visual Modules:** 16px border-radius (`rounded-lg`). Provides comfortable framing for case studies, media containers, and editorial blocks.
- **Overlays, Modals & Floating Shelves:** 24px border-radius (`rounded-xl`). Reinforces a soft, lens-like floating presence above the canvas.
- **Nested Border Curvature Rule:** When placing elements inside parent glass containers, maintain concentricity: child border radius equals parent radius minus internal padding.

## Components

### Buttons
- **Primary Action:** Solid electric indigo background (`#6366f1`) with primary white text (`#ffffff`), 8px corner radius, font: `DM Sans` Medium (15px). Height: 44px. Box shadow: `0 10px 24px rgba(99, 102, 241, 0.25)`. Hover state triggers scale `1.01` and an elevated glow shadow (`0 14px 32px rgba(99, 102, 241, 0.40)`).
- **Secondary Glass Action:** `rgba(255, 255, 255, 0.06)` background with 1px border `rgba(255, 255, 255, 0.14)`. Text: `#f1f5f9`. Hover shifts background to `rgba(255, 255, 255, 0.12)` and border to `rgba(255, 255, 255, 0.25)`.
- **Tertiary Ghost Action:** Transparent background with no border, muted text `#94a3b8`. Hover transitions to `#f1f5f9` with an underline glow accent.

### Chips & Metadata Tags
- **Design:** Compact height (26px), 8px corner radius, horizontal padding 10px.
- **Style:** Mono typography (`label-code`), `rgba(255, 255, 255, 0.04)` background, 1px border `rgba(255, 255, 255, 0.10)`, text color `#cbd5e1`.
- **Status Indicator:** Features an optional 6px luminous dot with a matching radial pulse (e.g., `#06b6d4` with `box-shadow: 0 0 8px #06b6d4`).

### Cards & Project Showcases
- **Structure:** 16px corner radius, internal padding of 32px (`space-2xl`). 
- **Surface:** `rgba(255, 255, 255, 0.06)` background with `backdrop-filter: blur(16px)` and border `1px solid rgba(255, 255, 255, 0.12)`.
- **Internal Spec:** Prominent display of metadata in `JetBrains Mono` at the card top, followed by `headline-sm` title, rich editorial description in `body-md`, and live anchor links at the footer.
- **Top Border Specular Highlight:** Inset shadow `inset 0 1px 0 rgba(255, 255, 255, 0.12)` simulates light catching the top beveled edge of cut glass.

### Input Fields & Controls
- **Text Inputs:** Height 48px, 8px radius, `rgba(255, 255, 255, 0.03)` surface with 1px `rgba(255, 255, 255, 0.12)` border. Text in `#f1f5f9`, placeholder in `#475569`. Focus state applies a 1px border `#6366f1` and an outer glow `0 0 0 3px rgba(99, 102, 241, 0.20)`.
- **Checkboxes & Radios:** 18px dimensions, 4px radius (checkbox) or 50% pill (radio). Inactive: transparent with 1.5px `rgba(255, 255, 255, 0.25)` border. Checked: `#6366f1` fill with crisp white check/pip icon and subtle indigo aura glow.

### Lists & Activity Feeds
- **Style:** Borderless rows separated by `1px solid rgba(255, 255, 255, 0.06)` horizontal dividing rules.
- **Hover:** Entire row transitions to `rgba(255, 255, 255, 0.03)` on hover with an indented 4px primary-accent indicator bar on the far-left border.

### Portfolio-Specific Components
- **Code Artifacts Panel:** Dark glass terminal frame with faux macOS traffic light buttons (`rgba(255, 255, 255, 0.15)`), active syntax highlighting using secondary and tertiary accents against deep canvas tones.
- **Metric Anchor:** Standalone numerical blocks displaying a massive numeric KPI in `Bricolage Grotesque` Display size with a low-opacity trailing label in `JetBrains Mono`.

## Brand & Style

This design system delivers an elevated, dark-mode-first digital atelier for senior designers, creative engineers, and technical leaders. The aesthetic merges the sharp editorial rigor of print typography with cutting-edge optical glass physics. It establishes an immersive, anti-generic personal presence that feels authored rather than assembled.

Key creative philosophies:
- **Atmospheric Depth:** Visual layers emerge from deep midnight gradients through luminous refraction and variable diffusion instead of flat card containers.
- **Editorial Contrast:** Expressive, tightly tracked display typography sets an uncompromising tone, offset by precise geometric sans body copy and technical monospaced indices.
- **Controlled Luminescence:** Color is deployed as light—subtle tinted radial glows, edge highlights, and refractive glass panels that respond organically to interaction.
- **Content Authenticity:** Avoid generic placeholder imagery. Visual assets lean into live interactive code modules, generative ambient canvases, tactile vector artifacts, and typographic scale.

## Layout & Spacing

This design system uses an asymmetric 12-column grid balanced on an 8px rhythmic sub-grid.

### Layout Principles
- **Desktop (1200px+):** 12 columns with 24px (`1.5rem`) gutters and generous 64px (`4rem`) outer margins. Content spreads with deliberate editorial negative space; asymmetrical spans (e.g., 5-column descriptor beside a 7-column interactive preview) disrupt monolithic SaaS grids.
- **Tablet (768px - 1199px):** 8 columns with 20px gutters and 32px (`2rem`) margins. Multi-column editorial blocks collapse gracefully into 4-column balanced modules.
- **Mobile (< 768px):** 4 columns with 16px (`1rem`) gutters and 20px (`1.25rem`) margins. Content arranges strictly into vertical flow stacks.

### Internal Spacing Rhythm
- **Component Padding:** Standard cards utilize `space-2xl` (32px / 2rem) internal padding to maintain breathing room between text and frosted borders.
- **Hero & Section Breaks:** Sections must use `space-3xl` or double `space-3xl` top/bottom offsets to evoke editorial spread dynamics rather than dense utility dashboards.

## Elevation & Depth

Visual hierarchy does not rely on opaque stacking; instead, it relies on light refraction, chromatic diffusion, and back-surface layering.

### The Glass System
- **Layer 0 (Base Canvas):** Midnight gradient plane housing ambient radial blurs (color nodes of `#6366f1` and `#06b6d4` set at 15–20% opacity with 120px Gaussian blur).
- **Layer 1 (Recessed/Passive):** Background chips, code panels, and tab wells. `background: rgba(255, 255, 255, 0.03); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.06);`.
- **Layer 2 (Primary Glass Cards):** Content panels, project case studies, and navigation bars. `background: rgba(255, 255, 255, 0.06); backdrop-filter: blur(16px); border: 1px solid rgba(255, 255, 255, 0.12); box-shadow: 0 8px 32px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.10);`.
- **Layer 3 (Floating Modals & Flyouts):** `background: rgba(255, 255, 255, 0.09); backdrop-filter: blur(24px); border: 1px solid rgba(255, 255, 255, 0.20); box-shadow: 0 24px 64px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.20);`.

### Ambient Accent Glows
Interactive and highlighted components project tinted light onto the plane behind them:
- **Indigo Aura:** `box-shadow: 0 10px 30px rgba(99, 102, 241, 0.20);`
- **Cyan Aura:** `box-shadow: 0 10px 30px rgba(6, 182, 212, 0.20);`
- **Hover Transitions:** All glass card elevation shifts must animate smoothly using a cubic-bezier timing curve (`cubic-bezier(0.16, 1, 0.3, 1)`) across 300ms, lifting 2px along the Y-axis while brightening the frosted surface to `rgba(255, 255, 255, 0.10)`.

## Components

### Buttons
- **Primary Action:** Solid electric indigo background (`#6366f1`) with primary white text (`#ffffff`), 8px corner radius, font: `DM Sans` Medium (15px). Height: 44px. Box shadow: `0 10px 24px rgba(99, 102, 241, 0.25)`. Hover state triggers scale `1.01` and an elevated glow shadow (`0 14px 32px rgba(99, 102, 241, 0.40)`).
- **Secondary Glass Action:** `rgba(255, 255, 255, 0.06)` background with 1px border `rgba(255, 255, 255, 0.14)`. Text: `#f1f5f9`. Hover shifts background to `rgba(255, 255, 255, 0.12)` and border to `rgba(255, 255, 255, 0.25)`.
- **Tertiary Ghost Action:** Transparent background with no border, muted text `#94a3b8`. Hover transitions to `#f1f5f9` with an underline glow accent.

### Chips & Metadata Tags
- **Design:** Compact height (26px), 8px corner radius, horizontal padding 10px.
- **Style:** Mono typography (`label-code`), `rgba(255, 255, 255, 0.04)` background, 1px border `rgba(255, 255, 255, 0.10)`, text color `#cbd5e1`.
- **Status Indicator:** Features an optional 6px luminous dot with a matching radial pulse (e.g., `#06b6d4` with `box-shadow: 0 0 8px #06b6d4`).

### Cards & Project Showcases
- **Structure:** 16px corner radius, internal padding of 32px (`space-2xl`). 
- **Surface:** `rgba(255, 255, 255, 0.06)` background with `backdrop-filter: blur(16px)` and border `1px solid rgba(255, 255, 255, 0.12)`.
- **Internal Spec:** Prominent display of metadata in `JetBrains Mono` at the card top, followed by `headline-sm` title, rich editorial description in `body-md`, and live anchor links at the footer.
- **Top Border Specular Highlight:** Inset shadow `inset 0 1px 0 rgba(255, 255, 255, 0.12)` simulates light catching the top beveled edge of cut glass.

### Input Fields & Controls
- **Text Inputs:** Height 48px, 8px radius, `rgba(255, 255, 255, 0.03)` surface with 1px `rgba(255, 255, 255, 0.12)` border. Text in `#f1f5f9`, placeholder in `#475569`. Focus state applies a 1px border `#6366f1` and an outer glow `0 0 0 3px rgba(99, 102, 241, 0.20)`.
- **Checkboxes & Radios:** 18px dimensions, 4px radius (checkbox) or 50% pill (radio). Inactive: transparent with 1.5px `rgba(255, 255, 255, 0.25)` border. Checked: `#6366f1` fill with crisp white check/pip icon and subtle indigo aura glow.

### Lists & Activity Feeds
- **Style:** Borderless rows separated by `1px solid rgba(255, 255, 255, 0.06)` horizontal dividing rules.
- **Hover:** Entire row transitions to `rgba(255, 255, 255, 0.03)` on hover with an indented 4px primary-accent indicator bar on the far-left border.

### Portfolio-Specific Components
- **Code Artifacts Panel:** Dark glass terminal frame with faux macOS traffic light buttons (`rgba(255, 255, 255, 0.15)`), active syntax highlighting using secondary and tertiary accents against deep canvas tones.
- **Metric Anchor:** Standalone numerical blocks displaying a massive numeric KPI in `Bricolage Grotesque` Display size with a low-opacity trailing label in `JetBrains Mono`.