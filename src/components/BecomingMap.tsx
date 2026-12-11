import { useMemo, useState } from 'react';
import type { Place, WorldId } from '../content/types';
import { places, placeById } from '../content/places';
import { projects } from '../content/projects';
import { worlds, worldById } from '../content/worlds';
import { ui } from '../content/ui';
import { useApp } from '../lib/app';
import { Page } from './Chrome';
import { onDark } from './Journey';

/**
 * THE BECOMING MAP — places × projects × worlds.
 * Points are projected from real coordinates. No borders or coastlines are drawn on purpose:
 * a production cartographic base map of Viet Nam must be an officially compliant one.
 */
const VN = { lat0: 23.5, lon0: 102.0, s: 30, x: 176, y: 96 };
const UK = { lat0: 56.5, lon0: -6.6, s: 22, x: 62, y: 78 };
const LEFT_LABEL = new Set(['glasgow', 'liverpool', 'nireland', 'birmingham']);
function xy(p: Place): [number, number] {
  const f = p.country === 'vn' ? VN : UK;
  const k = Math.cos(((p.country === 'vn' ? 16 : 54.5) * Math.PI) / 180);
  return [f.x + (p.lon - f.lon0) * f.s * k, f.y + (f.lat0 - p.lat) * f.s];
}

export function BecomingMap() {
  const { route, t, go } = useApp();
  const filter = (route[1] && worldById[route[1]] ? route[1] : null) as WorldId | null;
  const [sel, setSel] = useState<string | null>(null);

  const byPlace = useMemo(() => {
    const m: Record<string, typeof projects> = {};
    for (const pr of projects) for (const id of pr.places) (m[id] ??= []).push(pr);
    return m;
  }, []);
  const inWorld = (placeId: string, w: WorldId | null) => (byPlace[placeId] ?? []).filter((pr) => !w || pr.worlds.includes(w));

  const arcs = useMemo(() => {
    const out: { d: string; color: string; key: string }[] = [];
    for (const pr of projects) {
      if (filter && !pr.worlds.includes(filter)) continue;
      const uk = pr.places.filter((id) => placeById[id]?.country === 'uk');
      const vn = pr.places.filter((id) => placeById[id]?.country === 'vn');
      const w = worldById[filter ?? pr.worlds[0]];
      if (!w) continue;
      for (const a of uk) for (const b of vn.slice(0, 2)) {
        const [x1, y1] = xy(placeById[a]), [x2, y2] = xy(placeById[b]);
        out.push({ key: `${pr.id}${a}${b}`, color: onDark(w), d: `M${x1} ${y1} Q ${(x1 + x2) / 2 + 30} ${Math.min(y1, y2) - 40} ${x2} ${y2}` });
      }
    }
    return out;
  }, [filter]);

  const selected = sel ? placeById[sel] : null;
  const selProjects = sel ? inWorld(sel, filter) : [];
  const accent = filter ? onDark(worldById[filter]) : '#FEEB00';

  return (
    <Page title={t(ui.map)} lead={t(ui.mapLead)} current="map" className="dark">
      <div className="chips" role="group" aria-label={t(ui.world)}>
        <button className={!filter ? 'on' : ''} onClick={() => go('map')}>{t(ui.allWorlds)}</button>
        {worlds.map((w) => (
          <button key={w.id} className={filter === w.id ? 'on' : ''} style={filter === w.id ? { background: w.color, color: w.ink, borderColor: w.color } : undefined} onClick={() => go(`map/${w.id}`)}>
            <i style={{ background: w.color }} />{t(w.short)}
          </button>
        ))}
      </div>

      <div className="map-layout">
        <svg className="map" viewBox="0 0 400 600" role="group" aria-label={t(ui.map)}>
          <text x="22" y="62" className="map-region">UNITED KINGDOM</text>
          <text x="388" y="62" className="map-region" textAnchor="end">VIET NAM</text>
          <g className="map-arcs" key={filter ?? 'all'}>
            {arcs.map((a) => <path key={a.key} d={a.d} stroke={a.color} pathLength={1} />)}
          </g>
          {places.map((p) => {
            const [x, y] = xy(p);
            const n = inWorld(p.id, filter).length;
            const active = n > 0;
            const isSel = sel === p.id;
            const label = p.major || isSel || p.country === 'uk';
            const left = (p.country === 'vn' && p.lon > 107.3) || LEFT_LABEL.has(p.id);
            return (
              <g key={p.id} className={`map-place ${active ? 'active' : 'dim'} ${isSel ? 'sel' : ''}`}>
                {isSel && <circle cx={x} cy={y} r={13} className="map-halo" stroke={accent} />}
                <circle cx={x} cy={y} r={active ? Math.min(8, 3.2 + n * 0.55) : 2.4} fill={active ? accent : '#ffffff'} />
                {label && <text x={x + (left ? -10 : 10)} y={y + 3.5} textAnchor={left ? 'end' : 'start'}>{t(p.name)}</text>}
                <circle cx={x} cy={y} r={11} className="map-hit" tabIndex={active ? 0 : -1} role="button"
                  aria-label={`${t(p.name)} — ${n} ${t(ui.initiativesHere)}`}
                  onClick={() => active && setSel(p.id)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSel(p.id); } }} />
              </g>
            );
          })}
        </svg>

        <aside className="map-panel" aria-live="polite">
          {selected ? (
            <>
              <h2>{t(selected.name)}</h2>
              <p className="tiny muted">{selProjects.length} {t(ui.initiativesHere)}</p>
              <ul className="map-projects">
                {selProjects.map((pr) => (
                  <li key={pr.id}>
                    <button onClick={() => go(`library/${pr.id}`)}>
                      <span className="swatches">{pr.worlds.map((w) => <i key={w} style={{ background: worldById[w].color }} title={t(worldById[w].short)} />)}</span>
                      <strong>{t(pr.name)}</strong>
                      <span className="tiny">{t(ui.viewInLibrary)} →</span>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="lede">{filter ? t(worldById[filter].rationale) : t(ui.selectPlace)}</p>
          )}
          <h3 className="eyebrow"><span>{t(ui.placesList)}</span></h3>
          <div className="chips small">
            {places.filter((p) => inWorld(p.id, filter).length > 0).map((p) => (
              <button key={p.id} className={sel === p.id ? 'on' : ''} onClick={() => setSel(p.id)}>{t(p.name)} · {inWorld(p.id, filter).length}</button>
            ))}
          </div>
          <p className="tiny muted">{t(ui.mapNote)}</p>
        </aside>
      </div>
    </Page>
  );
}
