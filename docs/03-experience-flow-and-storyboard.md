# 03 · Experience flow and storyboard

## Flow

```
Opening (3 screens) ──► World 1 ─► World 2 ─► … ─► World 6 ──► Final chapter (2) ──► The Future I Believe In ──► Card ──► Collective
                          each world = 6 screens (A–F)
        ▲                                                             │
        └── Chapters menu (skip, revisit) · Becoming Map · Impact Library (reachable from any story card)
```

Navigation: tap right/left, swipe, arrow keys / space / page keys, scroll wheel, on-screen arrows, chapter segments, "skip chapter", chapters menu. Autoplay is optional (▶) and never the only way forward. A year line at the top travels 2025 → 2030 across the whole journey; segments below it show position inside the current chapter.

## Colour grammar (applies to every chapter)

| Ground | Means | Screens |
|---|---|---|
| Dark indigo | A question, or data | A Imagine if · D Numbers |
| Full world colour | Speculative or aspirational | B Welcome to 2030 · F We're becoming |
| Paper | The verified present | C It's already happening · E Meet the people |

A visitor can tell fact from vision by the colour of the screen before reading a word.

## Opening

| # | Screen | Copy | Motion |
|---|---|---|---|
| 0.1 | Question | "What will Vietnam become by 2030?" / "Nobody knows yet. But some of it has already started." | All six world systems run side by side in thin bands, unnamed |
| 0.2 | Title | VIETNAM, / BECOMING / 2030. | Six colour bands rise from the floor; title words grow from light-condensed to heavy |
| 0.3 | Proposition | "The future isn't waiting to happen. It's already happening." CTA: Explore the future | Network system; source statement under the CTA |

## Each world — six screens

| Screen | Purpose | Layout | Motion | Evidence rule |
|---|---|---|---|---|
| A · Imagine if… | Provocation. No project names. | Dark; headline in the world's colour | World system at 40% behind kinetic headline | Speculative |
| B · Welcome to 2030 | Three human-scale scenes | Colour flood; numbered scenes appear one by one | World system in ink at low opacity | Tagged "A vision — not a prediction" |
| C · It's already happening | 5 (4 in world 6) real stories, one at a time | Paper; photo wipes in from the left; numbered tabs | Masked image reveal | Page ref on every card; link to library entry |
| D · The numbers behind the change | One hero figure with a visualisation, three supporting figures, one caveat | Dark; counter + dot field or ring | Counters ease to the exact value; dots accumulate, 1 dot = a stated unit | Evidence level and page on each figure |
| E · Meet the people | Real quotes; profile cards where the report has no quote | Paper; portrait where available | Card rise | Verbatim English; VI marked as translation |
| F · We're becoming… | One-line aspiration; hand-off to next world in *its* colour | Colour flood | Kinetic headline; CTA in next world's colour | Aspirational |

Per-world content for every screen, in both languages, is in `copy-deck.md`. Per-world motion principles:

| World | Hero figure (D) | Visualisation | Motion principle |
|---|---|---|---|
| 1 Heritage | 42 screening events | 42 dots | Weave → form |
| 2 Together | 350,000 people | dots, 1 = 500 | Two systems make a third |
| 3 Postcode | 4,300+ teachers | dots, 1 = 5 | Boundaries dissolve |
| 4 Climate | 880 young people | 880 dots, 1 = 1 | Ripples become currents |
| 5 Learn | 1,100+ QA practitioners | 1,100 dots | Orbits find a centre |
| 6 Discovery | ~80 researchers | ring: 64% women | Points become a network |

## Final chapter

| # | Copy | Motion |
|---|---|---|
| 7.1 | "The future is not one big thing waiting to happen." → "It is thousands of small things becoming possible." | All six systems again — now recognisable |
| 7.2 | Six world titles stack in colour · "Six worlds. One Vietnam, becoming." · "Vietnam, Becoming 2030." · "Together, we make more possible." | Stack assembles; each row links back to its world |

## The Future I Believe In

1. Six colour tiles, each with its pledge. One tap chooses. No sign-up, no personal data.
2. The card: pledge, one verified fact with page reference, campaign identity, text wordmark, QR to that world. Formats 9:16, 4:5, 1:1, 16:9. Download PNG, native share (with image where the device supports it), copy link.
3. Collective view: six columns, real counts only.

## Three viewing modes

| Mode | URL | Behaviour |
|---|---|---|
| Personal | `/` | Mobile-first, manual navigation, full chrome |
| Exhibition | `/?mode=exhibition` | Autoplay loop, larger type scale, no controls or cursor, QR "continue on your phone" to the same screen. Works portrait or landscape. Add `&world=heritage` to loop a single chapter as standalone content, `&lang=vi` for Vietnamese |
| Collective | `/?mode=collective` | Wall display of chosen worlds with QR to take part |

## Standalone extraction

Every screen is a URL (`#/w/<world>/<screen>`), so any chapter or single card can be screen-recorded for social, embedded in a partner article, or run as an opening film via `?mode=exhibition&world=<id>`.
