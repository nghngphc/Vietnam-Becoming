# Vietnam, Becoming 2030

*The future isn't waiting to happen. It's already happening.*

An interactive, bilingual (English / Vietnamese), mobile-first story built from the **British Council in Viet Nam Annual Report 2024–25**. It turns 53 reported initiatives into six possible Vietnams of 2030 and shows the people already building each one.

> **Concept prototype.** Campaign copy, Vietnamese transcreation and visual identity are proposals subject to British Council brand and editorial approval. Colours and fonts are temporary tokens; the official logo is not reproduced; photographs are extracted from the report and need rights and consent clearance before any public use.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + static build in dist/ (any static host)
npm run docs       # regenerate the matrices and copy deck from the content data
```

## What's in it

| | Route |
|---|---|
| The Becoming Journey: opening, six worlds × six screens, final chapter | `#/`, `#/w/<world>/<screen>` |
| The Future I Believe In: choose a world, get a card in 9:16, 4:5, 1:1, 16:9 | `#/future`, `#/future/<world>` |
| The Becoming Map: places × projects × worlds | `#/map`, `#/map/<world>` |
| The Impact Library: every initiative with figures and page references | `#/library`, `#/library/<project>` |
| Collective view | `#/collective` |

Worlds: `heritage`, `together`, `postcode`, `delta`, `learn`, `discovery`. Screens: `imagine`, `vision`, `happening`, `numbers`, `people`, `becoming`.

Query options: `?lang=en|vi` · `?mode=exhibition` (autoplay loop for large screens) · `?mode=collective` (wall display) · `?world=<id>` (loop one chapter) · `?motion=off`.

## Deliverables

| # | Deliverable | Where |
|---|---|---|
| 1 | Strategic synthesis of the report | `docs/01-strategy.md` |
| 2 | Content matrix: every project × Ideal World | `docs/02-content-matrix.md` |
| 3–4 | Narrative platform, world territories and rationale | `docs/01-strategy.md` |
| 5 | Complete copy, English and Vietnamese | `docs/copy-deck.md` (generated from `src/content`) |
| 6 | Experience flow and storyboard | `docs/03-experience-flow-and-storyboard.md` |
| 7 | Visual identity and motion system | `docs/04-design-and-motion-system.md` |
| 8 | Interactive prototype | `src/` |
| 9 | Personalised sharing | `src/components/Future.tsx`, `src/lib/shareCard.ts` |
| 10 | Exhibition and collective modes | `?mode=exhibition`, `?mode=collective` |
| 11 | Source and fact-checking matrix | `docs/05-source-matrix.md` |
| 12 | How to update content | `docs/06-updating-content.md` |

## Stack

Vite, React 18+, TypeScript, plain CSS with custom properties, Canvas 2D and SVG. Two small runtime dependencies beyond React (`qrcode-generator`, self-hosted fonts). Tailwind, Framer Motion and GSAP were considered and left out: the motion here is variable-font keyframes, clip-path wipes and six small canvas routines, which CSS and Canvas handle without them.

## Known limitations

- **No backend.** The collective view counts choices on the current device only and says so. A shared tally needs the small API described in `src/lib/participation.ts`.
- **Share cards export as PNG**, not video.
- **The map is a constellation of points, not a cartographic map.** No borders are drawn. A production base map of Viet Nam must be an officially compliant one.
- **Not yet tested** on physical devices, with screen readers, or against a formal WCAG audit.
- See `docs/01-strategy.md` §6 for content gaps (missing voices, name diacritics, quote translations, image rights).

## Demo export

`npm run demo` writes `demo/vietnam-becoming-2030-demo.html`: the whole experience (code, fonts, photos) in one file that opens straight from disk, offline. `npm run build` still writes the multi-file site to `dist/` for a static host.

### Demo-only content — remove or clear before any public use

- **External quotes.** Four people cards in World 1 (Thao Vu, Lê Quốc Huy, Nguyen Duc Minh, Quyen Thien Dac) carry quotes copied verbatim from published interviews (The Slowdown, Disegno Journal, VOV World), not from the annual report. Each is tagged "Demo placeholder" on screen and links to its source; in the data they are the `Person` entries with an `ext` field. They were said in other contexts and need the speaker's permission, or replacing with fresh interviews. No published quote could be retrieved for Quoc Trung.
- **Colours.** The palette follows the British Council web look (indigo on white, bright accents), but britishcouncil.org could not be reached from the build environment, so the hex values in `src/styles.css`, `src/content/worlds.ts` and `src/components/Journey.tsx` are approximations to confirm against the live site or brand guidelines.
