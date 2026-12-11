import { useEffect, useState, type CSSProperties } from 'react';
import { worlds } from '../content/worlds';
import { ui } from '../content/ui';
import { useApp } from '../lib/app';
import { subscribe, type Tally } from '../lib/participation';
import { Qr } from './bits';
import { LangToggle, Wordmark } from './Chrome';

/**
 * COLLECTIVE MODE — a shared installation of the worlds visitors chose.
 * Shows only real recorded choices. With no backend configured it says so on screen.
 */
export function Collective() {
  const { t, go, siteUrl, lang, mode, fmt } = useApp();
  const [tally, setTally] = useState<Tally>({ counts: {}, scope: 'device' });
  useEffect(() => subscribe(setTally), []);
  const total = worlds.reduce((s, w) => s + (tally.counts[w.id] ?? 0), 0);
  const max = Math.max(1, ...worlds.map((w) => tally.counts[w.id] ?? 0));

  return (
    <div className="collective">
      <header className="topbar">
        <Wordmark />
        <div className="topbar-mid" />
        <LangToggle />
        {mode !== 'collective' && <button className="menu-btn" onClick={() => go('')}>{t(ui.journey)}</button>}
      </header>
      <div className="collective-head">
        <h1 className="display md">{t(ui.collectiveTitle)}</h1>
        <p className="big-number">{fmt(total)} <small>{t(ui.choices)}</small></p>
      </div>
      {total === 0 && <p className="lede">{t(ui.collectiveEmpty)}</p>}
      <ul className="columns" aria-live="polite">
        {worlds.map((w) => {
          const n = tally.counts[w.id] ?? 0;
          return (
            <li key={w.id} style={{ '--c': w.color, '--k': w.ink, '--h': `${(n / max) * 100}%` } as CSSProperties}>
              <div className="column-bar"><i>{n > 0 && Array.from({ length: Math.min(n, 60) }, (_, i) => <b key={i} />)}</i></div>
              <strong>{fmt(n)}</strong>
              <span>{t(w.short)}</span>
            </li>
          );
        })}
      </ul>
      <footer className="collective-foot">
        <p className="tiny">{t(tally.scope === 'shared' ? ui.collectiveShared : ui.collectiveDevice)}</p>
        <div className="collective-qr">
          <Qr url={`${siteUrl}?lang=${lang}#/future`} size={112} />
          <span>{t(ui.scanToChoose)}</span>
        </div>
        {mode !== 'collective' && <button className="cta" onClick={() => go('future')}>{t(ui.chooseTitle)} →</button>}
      </footer>
    </div>
  );
}
