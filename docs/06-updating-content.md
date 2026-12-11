# 06 · Updating the content with future British Council projects

All content lives in `src/content/`. No component needs to change to add a project, a story, a statistic, a person or a whole world.

| File | Holds |
|---|---|
| `projects.ts` | The Impact Library: every initiative, its figures, partners, places, pages |
| `worlds.ts` | The six Ideal Worlds: every screen's copy, stories, stats, people |
| `places.ts` | Places and coordinates for the Becoming Map |
| `ui.ts` | Interface and campaign lines |
| `types.ts` | The content model and the evidence rules |

## The rule

Anything presented as fact needs a `src` page number from a published British Council document and an `evidence` level: `activity`, `output`, `outcome` or `ambition`. If you cannot cite it, it does not go in. If the source is thin, add the project anyway with a `flag` explaining the gap.

## Add a project

Append to `projects` in `projects.ts`:

```ts
p({
  id: 'my-project',                       // url-safe, unique
  en: 'Project name', vi: 'Tên dự án',
  strand: 'arts',                         // arts | he | studyuk | ispf | youth | english | teaching | exams | org
  worlds: ['heritage'],                   // one or more world ids
  sEn: 'One or two factual sentences.', sVi: '…',
  partners: ['Partner A'], places: ['hanoi', 'london'],
  figures: [f('120 participants', '120 người tham gia', 12, 'output')],   // text EN, text VI, page, evidence
  ambEn: 'Optional stated ambition.', ambVi: '…',
  flagEn: 'Optional evidence gap.', flagVi: '…',
  pages: [12],
}),
```

It appears in the library, on the map (if it has places) and in the generated matrices.

## Feature it in a world

In `worlds.ts`, add to that world's `stories` (with `projects: ['my-project']`), `stats` or `people`. Keep 4–5 stories and exactly one hero stat (the first) per world. For a person, `quote.en` must be verbatim; omit `quote` if there is none — the card then says so.

## Add a place

Add a line to `places.ts` with latitude and longitude. Use the name as printed in the source.

## Add a photo

Put a `.jpg` in `public/media/` and reference its file name (without extension) as `photo`. Confirm rights and consent first.

## Add or replace a world

Add an object to `worlds` (id, colours, all six screens) and its id to `WorldId` in `types.ts`. Add a draw routine under the same id in `WorldCanvas.tsx`, or reuse an existing one. Menus, map filters, the chooser, the card and the collective view pick it up automatically.

## New reporting year

Update the page references and the report title strings in `ui.ts` (`basedOn`, `verifiedTag`) and `shareCard.ts`. If several source documents are used, extend `src` from a page number to `{ doc, page }`.

## After any change

```bash
npm run build   # type-checks the content model
npm run docs    # regenerates 02-content-matrix, 05-source-matrix and copy-deck
```

## Turning on shared participation counts

Set `VITE_PARTICIPATION_API` at build time to an endpoint that implements the two calls described at the top of `src/lib/participation.ts`. Without it the collective view counts choices made on that device only, and says so on screen.
