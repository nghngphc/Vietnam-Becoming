import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { WorldId } from '../content/types';
import { worlds, worldById } from '../content/worlds';
import { ui } from '../content/ui';
import { useApp } from '../lib/app';
import { recordChoice } from '../lib/participation';
import { cardBlob, drawCard, FORMATS, type Format } from '../lib/shareCard';
import { Page } from './Chrome';

/** THE FUTURE I BELIEVE IN — choose a world, get a shareable card. No personal data. */
export function Future() {
  const { route, t, go, lang, siteUrl, mode } = useApp();
  const chosen = route[1] && worldById[route[1]] ? worldById[route[1]] : null;
  const [format, setFormat] = useState<Format>(() => (window.innerWidth > window.innerHeight * 1.2 ? '1:1' : '9:16'));
  const [msg, setMsg] = useState('');
  const canvas = useRef<HTMLCanvasElement>(null);
  const shareUrl = chosen ? `${siteUrl}?lang=${lang}#/future/${chosen.id}` : siteUrl;

  useEffect(() => {
    if (chosen && canvas.current) void drawCard(canvas.current, chosen, lang, format, `${siteUrl}?lang=${lang}#/w/${chosen.id}`);
  }, [chosen, lang, format, siteUrl]);

  const choose = (id: WorldId) => {
    void recordChoice(id, mode !== 'personal');
    go(`future/${id}`);
  };
  const file = async () => {
    const blob = await cardBlob(canvas.current!);
    return blob && new File([blob], `vietnam-becoming-2030-${chosen!.id}-${format.replace(':', 'x')}.png`, { type: 'image/png' });
  };
  const download = async () => {
    const f = await file();
    if (!f) return;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(f); a.download = f.name; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  };
  const share = async () => {
    const f = await file();
    const data: ShareData = { title: t(ui.campaign), text: t(chosen!.pledge), url: shareUrl };
    try {
      if (f && navigator.canShare?.({ files: [f] })) await navigator.share({ ...data, files: [f] });
      else if (navigator.share) await navigator.share(data);
      else await copy();
    } catch { /* visitor cancelled */ }
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(shareUrl); setMsg(t(ui.copied)); } catch { setMsg(shareUrl); }
    setTimeout(() => setMsg(''), 2500);
  };

  if (!chosen) {
    return (
      <Page title={t(ui.chooseTitle)} lead={t(ui.chooseLead)} current="future" className="dark">
        <ul className="choose">
          {worlds.map((w, i) => (
            <li key={w.id} className="rise" style={{ '--d': `${i * 90}ms` } as CSSProperties}>
              <button style={{ background: w.color, color: w.ink }} onClick={() => choose(w.id)}>
                <small>{w.n}</small>
                <strong>{t(w.title)}</strong>
                <span>{t(w.pledge)}</span>
                <em>{t(ui.makeCard)} →</em>
              </button>
            </li>
          ))}
        </ul>
        <p className="tiny muted">{t(ui.chooseNote)}</p>
      </Page>
    );
  }

  const [fw, fh] = FORMATS[format];
  return (
    <Page title={t(ui.yourCard)} current="future" className="dark">
      <div className="card-layout">
        <div className="card-frame" style={{ aspectRatio: `${fw} / ${fh}` }} key={`${chosen.id}${format}${lang}`}>
          <canvas ref={canvas} role="img" aria-label={`${t(chosen.pledge)} ${t(chosen.fact)}`} />
        </div>
        <div className="card-actions">
          <p className="eyebrow"><span>{t(ui.format)}</span></p>
          <div className="formats" role="group" aria-label={t(ui.format)}>
            {(Object.keys(FORMATS) as Format[]).map((f) => (
              <button key={f} className={f === format ? 'on' : ''} aria-pressed={f === format} onClick={() => setFormat(f)}>{f}</button>
            ))}
          </div>
          <button className="cta" onClick={download}>{t(ui.download)} ↓</button>
          <button className="cta alt" onClick={share}>{t(ui.share)} ↗</button>
          <button className="link" onClick={copy}>{t(ui.copyLink)}</button>
          <p className="tiny" role="status">{msg}</p>
          <hr />
          <button className="link" onClick={() => go('future')}>← {t(ui.chooseAnother)}</button>
          <button className="link" onClick={() => go('collective')}>{t(ui.seeCollective)} →</button>
          <button className="link" onClick={() => go(`w/${chosen.id}/imagine`)}>{t(chosen.title)} →</button>
        </div>
      </div>
    </Page>
  );
}
