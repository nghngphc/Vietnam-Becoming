import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import qrcode from 'qrcode-generator';
import type { Evidence, L } from '../content/types';
import { evidenceNames, ui } from '../content/ui';
import { useApp } from '../lib/app';

/** Kinetic headline: words rise in while the variable font widens and gains weight. */
export function Kinetic({ text, as = 'h1', className = '', delay = 0 }: { text: string; as?: 'h1' | 'h2' | 'p'; className?: string; delay?: number }) {
  const Tag = as;
  const lines = text.split('|');
  let i = 0;
  return (
    <Tag className={`kinetic ${className}`} aria-label={text.replace(/\|/g, ' ')}>
      {lines.map((line, li) => (
        <span className="k-line" key={li} aria-hidden="true">
          {line.split(' ').map((word, wi) => (
            <span className="k-word" key={wi} style={{ '--i': i++, '--d': `${delay}ms` } as CSSProperties}>
              {word}{' '}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}

/** Animated numeral. Lands on the exact verified value; shows it immediately if motion is off. */
export function Counter({ value, decimals = 0, prefix = '', suffix = '', duration = 1700 }: { value: number; decimals?: number; prefix?: string; suffix?: string; duration?: number }) {
  const { motion, fmt } = useApp();
  const [n, setN] = useState(motion ? 0 : value);
  useEffect(() => {
    if (!motion) { setN(value); return; }
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      setN(value * (1 - Math.pow(2, -10 * p)) / (1 - Math.pow(2, -10)));
      if (p < 1) raf = requestAnimationFrame(tick); else setN(value);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, motion, duration]);
  return (
    <span className="counter" aria-label={`${prefix}${fmt(value, decimals)}${suffix}`}>
      <span aria-hidden="true">{prefix}{fmt(n, decimals)}{suffix}</span>
    </span>
  );
}

const UNITS = [1, 5, 10, 25, 50, 100, 250, 500, 1000, 2500, 5000];
/** Accumulating field of dots. One dot = a stated number of people/events — never decorative. */
export function DotField({ value }: { value: number }) {
  const { t, fmt } = useApp();
  const unit = UNITS.find((u) => value / u <= 1100) ?? 5000;
  const count = Math.round(value / unit);
  const dots = useMemo(() => Array.from({ length: count }, (_, i) => i), [count]);
  return (
    <div className="dotfield-wrap">
      <div className={`dotfield ${count > 400 ? 'dense' : count < 80 ? 'sparse' : ''}`} aria-hidden="true">
        {dots.map((i) => (
          <i key={i} style={{ animationDelay: `${Math.round((i / count) * 1800) + 300}ms` }} />
        ))}
      </div>
      <p className="tiny dot-unit">{t(ui.dotUnit)} {fmt(unit)}</p>
    </div>
  );
}

export function Ring({ pct, label }: { pct: number; label: string }) {
  const r = 54, c = 2 * Math.PI * r;
  return (
    <div className="ring" role="img" aria-label={`${pct}% ${label}`}>
      <svg viewBox="0 0 140 140" aria-hidden="true">
        <circle cx="70" cy="70" r={r} className="ring-track" />
        <circle cx="70" cy="70" r={r} className="ring-value" strokeDasharray={c} style={{ '--off': c * (1 - pct / 100), '--full': c } as CSSProperties} transform="rotate(-90 70 70)" />
      </svg>
      <div className="ring-text"><strong><Counter value={pct} suffix="%" /></strong><span>{label}</span></div>
    </div>
  );
}

export function SourceTag({ pages, evidence }: { pages: number[] | number; evidence?: Evidence }) {
  const { t } = useApp();
  const list = Array.isArray(pages) ? pages : [pages];
  return (
    <span className="source-tag">
      {evidence && <b>{t(evidenceNames[evidence])}</b>}
      <span>{t(ui.source)} {t(ui.page)} {list.join(', ')}</span>
    </span>
  );
}

export function Photo({ id, caption, className = '' }: { id: string; caption?: string; className?: string }) {
  return (
    <figure className={`photo ${className}`}>
      <img src={(window as unknown as { __MEDIA?: Record<string, string> }).__MEDIA?.[id] ?? `${import.meta.env.BASE_URL}media/${id}.jpg`} alt={caption ?? ''} loading="lazy" decoding="async" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/** Small in-screen carousel: one item at a time, numbered pills, optional auto-cycle. */
export function Deck<T>({ items, render, auto, label }: { items: T[]; render: (item: T, i: number) => ReactNode; auto?: boolean; label: string }) {
  const [i, setI] = useState(0);
  const touched = useRef(false);
  useEffect(() => {
    if (!auto || items.length < 2) return;
    const id = window.setInterval(() => { if (!touched.current) setI((x) => (x + 1) % items.length); }, 7000);
    return () => window.clearInterval(id);
  }, [auto, items.length]);
  return (
    <div className="deck">
      <div className="deck-item" key={i}>{render(items[i], i)}</div>
      {items.length > 1 && (
        <div className="pills" role="tablist" aria-label={label}>
          {items.map((_, k) => (
            <button key={k} role="tab" aria-selected={k === i} className={k === i ? 'on' : ''} onClick={() => { touched.current = true; setI(k); }}>
              {k + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function Qr({ url, size = 120, dark = '#23085A', light = '#FFFFFF' }: { url: string; size?: number; dark?: string; light?: string }) {
  const path = useMemo(() => {
    const qr = qrcode(0, 'M'); qr.addData(url); qr.make();
    const n = qr.getModuleCount();
    let d = '';
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.isDark(r, c)) d += `M${c} ${r}h1v1h-1z`;
    return { d, n };
  }, [url]);
  return (
    <svg className="qr" width={size} height={size} viewBox={`-2 -2 ${path.n + 4} ${path.n + 4}`} role="img" aria-label="QR code">
      <rect x="-2" y="-2" width={path.n + 4} height={path.n + 4} fill={light} />
      <path d={path.d} fill={dark} />
    </svg>
  );
}

export const tr = (t: (s: L) => string, s?: L) => (s ? t(s) : '');
