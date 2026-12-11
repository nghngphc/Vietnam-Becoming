# 04 · Visual identity and motion design system

## Status: temporary tokens

**No British Council brand guidelines, logo files or fonts were supplied.** Everything visual here is a clearly marked stand-in, defined in one place (`:root` in `src/styles.css`, world colours in `src/content/worlds.ts`).

| Element | Prototype | Needed for production |
|---|---|---|
| Logo | Text wordmark "British Council" + "Concept prototype". The official logo is deliberately not redrawn | Approved logo files and clear-space rules |
| Typeface | Bricolage Grotesque Variable (display), Be Vietnam Pro (text) — open-source, full Vietnamese diacritics | British Council Sans, if licensed for web and Vietnamese |
| Colour | Sampled from the 2024–25 report's section colours | Official palette and approved pairings |
| Photography | Extracted from the report PDF (≈600 px) | Originals, usage rights, subject consent |

## Colour

Base: indigo `#1C1648`, paper `#FFF6EA`, white.

| World | Colour | Ink on it | Contrast |
|---|---|---|---|
| 1 Heritage | `#F37021` | indigo | 5.7 : 1 |
| 2 Together | `#D4007A` | white | 5.1 : 1 |
| 3 Postcode | `#FFD23F` | indigo | 11.6 : 1 |
| 4 Climate | `#2DC46B` | `#12243A` | 6.9 : 1 |
| 5 Learn | `#2BB5F0` | `#12243A` | 6.7 : 1 |
| 6 Discovery | `#5B2D90` | white | 9.4 : 1 |

Flat colour only: no gradients, no glass, no shadows except under the share card. On dark grounds worlds 2 and 6 use lighter tints (`#FF6FBE`, `#C3A6FF`) so accent text stays legible. Yellow and green are never used as text on paper, only as blocks behind dark text.

## Type

Headlines: weight 800, width 80–92%, tight leading in English and opened up for Vietnamese (`:lang(vi)` raises line-height so stacked diacritics never clip). Sizes are clamped against both viewport width and height so a headline always fits one screen.

## Graphic device

One asymmetric corner (top-right and bottom-left rounded), echoing the panels in the annual report. Used on cards, photos, buttons and the share card's fact panel. Buttons flip the corner on hover.

## Motion principles

Motion says "becoming": things connect, open, accumulate. Nothing spins for decoration.

| Technique | Where | Meaning |
|---|---|---|
| Variable-font kinetic type | Every headline: words rise while weight goes 200 → 800 and width opens | An idea gaining substance |
| Full-screen colour wipe | Every screen change: next screen rises with a rounded leading edge; previous recedes | Moving forward in time |
| Generative world system | Screens A, B, F and the share card | Each world's narrative as behaviour (below) |
| Counters | Numbers screens | Ease to the exact verified value, never past it |
| Accumulating dots | Hero figures | Each dot is a stated number of people or events |
| Masked image reveal | Story photos | The present coming into view |
| Year line | Top of every screen | How far into the future you have travelled |

### The six world systems (`src/components/WorldCanvas.tsx`)

Each is a pure function of time and pointer position on a 2D canvas, so it can be frozen to a still for reduced motion and for the share card. All respond to touch.

1. **Heritage — weave → form.** Nested woven squares relax into rounded contemporary shapes and back. The pattern is re-made, never replaced. Deliberately abstract: no specific ethnic motif is imitated.
2. **Together — two systems make a third.** Two independent line fields drift; where they cross, a new lattice of points appears that belongs to neither.
3. **Postcode — boundaries dissolve.** Points crowd into two clusters inside a grid of walls; the walls fade and the points spread until the field is evenly lit.
4. **Climate — ripples become currents.** Rings spread from points along a river that fans into a delta. A touch adds a ripple.
5. **Learn — orbits find a centre.** Travellers arrive from every edge along bending paths at one bright point.
6. **Discovery — points become a network.** Drifting nodes link when they come close; reach grows over time.

## Accessibility

- Respects `prefers-reduced-motion`, with a manual toggle in the menu (`?motion=off`): animations land in their final state, canvases render one still frame, counters show final values.
- Autoplay is off by default in personal mode; every screen is reachable by keyboard; visible focus ring.
- Headlines split for animation keep a single `aria-label`; counters expose their final value; the map has an equivalent list of places.
- `lang` is set on the document so screen readers switch voice.
- Not yet done: a formal WCAG 2.1 AA audit, and screen-reader testing in Vietnamese.
