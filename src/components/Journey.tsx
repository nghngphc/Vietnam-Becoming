import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import type { World } from '../content/types';
import { worlds, worldById } from '../content/worlds';
import { ui } from '../content/ui';
import { useApp } from '../lib/app';
import { Counter, Deck, DotField, Kinetic, Photo, Qr, Ring, SourceTag } from './bits';
import { Menu, TopBar } from './Chrome';
import { WorldCanvas } from './WorldCanvas';

export const DARK = '#23085A';
export const PAPER = '#FFFFFF';
/** accent tints that stay legible on the dark ground */
export const onDark = (w: World) => ({ together: '#FF6FBE', discovery: '#C3A6FF' } as Record<string, string>)[w.id] ?? w.color;
export const PALETTE = worlds.map(onDark);

type Kind = 'question' | 'title' | 'proposition' | 'imagine' | 'vision' | 'happening' | 'numbers' | 'people' | 'becoming' | 'finale' | 'collective';
export interface Step { id: string; chapter: string; kind: Kind; world?: World }
const WORLD_KINDS: Kind[] = ['imagine', 'vision', 'happening', 'numbers', 'people', 'becoming'];

export function buildSteps(onlyWorld: string | null): Step[] {
  const ws = onlyWorld && worldById[onlyWorld] ? [worldById[onlyWorld]] : worlds;
  const worldSteps = ws.flatMap((w) => WORLD_KINDS.map((kind) => ({ id: `w/${w.id}/${kind}`, chapter: w.id, kind, world: w })));
  if (onlyWorld && worldById[onlyWorld]) return worldSteps;
  return [
    { id: 'intro/question', chapter: 'intro', kind: 'question' },
    { id: 'intro/title', chapter: 'intro', kind: 'title' },
    { id: 'intro/proposition', chapter: 'intro', kind: 'proposition' },
    ...worldSteps,
    { id: 'final/1', chapter: 'final', kind: 'finale' },
    { id: 'final/2', chapter: 'final', kind: 'collective' },
  ];
}

/**
 * Colour carries meaning: saturated world colour = speculative vision / aspiration;
 * paper = the verified present; dark = data and the opening provocation.
 */
function theme(step: Step): CSSProperties {
  const w = step.world;
  let v: Record<string, string>;
  if (!w) v = { '--bg': DARK, '--ink': '#FFFFFF', '--accent': '#FEEB00', '--on-accent': DARK };
  else if (step.kind === 'imagine' || step.kind === 'numbers') v = { '--bg': DARK, '--ink': '#FFFFFF', '--accent': onDark(w), '--on-accent': DARK };
  else if (step.kind === 'vision' || step.kind === 'becoming') v = { '--bg': w.color, '--ink': w.ink, '--accent': w.ink, '--on-accent': w.color };
  else v = { '--bg': PAPER, '--ink': DARK, '--accent': w.color, '--on-accent': w.ink };
  return v as CSSProperties;
}

function dwell(step: Step): number {
  if (step.kind === 'happening') return step.world!.stories.length * 7000 + 500;
  if (step.kind === 'people') return step.world!.people.length * 7000 + 500;
  if (step.kind === 'numbers' || step.kind === 'vision') return 13000;
  return 8500;
}

// ───────────────────────────────────────────── screens

function Eyebrow({ w, label, tag }: { w?: World; label: string; tag?: string }) {
  const { t } = useApp();
  return (
    <p className="eyebrow">
      {w && <span className="eyebrow-n">{t(ui.world)} {w.n} {t(ui.of)} {worlds.length}</span>}
      <span>{label}</span>
      {tag && <em className="tag">{tag}</em>}
    </p>
  );
}

function ScreenBody({ step, auto }: { step: Step; auto: boolean }) {
  const { t, go, mode } = useApp();
  const w = step.world;
  switch (step.kind) {
    case 'question':
      return (
        <>
          <WorldCanvas kind="all" color="#fff" palette={PALETTE} opacity={0.5} />
          <div className="body center">
            <Kinetic text={t(ui.question)} className="display xl" />
            <p className="lede rise" style={{ '--d': '900ms' } as CSSProperties}>{t(ui.questionSub)}</p>
          </div>
        </>
      );
    case 'title':
      return (
        <>
          <div className="bands" aria-hidden="true">{worlds.map((x, i) => <i key={x.id} style={{ background: x.color, animationDelay: `${i * 70}ms` }} />)}</div>
          <div className="body center">
            <Kinetic text={t(ui.titleLines)} className="display hero" delay={350} />
          </div>
        </>
      );
    case 'proposition':
      return (
        <>
          <WorldCanvas kind="discovery" color="#FEEB00" opacity={0.35} />
          <div className="body center">
            <Kinetic text={t(ui.proposition)} className="display lg" />
            <p className="lede rise" style={{ '--d': '800ms' } as CSSProperties}>{t(ui.propositionSub)}</p>
            <button className="cta rise" style={{ '--d': '1100ms' } as CSSProperties} onClick={() => go(`w/${worlds[0].id}/imagine`)}>
              {t(ui.cta)} <span aria-hidden="true">→</span>
            </button>
            <p className="tiny rise muted" style={{ '--d': '1300ms' } as CSSProperties}>{t(ui.basedOn)}</p>
          </div>
        </>
      );
    case 'imagine':
      return (
        <>
          <WorldCanvas kind={w!.id} color={onDark(w!)} opacity={0.42} />
          <div className="body">
            <Eyebrow w={w} label={t(ui.imagine)} />
            <Kinetic text={t(w!.imagine)} className="display lg accent-text" />
            <p className="lede rise" style={{ '--d': '1100ms' } as CSSProperties}>{t(w!.imagineSub)}</p>
          </div>
        </>
      );
    case 'vision':
      return (
        <>
          <WorldCanvas kind={w!.id} color={w!.ink} opacity={0.16} />
          <div className="body">
            <Eyebrow w={w} label={t(ui.welcome)} tag={t(ui.visionTag)} />
            <h1 className="display md rise">{t(w!.title)}</h1>
            <ol className="visions">
              {w!.visions.map((v, i) => (
                <li key={i} className="rise" style={{ '--d': `${500 + i * 650}ms` } as CSSProperties}>
                  <span className="vision-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <p>{t(v)}</p>
                </li>
              ))}
            </ol>
          </div>
        </>
      );
    case 'happening':
      return (
        <div className="body">
          <Eyebrow w={w} label={t(ui.happening)} tag={t(ui.verifiedTag)} />
          <h1 className="display sm rise">{t(w!.happeningLead)}</h1>
          <Deck
            items={w!.stories}
            auto={auto}
            label={t(ui.happening)}
            render={(s) => (
              <article className={`story ${s.photo ? 'has-photo' : ''}`}>
                {s.photo && <Photo id={s.photo} caption={s.caption && t(s.caption)} className="reveal" />}
                <div className="story-text">
                  <h2>{t(s.title)}</h2>
                  <p>{t(s.body)}</p>
                  <div className="story-foot">
                    <SourceTag pages={s.src} />
                    <button className="link" onClick={() => go(`library/${s.projects[0]}`)}>{t(ui.viewInLibrary)} →</button>
                  </div>
                </div>
              </article>
            )}
          />
        </div>
      );
    case 'numbers': {
      const [hero, ...rest] = w!.stats;
      return (
        <div className="body">
          <Eyebrow w={w} label={t(ui.numbers)} tag={t(ui.verifiedTag)} />
          <div className="numbers">
            <div className="stat-hero">
              <div className="stat-hero-text">
                <strong className="big-number accent-text"><Counter value={hero.value} prefix={hero.prefix} suffix={hero.suffix} decimals={hero.decimals} /></strong>
                <p>{t(hero.label)}</p>
                <SourceTag pages={hero.src} evidence={hero.evidence} />
              </div>
              {hero.viz === 'dots' && <DotField value={hero.value} />}
              {hero.viz === 'ring' && hero.pct && <Ring pct={hero.pct} label={t(hero.pctLabel!)} />}
            </div>
            <ul className="stat-row">
              {rest.map((s, i) => (
                <li key={i} className="rise" style={{ '--d': `${700 + i * 220}ms` } as CSSProperties}>
                  <strong className="mid-number"><Counter value={s.value} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals} duration={1400 + i * 200} /></strong>
                  <p>{t(s.label)}</p>
                  <SourceTag pages={s.src} evidence={s.evidence} />
                </li>
              ))}
            </ul>
            <p className="note rise" style={{ '--d': '1500ms' } as CSSProperties}>{t(w!.statsNote)}</p>
          </div>
        </div>
      );
    }
    case 'people':
      return (
        <div className="body">
          <Eyebrow w={w} label={t(ui.people)} tag={t(ui.verifiedTag)} />
          <Deck
            items={w!.people}
            auto={auto}
            label={t(ui.people)}
            render={(p) => (
              <article className={`person ${p.quote ? 'has-quote' : 'profile'}`}>
                {p.photo && <Photo id={p.photo} className="portrait reveal" caption={undefined} />}
                <div>
                  {p.ext && <p className="tag solid demo-tag">{t(ui.demoTag)}</p>}
                  {p.quote ? <blockquote><p>{t(p.quote)}</p></blockquote> : <p className="tag solid">{t(ui.noQuote)}</p>}
                  <h2>{p.name}</h2>
                  <p className="role">{t(p.role)}</p>
                  <div className="story-foot">
                    {p.ext ? (
                      <a className="ext-src" href={p.ext.url} target="_blank" rel="noreferrer noopener" onClick={(e) => e.stopPropagation()}>
                        {t(ui.demoQuote)} {p.ext.pub}, {p.ext.date} ↗
                      </a>
                    ) : <SourceTag pages={p.src} />}
                    {p.quote && t(p.ext ? ui.translatedExt : ui.translated) && <span className="tiny muted">{t(p.ext ? ui.translatedExt : ui.translated)}</span>}
                  </div>
                </div>
              </article>
            )}
          />
        </div>
      );
    case 'becoming': {
      const next = worlds[w!.n];
      return (
        <>
          <WorldCanvas kind={w!.id} color={w!.ink} opacity={0.22} />
          <div className="body">
            <Eyebrow w={w} label={t(ui.becoming)} />
            <Kinetic text={t(w!.becoming)} className="display lg" />
            {mode !== 'exhibition' && (
              <button className="cta rise" style={{ '--d': '1300ms', '--cta-bg': next ? next.color : DARK, '--cta-ink': next ? next.ink : '#fff' } as CSSProperties}
                onClick={() => go(next ? `w/${next.id}/imagine` : 'final/1')}>
                <small>{next ? `${t(ui.nextWorld)} · ${next.n}/${worlds.length}` : t(ui.finalChapter)}</small>
                {next ? t(next.short) : t(ui.campaign)} <span aria-hidden="true">→</span>
              </button>
            )}
          </div>
        </>
      );
    }
    case 'finale':
      return (
        <>
          <WorldCanvas kind="all" color="#fff" palette={PALETTE} opacity={0.6} />
          <div className="body center">
            <Kinetic text={t(ui.finaleA)} as="p" className="display md muted-display" />
            <Kinetic text={t(ui.finaleB)} className="display lg" delay={1500} />
          </div>
        </>
      );
    case 'collective':
      return (
        <div className="body center">
          <ul className="world-stack" aria-label={t(ui.finaleC)}>
            {worlds.map((x, i) => (
              <li key={x.id} style={{ background: x.color, color: x.ink, '--d': `${i * 130}ms` } as CSSProperties} className="rise">
                <button onClick={() => go(`w/${x.id}/imagine`)}>{t(x.title)}</button>
              </li>
            ))}
          </ul>
          <p className="lede rise" style={{ '--d': '900ms' } as CSSProperties}>{t(ui.finaleC)}</p>
          <Kinetic text={t(ui.campaign) + '.'} className="display md" delay={1100} />
          <p className="lede strong rise" style={{ '--d': '1700ms' } as CSSProperties}>{t(ui.together)}</p>
          {mode !== 'exhibition' && (
            <button className="cta rise" style={{ '--d': '2000ms' } as CSSProperties} onClick={() => go('future')}>
              {t(ui.chooseTitle)} <span aria-hidden="true">→</span>
            </button>
          )}
        </div>
      );
  }
}

// ───────────────────────────────────────────── engine

export function Journey() {
  const { route, go, mode, onlyWorld, t, lang, siteUrl } = useApp();
  const steps = useMemo(() => buildSteps(onlyWorld), [onlyWorld]);
  const idx = useMemo(() => {
    const id = route.join('/');
    let i = steps.findIndex((s) => s.id === id);
    if (i < 0 && route[0] === 'w') i = steps.findIndex((s) => s.chapter === route[1]);
    if (i < 0 && route[0] === 'final') i = steps.findIndex((s) => s.chapter === 'final');
    return Math.max(0, i);
  }, [route, steps]);

  const [shown, setShown] = useState({ cur: idx, prev: -1, dir: 1 });
  const [playing, setPlaying] = useState(mode === 'exhibition');
  const [menu, setMenu] = useState(false);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setShown((s) => (s.cur === idx ? s : { cur: idx, prev: s.cur, dir: idx > s.cur ? 1 : -1 }));
    const id = window.setTimeout(() => setShown((s) => ({ ...s, prev: -1 })), 850);
    return () => window.clearTimeout(id);
  }, [idx]);

  const goto = useCallback((i: number) => {
    if (i >= steps.length) { if (mode === 'exhibition') go(steps[0].id); else go('future'); return; }
    go(steps[Math.max(0, i)].id);
  }, [steps, go, mode]);
  const next = useCallback(() => goto(idx + 1), [goto, idx]);
  const prev = useCallback(() => goto(idx - 1), [goto, idx]);

  // keyboard
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('input,textarea')) return;
      if (e.key === 'Escape') { setMenu(false); return; }
      if (menu) return;
      const onControl = (e.target as HTMLElement).closest('button,a,[role=tab]');
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && !onControl)) { e.preventDefault(); next(); }
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); prev(); }
      else if (e.key === 'Home') goto(0);
      else if (e.key.toLowerCase() === 'p') setPlaying((p) => !p);
    };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  }, [next, prev, goto, menu]);

  // swipe + wheel
  const swipe = useRef({ x: 0, y: 0, moved: false });
  const wheelLock = useRef(0);
  const onWheel = (e: React.WheelEvent) => {
    const body = (e.target as HTMLElement).closest('.body');
    if (body && body.scrollHeight > body.clientHeight + 4) return; // let long content scroll
    const now = Date.now();
    if (Math.abs(e.deltaY) < 30 || now - wheelLock.current < 900) return;
    wheelLock.current = now;
    if (e.deltaY > 0) next(); else prev();
  };
  const onClick = (e: React.MouseEvent) => {
    if (swipe.current.moved) { swipe.current.moved = false; return; }
    if ((e.target as HTMLElement).closest('button,a,[role=tab],.deck,.chrome')) return;
    const r = stage.current!.getBoundingClientRect();
    if (e.clientX - r.left < r.width * 0.28) prev(); else next();
  };

  // autoplay (exhibition default; optional in personal mode). Never the only way to advance.
  useEffect(() => {
    if (!playing || menu) return;
    const id = window.setTimeout(next, dwell(steps[idx]));
    return () => window.clearTimeout(id);
  }, [playing, idx, next, steps, menu]);

  const step = steps[idx];
  const chapterSteps = steps.filter((s) => s.chapter === step.chapter);
  const within = chapterSteps.findIndex((s) => s.id === step.id);
  const progress = steps.length > 1 ? idx / (steps.length - 1) : 1;
  const year = Math.round((2025 + progress * 5) * 10) / 10;
  const visible = [shown.prev, shown.cur].filter((i, k, a) => i >= 0 && i < steps.length && a.indexOf(i) === k);

  return (
    <div
      className="stage" ref={stage} style={theme(step)} onClick={onClick} onWheel={onWheel}
      onPointerDown={(e) => { swipe.current = { x: e.clientX, y: e.clientY, moved: false }; }}
      onPointerUp={(e) => {
        const dx = e.clientX - swipe.current.x, dy = e.clientY - swipe.current.y;
        if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.4) { swipe.current.moved = true; if (dx < 0) next(); else prev(); }
      }}
    >
      {visible.map((i) => {
        const s = steps[i];
        const current = i === shown.cur;
        return (
          <section
            key={s.id} style={theme(s)} aria-hidden={!current}
            className={`screen kind-${s.kind} ${current ? (shown.prev >= 0 ? `entering ${shown.dir > 0 ? 'fwd' : 'back'}` : 'current') : 'leaving'}`}
          >
            <ScreenBody step={s} auto={playing && current} />
          </section>
        );
      })}

      <div className="chrome chrome-top">
        <div className="yearline" aria-hidden="true">
          <span>2025</span>
          <div className="yearline-track"><i style={{ width: `${progress * 100}%` }} /><b style={{ left: `${progress * 100}%` }}>{year.toFixed(1) === '2030.0' ? '2030' : Math.floor(year)}</b></div>
          <span>2030</span>
        </div>
        <TopBar onMenu={() => setMenu(true)}>
          <div className="segments" role="progressbar" aria-valuemin={1} aria-valuemax={chapterSteps.length} aria-valuenow={within + 1}
            aria-label={step.world ? t(step.world.title) : step.chapter === 'intro' ? t(ui.opening) : t(ui.finalChapter)}>
            {chapterSteps.map((s, i) => (
              <button key={s.id} className={i < within ? 'done' : i === within ? 'on' : ''} onClick={() => go(s.id)} aria-label={`${i + 1}/${chapterSteps.length}`}>
                <i style={playing && i === within ? { animationDuration: `${dwell(step)}ms` } : undefined} className={playing && i === within ? 'filling' : ''} />
              </button>
            ))}
          </div>
        </TopBar>
      </div>

      <div className="chrome chrome-bottom">
        <button className="round" onClick={prev} disabled={idx === 0} aria-label={t(ui.prev)}>←</button>
        <button className="round ghost" onClick={() => setPlaying((p) => !p)} aria-pressed={playing} aria-label={playing ? t(ui.pause) : t(ui.play)} title={playing ? t(ui.pause) : t(ui.play)}>
          {playing ? '❚❚' : '▶'}
        </button>
        {idx === 0 && <span className="hint tiny">{t(ui.hint)}</span>}
        {step.world && step.kind !== 'becoming' && mode !== 'exhibition' && (
          <button className="skip tiny" onClick={() => { const n = worlds[step.world!.n]; go(n ? `w/${n.id}/imagine` : 'final/1'); }}>{t(ui.skip)} ⇥</button>
        )}
        <button className="round" onClick={next} aria-label={t(ui.next)}>→</button>
      </div>

      {mode === 'exhibition' && (
        <aside className="exhibit-qr chrome">
          <Qr url={`${siteUrl}?lang=${lang}#/${step.id}`} size={104} />
          <span>{t(ui.scanToContinue)}</span>
        </aside>
      )}

      {menu && <Menu onClose={() => setMenu(false)} current={step.chapter} />}
    </div>
  );
}
