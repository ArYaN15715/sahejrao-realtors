# Design Brief

**Sahejrao Realtors Premium Corporate Real Estate Website**

## Tone & Purpose

Professional, confident, advisory — premium corporate real estate guidance for high-value commercial property buyers, investors, and lessees in Mumbai. No salesiness, no generic copy. Every section builds trust through expertise and bespoke counsel.

## Differentiation

Gold accent deployed sparingly on CTAs and active states; deep navy anchors the visual identity; editorial layout with generous breathing room elevates the experience beyond transactional property listing.

## Color Palette

| Token | OKLCH | RGB Hex | Usage |
|-------|-------|---------|-------|
| Primary (Navy) | 0.10 0.05 245 | #0F172A | Headings, primary text, anchors |
| Accent (Gold) | 0.725 0.15 60 | #C5A253 | CTAs, hover states, highlights |
| Secondary (Dark Gold) | 0.45 0.18 55 | #8B6B2E | Secondary accents, gradients |
| Background (White) | 0.97 0.002 0 | #F5F5F5 | Page background, cards |
| Muted (Light Grey) | 0.94 0.01 0 | #EEEBEB | Section dividers, subtle borders |

## Typography

| Layer | Font | Size | Weight | Use |
|-------|------|------|--------|-----|
| Display | Fraunces (serif, bundled) | 48–72px | 600–700 | Hero, section headings, premium drama |
| Body | DM Sans (sans-serif, bundled) | 16px | 400 | Paragraph, form text, readable body |
| Mono | Geist Mono (bundled) | 12px | 400 | Code, technical microcopy |
| Micro | DM Sans | 12px | 500 | Labels, microcopy, CTAs |

## Elevation & Depth

| Surface | Elevation | Shadow | Background | 3D Effect |
|---------|-----------|--------|------------|-----------|
| Page | Base | None | White | None |
| Card | Raised | `depth-lg` (4-layer) | White | Tilt on hover (rotateX/Y 4deg) |
| Floating / CTA | Float | `depth-xl` (4-layer, max) | White | Glow pulse animation |
| Sticky Nav | Above | Subtle bottom border | White with blur | None |
| Property Card | Premium | `gold-glow` (gold emphasis) | White | Tilt + border-glow animation |

## Structural Zones

| Zone | Background | Border | Treatment |
|------|-----------|--------|-----------|
| Header / Nav | White (bg-background) | Subtle grey bottom | Sticky, backdrop blur, shadows on scroll |
| Hero | Image (navy overlay 60%) | None | Full width, gradient gold accent on text |
| Content Sections | White or soft grey | Divide with muted borders | Alternating backgrounds (white, 0.94 grey) |
| Cards / Listings | White | 1px gold or grey | Hover lift (translate-y -2px, elevated shadow) |
| Forms | White / Card | Input borders (0.92 grey) | No radius (premium flat style) |
| Footer | Navy (0.10 0.05 245) | Top border gold | White text, gold accent links |

## Spacing & Rhythm

- **Page spacing**: 120px sections (desktop), 80px (tablet), 48px (mobile)
- **Card gap**: 32px desktop, 24px tablet, 16px mobile
- **Internal padding**: 32–48px cards, 24px inputs
- **Line height**: 1.6 body, 1.3 headings

## Component Patterns

**Buttons:**
- Primary (Gold): gradient background, white text, micro-scale on hover (1.03x), no radius
- Secondary (Navy outline): white bg, navy text, gold border on hover
- CTA (Sticky): Gold gradient, white text, "Explore Properties" / "Connect Now"

**Forms:**
- Inputs: White bg, 1px grey border, focus ring = gold
- Labels: Navy text, DM Sans 12px 500, uppercase microcopy
- Validation: Red (destructive token)

**Cards (Properties/Investment):**
- White bg, no radius, grey border, hover lift animation
- Image: 300×200px, fill object-cover
- Meta: Gold price tag, navy title, grey description
- CTA: Gold text link or secondary button

## Motion & Animation Expansion

### CSS Keyframes
- **Fade-up**: 0.5s ease-out, entrance animation for sections
- **Float-pulse**: 3s infinite, subtle up-down drift (8px range)
- **Gradient-shift**: 8s infinite, animated background mesh gradients
- **Border-glow**: 2s infinite, pulsing gold border accent (cards)
- **Clip-reveal**: 0.8s ease-out, text mask reveal from left (editorial)
- **Counter-up**: 0.6s ease-out, number animation entrance

### Framer Motion Patterns (via React)
- **fadeUpStagger**: Offset children by 0.1s, cascading entrance
- **parallaxDrift**: Scroll-linked Y-axis movement (20-50px range)
- **cardTilt**: 3D perspective rotate on hover (rotateX/Y ±4deg)

### Interactive Effects
- **Stagger**: 0.1s delay between children (list items, card cascade)
- **Hover lift**: Cards 3D tilt + multi-layer shadow elevation
- **Button scale**: 1.03x on hover, 0.3s easing
- **All animations use `transform` + `opacity` only (GPU-friendly)**

## Animations & Effects

| Element | Animation | Duration | Easing | Depth |
|---------|-----------|----------|--------|-------|
| Section entrance | Fade-up (opacity, translateY) | 0.5s | ease-out | — |
| Card hover | 3D tilt + depth-lg shadow | 0.3s | ease | rotateX/Y ±4deg |
| Property card hover | Tilt + border-glow + lift | 0.3s + infinite | ease + ease-in-out | 3D + glow |
| Button hover | Scale 1.03x + glow | 0.3s | ease | gold-glow |
| Floating CTA | Float-pulse | 3s | ease-in-out | —8px drift |
| Text reveal | Clip-reveal | 0.8s | ease-out | Left-to-right mask |
| Stats counter | Counter-up | 0.6s | ease-out | Fade + slide up |
| Background | Gradient-shift (animated mesh) | 8s | ease | Subtle color drift |

## Constraints

- **Performance**: Lighthouse > 90, all animations under 0.8s
- **Laziness**: Images lazy-loaded WebP where possible
- **Accessibility**: WCAG AA+, focus visible on all interactives, semantic HTML
- **Mobile**: Responsive from 320px, touch-friendly CTAs (48px min tap target)

## Signature Detail

**Images**: 10+ premium, distinct Mumbai real estate photography (Unsplash) — hero skyline, office lobbies, aerial views, luxury retail, glass facades, boardrooms, terraces. Each section unique; no repeated imagery.

**Fonts**: Fraunces (serif, editorial drama) for headings; DM Sans (geometric personality) for body. Bundled locally for zero-latency loading.

**Depth**: Multi-layer shadows (4-layer depth tokens), 3D card tilts on hover, parallax scroll-linked animations, pulsing gold border glows on premium cards, animated gradient meshes in backgrounds.

**Motion**: Framer Motion + CSS keyframes orchestration—text reveals, number counters, floating CTAs, scroll-triggered parallax. All GPU-friendly (transform + opacity).

**Gold accent**: Sparingly deployed on CTAs, hover states, and card glows; navy provides gravitas; generous margins signal premium positioning. Editorial, immersive, distinctive—not template.

