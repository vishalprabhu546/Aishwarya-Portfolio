---
name: Haute Editorial
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f4'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1a1c1c'
  on-surface-variant: '#4c4546'
  inverse-surface: '#2f3131'
  inverse-on-surface: '#f0f1f1'
  outline: '#7e7576'
  outline-variant: '#cfc4c5'
  surface-tint: '#5e5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1b1b1b'
  on-primary-container: '#848484'
  inverse-primary: '#c6c6c6'
  secondary: '#5d5f5f'
  on-secondary: '#ffffff'
  secondary-container: '#dcdddd'
  on-secondary-container: '#5f6161'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#1c1b1b'
  on-tertiary-container: '#858383'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c6'
  on-primary-fixed: '#1b1b1b'
  on-primary-fixed-variant: '#474747'
  secondary-fixed: '#e2e2e2'
  secondary-fixed-dim: '#c6c6c7'
  on-secondary-fixed: '#1a1c1c'
  on-secondary-fixed-variant: '#454747'
  tertiary-fixed: '#e5e2e1'
  tertiary-fixed-dim: '#c8c6c5'
  on-tertiary-fixed: '#1c1b1b'
  on-tertiary-fixed-variant: '#474746'
  background: '#f9f9f9'
  on-background: '#1a1c1c'
  surface-variant: '#e2e2e2'
typography:
  display-lg:
    fontFamily: Bodoni Moda
    fontSize: 84px
    fontWeight: '600'
    lineHeight: 92px
    letterSpacing: -0.02em
  display-md:
    fontFamily: Bodoni Moda
    fontSize: 64px
    fontWeight: '500'
    lineHeight: 72px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Bodoni Moda
    fontSize: 48px
    fontWeight: '400'
    lineHeight: 56px
  headline-lg-mobile:
    fontFamily: Bodoni Moda
    fontSize: 32px
    fontWeight: '500'
    lineHeight: 40px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.15em
  quote:
    fontFamily: Bodoni Moda
    fontSize: 24px
    fontWeight: '400'
    lineHeight: 36px
spacing:
  unit: 8px
  container-max: 1440px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 64px
  section-gap: 160px
---

## Brand & Style

This design system is engineered for the high-end fashion industry, drawing direct inspiration from the golden era of editorial print. The brand personality is prestigious, avant-garde, and unapologetically sophisticated. It targets an audience of creative directors, luxury buyers, and connoisseurs who value artistic intent over utilitarian speed.

The design style is **Minimalist Editorial**. It prioritizes cinematic imagery through generous whitespace and a "less is more" philosophy. The UI acts as a silent gallery frame, using precise alignment and subtle motion to guide the user's eye. There is a heavy emphasis on asymmetrical balance to create a sense of dynamic motion, mimicking the layout of a physical fashion magazine.

## Colors

The palette is strictly monochromatic with a focus on high-contrast drama. 

- **Stark White (#FFFFFF)**: The primary canvas. It provides the "breathable" space required for luxury positioning.
- **Deep Black (#000000)**: Used for high-impact typography and structural elements. It provides the "ink" that anchors the digital page.
- **Champagne (#F5F5F5)**: A soft neutral used for background sections and image containers to prevent pure white eye fatigue while maintaining a premium feel.
- **Charcoal (#1A1A1A)**: Utilized for secondary text and subtle UI states, offering a softer alternative to black for denser information.

Avoid the use of vibrant accent colors. Color should only enter the experience through the photography itself.

## Typography

Typography is the primary voice of this design system. We use a high-contrast serif for a sense of tradition and luxury, paired with a systematic sans-serif for modern clarity.

- **Headlines**: Use Bodoni Moda. It captures the essence of luxury mastheads. Display sizes should utilize tight tracking and large-scale presence.
- **Body Text**: Use Inter. Its neutral, systematic nature provides a necessary counterpoint to the decorative serif, ensuring legibility in long-form editorial pieces.
- **Labels**: Small-scale labels should always be in Inter, capitalized with generous letter spacing to evoke a "catalog" or "registry" feel.
- **Hierarchy**: Maintain extreme variance between display sizes and body sizes. Avoid middle-ground sizing; either go very large for impact or very small for sophistication.

## Layout & Spacing

The layout philosophy is based on an **Asymmetrical Editorial Grid**. Rather than standard symmetrical blocks, we utilize offset columns and intentional "dead space" to create a premium feel.

- **Grid**: A 12-column grid is used for desktop, but elements frequently span 5 or 7 columns to break symmetry.
- **Margins**: Exceptionally wide outer margins (64px+) isolate the content, treating each page as a curated exhibit.
- **Imagery**: Mix full-bleed "hero" sections with smaller, inset images. Inset images should often be off-center to create visual tension.
- **Vertical Spacing**: Use extreme vertical gaps (section-gap) between narrative shifts to allow the user to pause and absorb the visual content.

## Elevation & Depth

This system avoids the use of shadows to maintain a flat, printed-paper aesthetic. Depth is instead conveyed through:

- **Tonal Layering**: Overlapping elements (e.g., a text block slightly overlapping an image) to create a physical "pasted" look.
- **Hairline Borders**: 0.5pt or 1pt solid lines in Black or Charcoal used to separate metadata or define structural boundaries without adding bulk.
- **Z-Index Play**: Parallax scrolling effects where text moves at a different speed than the background image, creating a sophisticated spatial relationship.
- **Full-Screen Overlays**: Use pure white or pure black overlays with high opacity (95%+) for navigation menus to completely reset the user's focus.

## Shapes

The shape language is strictly **Sharp (0px)**. 

Luxury editorial design is rooted in the rectangular constraints of the printed page. Avoid all rounded corners. Buttons, image containers, input fields, and hover states must maintain crisp, 90-degree angles. This geometry communicates precision, discipline, and architectural strength.

## Components

- **Buttons**: Primary buttons are solid Black rectangles with White `label-caps` text. Secondary buttons are transparent with a 1px Black outline. Transition should be a subtle color fill on hover.
- **Imagery**: The most critical component. All images should use a "lazy-fade" entrance. Aspect ratios should be varied (e.g., 4:5 for portraits, 16:9 for cinematic spreads).
- **Navigation**: Minimalist. Use a hidden "Hamburger" or a simple text-based "Menu" label in the top right. The footer should be expansive, featuring a site map in `label-caps`.
- **Inputs**: Simple 1px bottom-border only. Labels float above in a small `label-caps` style. No background fill.
- **Cards**: For portfolio items, use a "ghost" card style where there is no visible container. The image is the card, and the title appears in `body-md` bold directly beneath it.
- **Progress Indicators**: If used for carousels, use thin horizontal lines (hairlines) rather than dots. The active state is indicated by a width increase or a color shift from Grey to Black.