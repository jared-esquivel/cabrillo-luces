# LUCES Digital Brand Guidelines

> These guidelines describe the **proposed LUCES digital identity**. The colors, gradients and graphic language below are not official SHPE or Cabrillo College brand specifications. Official SHPE and Cabrillo logos must be used unmodified and only with approval.

## 1. Positioning

**The future is brighter together.**

*LUCES* means "lights." Light is the organizing metaphor: opportunity, growth, discovery, innovation, community and access to STEM. The experience should feel fluid, expressive, optimistic, welcoming, ambitious and human — a premium creative studio crossed with a modern collegiate STEM organization.

## 2. Color palette

### Primary
| Name | HEX | Token |
|---|---|---|
| LUCES Deep Blue | `#003B71` | `--luces-blue` / `bg-luces-blue` |
| Vibrant Orange | `#F47721` | `--luces-orange` |
| Coastal Teal | `#007F86` | `--luces-teal` |
| Midnight Navy | `#071C38` | `--luces-midnight` |

### Supporting
| Name | HEX | Token |
|---|---|---|
| Electric Blue | `#2358A4` | `--luces-electric` |
| Sunrise Orange | `#FF9951` | `--luces-sunrise` |
| Golden Light | `#FFAA52` | `--luces-gold` |
| Warm Coral | `#E45D36` | `--luces-coral` |
| Soft White | `#F5F7FA` | `--luces-white` |
| Dark Slate | `#142438` | `--luces-slate` |

White (`#FFFFFF`) is used for text and buttons on dark fields.
**Never introduce** purple, pink, neon green or other unrelated accents.

### Accessibility shades (text only)
Vibrant Orange on Soft White is ≈2.6:1, which fails WCAG. For orange *text* on light backgrounds use:

| Token | HEX | Contrast on Soft White | Use |
|---|---|---|---|
| `--luces-orange-text` | `#C95A14` | ≈3.9:1 | Large display text (e.g. "A Familia.") |
| `--luces-orange-ink` | `#B04A0A` | ≈5.1:1 | Body-size labels and categories |

Verified pairings: Midnight on Vibrant Orange ≈6.1:1 · White on Coastal Teal ≈4.8:1 · Sunrise on Deep Blue ≈5.3:1 · Sunrise on Midnight ≈8:1.

## 3. Signature gradients

```css
--gradient-spectrum: linear-gradient(135deg, #007F86 0%, #2358A4 45%, #E45D36 78%, #FFAA52 100%);
--gradient-midnight: linear-gradient(135deg, #071C38, #003B71);
--gradient-sunrise:  linear-gradient(135deg, #E45D36, #F47721, #FFAA52);
--gradient-coastal:  linear-gradient(135deg, #003B71, #007F86);
```

- **Spectrum** — the light itself. Reserved for the fluid light form and hero moments.
- **Midnight** — every hero and the night field the light moves through.
- **Sunrise** — warm accents and image placeholders.
- **Coastal** — Cabrillo's coastline; calm supporting panels.

## 4. Typography

| Role | Family | Desktop size | Notes |
|---|---|---|---|
| Hero | Space Grotesk 700 | 112px (`.display-hero`) | line-height .92, tracking −0.045em |
| Page heading | Space Grotesk 700 | 88px (`.display-page`) | tracking −0.04em |
| Section heading | Space Grotesk 700 | 72px (`.display-section`) | tracking −0.035em |
| Subheading | Space Grotesk 600 | 36px (`.subheading`) | |
| Body | Inter 400–600 | 16–18px | line-height 1.65 |
| Lede | Inter | 20px (`.lede`) | |

All sizes use `clamp()` to scale fluidly. Headlines break into intentional lines and are the focal point of each section — avoid eyebrow labels above them.

## 5. Graphic language

| Element | Component | Use |
|---|---|---|
| Fluid light form | `FluidGradient` | Signature organic Spectrum silhouette; bleeds past the top/right edges; never a circle blob |
| Organic waves | `WaveDivider`, `WaveEdge` | Every change of background color; optional thin accent line |
| Eight-point radiant star | `RadiantStar` | Cardinal rays long, diagonal rays shorter; used small and sparingly |
| Orbital symbol | `OrbitalGraphic` | Two thin concentric orbits around a radiant star, with orbiting light particles |
| Engineering geometry | `EngineeringGeometry` | Drafting circles, protractor ticks, crosshair — low opacity on Orange |
| Flowing lines | `FlowLines` | Parallel light strands that draw in on scroll |
| Arch | `Arch` | Gateway / opportunity |
| Light particles | `LightParticles` | Twinkling points on dark or teal fields |

These shapes are designed to extend to flyers, slides and social graphics: export the SVGs from the components and keep the same palette.

## 6. Motion

- **Ambient** (hero): shape morph ≈14s, gradient rotation ≈11s, orbit rotation 46–72s, star pulse 9s, float 13s. Slow and calm.
- **Entrances**: fade-and-rise (0.85s), line-masked headline reveals (0.95s, 90ms stagger), inset image mask reveals (1.2s). Easing `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Hover**: arrow slide-through, animated underline, gentle image scale (1.04), color shifts, magnetic primary CTAs on mouse pointers only.
- **Never** hijack scrolling or delay content. Under `prefers-reduced-motion` all ambient, parallax, morph and mask animations are disabled.

## 7. Photography

- Authentic LUCES moments only: real members, real events, with consent.
- No AI-generated images and no stock photography implying it shows LUCES.
- Warm, natural light; candid over posed; people in the frame doing things.
- Supply WebP, ≥2000px on the long edge for cinematic/hero slots, ≥1200px elsewhere.
- Recommended ratios: event hero 21:9 (crops to 16:9 / 4:3 on smaller screens), familia 5:4, leadership 4:5.

## 8. Component styling

- **Buttons** — pill-shaped, semibold, with the animated ↗ arrow.
  Orange + Midnight text (primary on dark/blue), White + Deep Blue text (on teal/dark), White + Midnight (nav).
- **Text links** — semibold, animated underline + arrow.
- **Lists over cards** — prefer editorial rows with hairline dividers to boxed cards; use rounded panels rarely.
- **Image frames** — vary ratios and corner radii; use the organic mask (`.organic-mask`) for community imagery.

## 9. Restrictions

Do not: replace the palette · change the hero headline or homepage section order · use heavy glassmorphism · build repetitive bento grids · overuse rounded cards · add eyebrow labels over every heading · use unrelated gradients · use AI imagery · invent achievements, statistics, meeting details, registration details or sponsors · alter institutional logos · ship nonfunctional buttons.
