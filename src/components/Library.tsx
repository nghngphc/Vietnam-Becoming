import { useEffect, useMemo, useState } from 'react';
import type { Project } from '../content/types';
import { placeById } from '../content/places';
import { projects, strandNames } from '../content/projects';
import { worlds, worldById } from '../content/worlds';
import { evidenceHelp, evidenceNames, ui } from '../content/ui';
import { useApp } from '../lib/app';
import { Page } from './Chrome';

/** THE IMPACT LIBRARY — the evidence layer behind the story. */
export function Library() {
  const { route, t, go, lang } = useApp();
  const open = route[1] ?? null;
  const [q, setQ] = useState('');
  const [group, setGroup] = useState<'world' | 'strand'>('world');

  useEffect(() => {
    if (!open) return;
    const el = document.getElementById(`p-${open}`);
    if (el) { (el as HTMLDetailsElement).open = true; el.scrollIntoView({ block: 'start' }); }
  }, [open, group]);

  const match = (p: Project) => {
    const s = q.trim().toLowerCase();
    if (!s) return true;
    const hay = [p.name.en, p.name.vi, p.summary.en, p.summary.vi, ...p.partners, ...p.places.map((id) => `${placeById[id]?.name.en} ${placeById[id]?.name.vi}`)].join(' ').toLowerCase();
    return hay.includes(s);
  };

  const groups = useMemo(() => {
    const list = projects.filter(match);
    if (group === 'world') {
      return [
        ...worlds.map((w) => ({ key: w.id, title: `${w.n} · ${t(w.title)}`, color: w.color, items: list.filter((p) => p.worlds.includes(w.id)) })),
        { key: 'org', title: t(strandNames.org), color: '#888', items: list.filter((p) => p.worlds.length === 0) },
      ];
    }
    return (Object.keys(strandNames) as (keyof typeof strandNames)[]).map((s) => ({ key: s, title: t(strandNames[s]), color: '#1C1648', items: list.filter((p) => p.strand === s) }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, group, lang]);

  const shownCount = projects.filter(match).length;

  return (
    <Page title={t(ui.library)} lead={t(ui.libraryLead)} current="library" className="paper">
      <details className="evidence-key">
        <summary>{t(ui.evidenceKey)}</summary>
        <dl>
          {Object.keys(evidenceNames).map((k) => (
            <div key={k}><dt className={`ev ev-${k}`}>{t(evidenceNames[k])}</dt><dd>{t(evidenceHelp[k])}</dd></div>
          ))}
        </dl>
        <h3>{t(ui.aboutTitle)}</h3>
        <p>{t(ui.about)}</p>
      </details>

      <div className="lib-controls">
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t(ui.search)} aria-label={t(ui.search)} />
        <div className="formats" role="group">
          <button className={group === 'world' ? 'on' : ''} aria-pressed={group === 'world'} onClick={() => setGroup('world')}>{t(ui.groupWorld)}</button>
          <button className={group === 'strand' ? 'on' : ''} aria-pressed={group === 'strand'} onClick={() => setGroup('strand')}>{t(ui.groupStrand)}</button>
        </div>
        <span className="tiny muted" role="status">{shownCount} / {projects.length}</span>
      </div>
      {shownCount === 0 && <p className="lede">{t(ui.noResults)}</p>}

      {groups.filter((g) => g.items.length).map((g, gi) => (
        <section key={g.key} className="lib-group">
          <h2><i style={{ background: g.color }} />{g.title} <small>{g.items.length}</small></h2>
          {g.items.map((p) => {
            // a project can sit under several worlds; only its first appearance carries the anchor id
            const first = group === 'strand' || groups.findIndex((x) => x.items.includes(p)) === gi;
            return (
              <details key={p.id} id={first ? `p-${p.id}` : undefined} className="lib-item" open={open === p.id && first}>
                <summary>
                  <strong>{t(p.name)}</strong>
                  <span className="tiny muted">{t(strandNames[p.strand])} · {t(ui.page)} {p.pages.join(', ')}</span>
                  {p.flag && <span className="ev ev-gap">{t(ui.gap)}</span>}
                </summary>
                <p>{t(p.summary)}</p>
                {p.figures.length > 0 && (
                  <>
                    <h3>{t(ui.figures)}</h3>
                    <ul className="figures">
                      {p.figures.map((f, i) => (
                        <li key={i}><span>{t(f.text)}</span><span className={`ev ev-${f.evidence}`}>{t(evidenceNames[f.evidence])}</span><span className="tiny muted">{t(ui.page)} {f.src}</span></li>
                      ))}
                    </ul>
                  </>
                )}
                {p.ambition && (<><h3>{t(ui.ambition)}</h3><p><span className="ev ev-ambition">{t(evidenceNames.ambition)}</span> {t(p.ambition)}</p></>)}
                {p.flag && (<><h3>{t(ui.gap)}</h3><p>{t(p.flag)}</p></>)}
                {p.partners.length > 0 && (<><h3>{t(ui.partners)}</h3><p>{p.partners.join(' · ')}</p></>)}
                {p.places.length > 0 && (<><h3>{t(ui.placesLabel)}</h3><p>{p.places.map((id) => t(placeById[id].name)).join(' · ')}</p></>)}
                {p.worlds.length > 0 && (
                  <>
                    <h3>{t(ui.contributes)}</h3>
                    <div className="chips small">
                      {p.worlds.map((w) => (
                        <button key={w} style={{ background: worldById[w].color, color: worldById[w].ink, borderColor: worldById[w].color }} onClick={() => go(`w/${w}/happening`)}>{t(worldById[w].short)} →</button>
                      ))}
                    </div>
                  </>
                )}
              </details>
            );
          })}
        </section>
      ))}
    </Page>
  );
}
